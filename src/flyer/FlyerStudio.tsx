import { CSSProperties, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { User } from 'firebase/auth';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Check,
  ChevronRight,
  Cloud,
  CloudUpload,
  Copy,
  Download,
  ExternalLink,
  Folder,
  FolderOpen,
  ImagePlus,
  Loader2,
  LogOut,
  Plus,
  Printer,
  RefreshCw,
  RotateCcw,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { GoogleSignInButton } from '../components/GoogleSignInButton';
import {
  DRIVE_FOLDER_MIME,
  DriveAuthExpiredError,
  DriveFileSummary,
  FESTIVAL_FOLDER_NAME,
  clearCachedDriveAccessToken,
  deleteDriveFile,
  ensureFestivalDriveFolder,
  listDriveFiles,
  readDriveImageAsDataUrl,
  readDriveTextFile,
  saveFileToDrive,
  signInWithGoogleDrive,
  signOutGoogleDrive,
  subscribeDriveAuth,
} from '../googleDrive';
import { FLYER_CONTENT } from './flyerContent';
import bundledFlyerOverrides from './flyerOverrides.json';
import { ChristianCrossSvg, FLYER_CROSS_OPTIONS, FlyerSheet } from './FlyerSheet';
import { exportFlyerPagesToPdf } from './pdfExport';
import { getFlyerPdfSpec } from './pdfSpec';
import {
  DEFAULT_FREEDOM_FEST_FLYER,
  mergeFlyerConfig,
  updateFlyerOverride,
} from './presets';
import {
  FlyerConfig,
  FlyerFeatureBox,
  FlyerFeatureIcon,
  FlyerRosterCard,
  FlyerSideMode,
  FlyerThemeId,
} from './types';

declare const __HAS_FLYER_FILE_SYNC__: boolean;

const OVERRIDES_STORAGE_KEY = 'ff_a5_flyer_overrides_v1';
const BUNDLED_SIGNATURE_KEY = 'ff_a5_flyer_bundled_sig_v1';

type EditorTab = 'front' | 'back' | 'print' | 'drive';
type ZoomLevel = '0.68' | '0.8' | '0.92' | '1';
type PdfExportMode = 'download' | 'drive' | null;

type PendingDriveConfirm =
  | {
      kind: 'overwrite-json';
      existingFile: DriveFileSummary;
      filename: string;
    }
  | {
      kind: 'overwrite-pdf';
      existingFile: DriveFileSummary;
      filename: string;
      blob: Blob;
      pageCount: number;
    }
  | {
      kind: 'delete-file';
      file: DriveFileSummary;
    };

interface FlyerStudioProps {
  onOpenFestivalSite: () => void;
}

function getBundledOverrides(): Partial<FlyerConfig> {
  if (
    bundledFlyerOverrides &&
    typeof bundledFlyerOverrides === 'object' &&
    !Array.isArray(bundledFlyerOverrides)
  ) {
    return bundledFlyerOverrides as Partial<FlyerConfig>;
  }
  return {};
}

function loadLocalStorageOverrides(): Partial<FlyerConfig> {
  try {
    const raw = window.localStorage.getItem(OVERRIDES_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed as Partial<FlyerConfig>;
      }
    }
  } catch {
    // Ignore storage read errors
  }
  return {};
}

function saveLocalStorageOverrides(next: Partial<FlyerConfig>, baseSignature?: string) {
  try {
    if (baseSignature !== undefined) {
      window.localStorage.setItem(BUNDLED_SIGNATURE_KEY, baseSignature);
    }
    if (Object.keys(next).length === 0) {
      window.localStorage.removeItem(OVERRIDES_STORAGE_KEY);
    } else {
      window.localStorage.setItem(OVERRIDES_STORAGE_KEY, JSON.stringify(next));
    }
  } catch {
    // Ignore storage quota errors
  }
}

function clearLocalStorageOverrides() {
  try {
    window.localStorage.removeItem(OVERRIDES_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

function readStoredBundledSignature(): string | null {
  try {
    return window.localStorage.getItem(BUNDLED_SIGNATURE_KEY);
  } catch {
    return null;
  }
}

function writeStoredBundledSignature(signature: string) {
  try {
    window.localStorage.setItem(BUNDLED_SIGNATURE_KEY, signature);
  } catch {
    // Ignore storage quota errors
  }
}

async function readResizedImageDataUrl(file: File): Promise<string> {
  const rawUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ''));
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.readAsDataURL(file);
  });

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error('Invalid image file'));
    el.src = rawUrl;
  });

  const maxSide = 420;
  const scale = Math.min(1, maxSide / Math.max(img.width, img.height, 1));
  const w = Math.max(1, Math.round(img.width * scale));
  const h = Math.max(1, Math.round(img.height * scale));
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return rawUrl;
  ctx.drawImage(img, 0, 0, w, h);
  return canvas.toDataURL('image/jpeg', 0.85);
}

export function FlyerStudio({ onOpenFestivalSite }: FlyerStudioProps) {
  const [overrides, setOverrides] = useState<Partial<FlyerConfig>>(getBundledOverrides);
  const [activeTab, setActiveTab] = useState<EditorTab>('front');
  const [zoom, setZoom] = useState<ZoomLevel>('0.8');
  const [previewSide, setPreviewSide] = useState<'both' | 'front' | 'back'>('both');
  const [pdfExportMode, setPdfExportMode] = useState<PdfExportMode>(null);
  const isExportingPdf = pdfExportMode !== null;
  const [exportStatus, setExportStatus] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'manual'>('idle');
  const [driveUser, setDriveUser] = useState<User | null>(null);
  const [driveToken, setDriveToken] = useState<string | null>(null);
  const [driveConnecting, setDriveConnecting] = useState(false);
  const [driveBusy, setDriveBusy] = useState<
    'list' | 'save-json' | 'save-pdf' | 'load' | 'image' | 'delete' | null
  >(null);
  const [driveFiles, setDriveFiles] = useState<DriveFileSummary[]>([]);
  const [driveFolderStack, setDriveFolderStack] = useState<{ id: string; name: string }[]>([
    { id: 'root', name: 'My Drive' },
  ]);
  const [driveSearchInput, setDriveSearchInput] = useState('');
  const [driveActiveSearch, setDriveActiveSearch] = useState('');
  const [imagePickerFileId, setImagePickerFileId] = useState<string | null>(null);
  const [imagePickerTarget, setImagePickerTarget] = useState<string>('artistCards:0');
  const [driveBackupFilename, setDriveBackupFilename] = useState('freedom-fest-flyer-config.json');
  const [driveStatus, setDriveStatus] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);
  const [pendingDriveConfirm, setPendingDriveConfirm] = useState<PendingDriveConfirm | null>(null);
  const exportStageRef = useRef<HTMLDivElement | null>(null);
  const overridesRef = useRef<Partial<FlyerConfig>>(overrides);
  const baseSignatureRef = useRef<string>(JSON.stringify(getBundledOverrides()));
  const saveTimerRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const hasPendingSaveRef = useRef(false);
  const hasUserEditsRef = useRef(false);

  const config = useMemo(
    () => mergeFlyerConfig(DEFAULT_FREEDOM_FEST_FLYER, overrides),
    [overrides]
  );

  const exportConfig = useMemo<FlyerConfig>(
    () => ({ ...config, showSafeGuides: false }),
    [config]
  );

  const pdfSpec = useMemo(() => getFlyerPdfSpec(config), [config]);
  const overridesJson = useMemo(() => `${JSON.stringify(overrides, null, 2)}\n`, [overrides]);
  const overrideCount = useMemo(() => Object.keys(overrides).length, [overrides]);

  const persistOverridesToWorkspace = async (next: Partial<FlyerConfig>): Promise<void> => {
    saveLocalStorageOverrides(next, baseSignatureRef.current);
    if (typeof __HAS_FLYER_FILE_SYNC__ !== 'undefined' && __HAS_FLYER_FILE_SYNC__) {
      try {
        await fetch('/api/flyer/overrides', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(next),
        });
      } catch {
        // localStorage already holds the latest edits
      }
    }
  };

  useEffect(() => {
    let cancelled = false;
    const loadFromWorkspace = async () => {
      const local = loadLocalStorageOverrides();
      let fileOverrides: Partial<FlyerConfig> | null = null;

      if (typeof __HAS_FLYER_FILE_SYNC__ !== 'undefined' && __HAS_FLYER_FILE_SYNC__) {
        try {
          const res = await fetch('/api/flyer/overrides', { cache: 'no-store' });
          if (res.ok) {
            const payload = (await res.json()) as {
              overrides?: Partial<FlyerConfig> | null;
              source?: string;
            };
            if (payload.source === 'file' && payload.overrides) {
              fileOverrides = payload.overrides;
            }
          }
        } catch {
          // Fallback to bundled + localStorage overrides
        }
      }

      if (!cancelled && !hasUserEditsRef.current) {
        const base = fileOverrides ?? getBundledOverrides();
        const baseSig = JSON.stringify(base);
        baseSignatureRef.current = baseSig;
        const storedSig = readStoredBundledSignature();

        let next = base;
        if (storedSig !== baseSig) {
          clearLocalStorageOverrides();
          writeStoredBundledSignature(baseSig);
        } else if (Object.keys(local).length > 0) {
          next = { ...base, ...local };
        }

        overridesRef.current = next;
        setOverrides(next);
      }
    };

    void loadFromWorkspace();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const flushPendingSave = () => {
      if (!hasPendingSaveRef.current) return;
      if (saveTimerRef.current !== null) {
        window.clearTimeout(saveTimerRef.current);
        saveTimerRef.current = null;
      }
      hasPendingSaveRef.current = false;
      saveLocalStorageOverrides(overridesRef.current, baseSignatureRef.current);
    };

    window.addEventListener('pagehide', flushPendingSave);
    return () => {
      window.removeEventListener('pagehide', flushPendingSave);
      flushPendingSave();
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const currentDriveFolder = driveFolderStack[driveFolderStack.length - 1] ?? {
    id: 'root',
    name: 'My Drive',
  };

  const refreshDriveFiles = useCallback(
    async (
      tokenToUse?: string | null,
      folderIdOverride?: string,
      searchOverride?: string
    ) => {
      const token = tokenToUse ?? driveToken;
      if (!token) return;
      const folderId = folderIdOverride ?? currentDriveFolder.id;
      const searchQuery = searchOverride !== undefined ? searchOverride : driveActiveSearch;
      setDriveBusy('list');
      try {
        const files = await listDriveFiles(token, { folderId, searchQuery });
        setDriveFiles(files);
      } catch (err) {
        if (err instanceof DriveAuthExpiredError) {
          setDriveToken(null);
          setDriveStatus({ type: 'error', message: err.message });
        } else {
          setDriveStatus({
            type: 'error',
            message: 'Could not load files from Google Drive. Please try again.',
          });
        }
      } finally {
        setDriveBusy((prev) => (prev === 'list' ? null : prev));
      }
    },
    [driveToken, currentDriveFolder.id, driveActiveSearch]
  );

  useEffect(() => {
    return subscribeDriveAuth(
      (signedInUser, accessToken) => {
        setDriveUser(signedInUser);
        setDriveToken(accessToken);
      },
      (signedInUser) => {
        setDriveUser(signedInUser);
        setDriveToken(null);
        setDriveFiles([]);
      }
    );
  }, []);

  useEffect(() => {
    if (!driveToken) return;
    void refreshDriveFiles(driveToken);
  }, [driveToken, refreshDriveFiles]);

  useEffect(() => {
    if (!exportStatus) return;
    const timer = window.setTimeout(() => setExportStatus(null), 5000);
    return () => window.clearTimeout(timer);
  }, [exportStatus]);

  useEffect(() => {
    if (!driveStatus) return;
    const timer = window.setTimeout(() => setDriveStatus(null), 6000);
    return () => window.clearTimeout(timer);
  }, [driveStatus]);

  useEffect(() => {
    if (!pdfExportMode) return;
    let cancelled = false;
    const mode = pdfExportMode;

    const runExport = async () => {
      try {
        // Wait two frames so offscreen 100%-scale sheets mount and lay out cleanly
        await new Promise<void>((resolve) =>
          window.requestAnimationFrame(() => window.requestAnimationFrame(() => resolve()))
        );
        if (cancelled) return;

        const stage = exportStageRef.current;
        if (!stage) {
          throw new Error('Export staging container failed to mount.');
        }

        const pageElements = Array.from(
          stage.querySelectorAll<HTMLElement>('.a5-print-page')
        );
        const result = await exportFlyerPagesToPdf(pageElements, exportConfig, {
          download: mode === 'download',
        });
        if (cancelled) return;

        if (mode === 'download') {
          setExportStatus({
            type: 'success',
            message: `Downloaded ${result.filename} (${result.pageCount} ${
              result.pageCount === 1 ? 'page' : 'pages'
            })`,
          });
          return;
        }

        if (!driveToken) {
          setActiveTab('drive');
          setDriveStatus({
            type: 'error',
            message: 'Sign in with Google first to save your PDF to Google Drive.',
          });
          return;
        }

        const existingPdf = driveFiles.find((file) => file.name === result.filename);
        if (existingPdf) {
          setPendingDriveConfirm({
            kind: 'overwrite-pdf',
            existingFile: existingPdf,
            filename: result.filename,
            blob: result.blob,
            pageCount: result.pageCount,
          });
          return;
        }

        setDriveBusy('save-pdf');
        await saveFileToDrive(driveToken, result.filename, result.blob, 'application/pdf');
        await refreshDriveFiles(driveToken);
        setDriveStatus({
          type: 'success',
          message: `Saved ${result.filename} (${result.pageCount} ${
            result.pageCount === 1 ? 'page' : 'pages'
          }) to Google Drive.`,
        });
      } catch (err) {
        console.error('[Flyer PDF Export] Failed:', err);
        if (!cancelled) {
          if (err instanceof DriveAuthExpiredError) {
            setDriveToken(null);
            setDriveStatus({ type: 'error', message: err.message });
          } else if (mode === 'drive') {
            setDriveStatus({
              type: 'error',
              message: 'Could not save PDF to Google Drive. Please try again.',
            });
          } else {
            setExportStatus({
              type: 'error',
              message: 'Could not generate PDF. Please try again.',
            });
          }
        }
      } finally {
        if (!cancelled) {
          setPdfExportMode(null);
          setDriveBusy((prev) => (prev === 'save-pdf' ? null : prev));
        }
      }
    };

    void runExport();
    return () => {
      cancelled = true;
    };
  }, [pdfExportMode, exportConfig, driveToken, driveFiles, refreshDriveFiles]);

  const pageSizeCss = useMemo(() => {
    const w = pdfSpec.widthMm;
    const h = pdfSpec.heightMm;
    return { w, h, css: `@page { size: ${w}mm ${h}mm; margin: 0; }` };
  }, [pdfSpec.widthMm, pdfSpec.heightMm]);

  const commitOverrides = (
    updater: (prev: Partial<FlyerConfig>) => Partial<FlyerConfig>,
    immediate = false
  ) => {
    const next = updater(overridesRef.current);
    overridesRef.current = next;
    hasUserEditsRef.current = true;
    setOverrides(next);
    saveLocalStorageOverrides(next, baseSignatureRef.current);

    if (saveTimerRef.current !== null) {
      window.clearTimeout(saveTimerRef.current);
      saveTimerRef.current = null;
    }

    if (immediate) {
      hasPendingSaveRef.current = false;
      void persistOverridesToWorkspace(next);
    } else {
      hasPendingSaveRef.current = true;
      saveTimerRef.current = window.setTimeout(() => {
        saveTimerRef.current = null;
        hasPendingSaveRef.current = false;
        void persistOverridesToWorkspace(overridesRef.current);
      }, 250);
    }
  };

  const updateField = <K extends keyof FlyerConfig>(key: K, value: FlyerConfig[K]) => {
    commitOverrides((prev) => updateFlyerOverride(prev, DEFAULT_FREEDOM_FEST_FLYER, key, value));
  };

  const updateFeatureBox = (index: number, patch: Partial<FlyerFeatureBox>) => {
    const next = config.featureBoxes.map((featureBox, i) =>
      i === index ? { ...featureBox, ...patch } : featureBox
    );
    updateField('featureBoxes', next);
  };

  const updateRosterCard = (
    listKey: 'artistCards' | 'speakerCards',
    index: number,
    patch: Partial<FlyerRosterCard>
  ) => {
    const next = config[listKey].map((card, i) => (i === index ? { ...card, ...patch } : card));
    updateField(listKey, next);
  };

  const moveRosterCard = (
    listKey: 'artistCards' | 'speakerCards',
    index: number,
    direction: -1 | 1
  ) => {
    const target = index + direction;
    const list = config[listKey];
    if (target < 0 || target >= list.length) return;
    const next = [...list];
    [next[index], next[target]] = [next[target], next[index]];
    updateField(listKey, next);
  };

  const removeRosterCard = (listKey: 'artistCards' | 'speakerCards', index: number) => {
    updateField(
      listKey,
      config[listKey].filter((_, i) => i !== index)
    );
  };

  const addRosterCard = (listKey: 'artistCards' | 'speakerCards') => {
    const isArtist = listKey === 'artistCards';
    const nextCard: FlyerRosterCard = {
      id: `${isArtist ? 'artist' : 'speaker'}-${Date.now()}`,
      title: isArtist ? 'NEW ARTIST' : 'New Speaker',
      subtitle: isArtist ? 'LIVE SET' : '',
    };
    updateField(listKey, [...config[listKey], nextCard]);
  };

  const handleRosterImageUpload = async (
    listKey: 'artistCards' | 'speakerCards',
    index: number,
    file: File | undefined
  ) => {
    if (!file) return;
    try {
      const dataUrl = await readResizedImageDataUrl(file);
      updateRosterCard(listKey, index, {
        imageUrl: dataUrl,
        imageFitClass: 'object-cover',
        imagePositionClass: listKey === 'speakerCards' ? 'object-top' : 'object-center',
      });
    } catch {
      // Ignore unreadable image upload
    }
  };

  const handleExportPdf = () => {
    if (isExportingPdf) return;
    setExportStatus(null);
    setPdfExportMode('download');
  };

  const handleSavePdfToDrive = () => {
    if (isExportingPdf || driveBusy !== null) return;
    if (!driveToken) {
      setActiveTab('drive');
      setDriveStatus({
        type: 'error',
        message: 'Sign in with Google first to save your PDF to Google Drive.',
      });
      return;
    }
    setDriveStatus(null);
    setPdfExportMode('drive');
  };

  const handleDriveSignIn = async () => {
    setDriveConnecting(true);
    setDriveStatus(null);
    try {
      const { user, accessToken } = await signInWithGoogleDrive();
      setDriveUser(user);
      setDriveToken(accessToken);
      setDriveStatus({
        type: 'success',
        message: `Connected to Google Drive (${user.email ?? user.displayName ?? 'signed in'}).`,
      });
    } catch (err) {
      const code = (err as { code?: string })?.code ?? '';
      if (code === 'auth/unauthorized-domain') {
        setDriveStatus({
          type: 'error',
          message:
            'This domain is not authorized for Google Sign-In yet. Add it under Firebase Auth Authorized Domains.',
        });
      } else if (code !== 'auth/popup-closed-by-user') {
        setDriveStatus({
          type: 'error',
          message: 'Google sign-in could not be completed. Please allow popups and try again.',
        });
      }
    } finally {
      setDriveConnecting(false);
    }
  };

  const handleDriveSignOut = async () => {
    clearCachedDriveAccessToken();
    setDriveToken(null);
    setDriveFiles([]);
    setDriveFolderStack([{ id: 'root', name: 'My Drive' }]);
    setDriveSearchInput('');
    setDriveActiveSearch('');
    setImagePickerFileId(null);
    setPendingDriveConfirm(null);
    try {
      await signOutGoogleDrive();
      setDriveUser(null);
      setDriveStatus({ type: 'success', message: 'Signed out of Google Drive.' });
    } catch {
      setDriveStatus({ type: 'error', message: 'Could not complete sign-out cleanly.' });
    }
  };

  const handleOpenDriveFolder = (folder: DriveFileSummary) => {
    setDriveSearchInput('');
    setDriveActiveSearch('');
    setImagePickerFileId(null);
    setDriveFolderStack((prev) => [...prev, { id: folder.id, name: folder.name }]);
  };

  const handleDriveBreadcrumbClick = (index: number) => {
    setDriveSearchInput('');
    setDriveActiveSearch('');
    setImagePickerFileId(null);
    setDriveFolderStack((prev) => prev.slice(0, index + 1));
  };

  const handleJumpToFestivalFolder = async () => {
    if (!driveToken) return;
    setDriveBusy('list');
    setDriveStatus(null);
    try {
      const folderId = await ensureFestivalDriveFolder(driveToken);
      setDriveSearchInput('');
      setDriveActiveSearch('');
      setImagePickerFileId(null);
      setDriveFolderStack([
        { id: 'root', name: 'My Drive' },
        { id: folderId, name: FESTIVAL_FOLDER_NAME },
      ]);
    } catch (err) {
      if (err instanceof DriveAuthExpiredError) {
        setDriveToken(null);
        setDriveStatus({ type: 'error', message: err.message });
      } else {
        setDriveStatus({
          type: 'error',
          message: `Could not open ${FESTIVAL_FOLDER_NAME} folder.`,
        });
      }
    } finally {
      setDriveBusy((prev) => (prev === 'list' ? null : prev));
    }
  };

  const handleApplyDriveImage = async (file: DriveFileSummary) => {
    if (!driveToken) return;
    const [listKeyRaw, idxRaw] = imagePickerTarget.split(':');
    const listKey = listKeyRaw === 'speakerCards' ? 'speakerCards' : 'artistCards';
    const idx = Number(idxRaw);
    if (!Number.isInteger(idx) || idx < 0 || idx >= config[listKey].length) return;

    setDriveBusy('image');
    setDriveStatus(null);
    try {
      const dataUrl = await readDriveImageAsDataUrl(driveToken, file.id);
      updateRosterCard(listKey, idx, {
        imageUrl: dataUrl,
        imageFitClass: 'object-cover',
        imagePositionClass: listKey === 'speakerCards' ? 'object-top' : 'object-center',
      });
      setImagePickerFileId(null);
      const cardTitle = config[listKey][idx]?.title || `#${idx + 1}`;
      setDriveStatus({
        type: 'success',
        message: `Applied "${file.name}" to ${cardTitle}.`,
      });
    } catch (err) {
      if (err instanceof DriveAuthExpiredError) {
        setDriveToken(null);
        setDriveStatus({ type: 'error', message: err.message });
      } else {
        setDriveStatus({
          type: 'error',
          message:
            err instanceof Error ? err.message : 'Could not import that image from Google Drive.',
        });
      }
    } finally {
      setDriveBusy(null);
    }
  };

  const handleSaveConfigToDrive = async () => {
    if (!driveToken) return;
    const rawName = driveBackupFilename.trim() || 'freedom-fest-flyer-config.json';
    const normalizedName = rawName.toLowerCase().endsWith('.json') ? rawName : `${rawName}.json`;
    setDriveBackupFilename(normalizedName);

    const existing = driveFiles.find((file) => file.name === normalizedName);
    if (existing) {
      setPendingDriveConfirm({
        kind: 'overwrite-json',
        existingFile: existing,
        filename: normalizedName,
      });
      return;
    }

    setDriveBusy('save-json');
    setDriveStatus(null);
    try {
      const blob = new Blob([overridesJson], { type: 'application/json;charset=utf-8' });
      await saveFileToDrive(driveToken, normalizedName, blob, 'application/json');
      await refreshDriveFiles(driveToken);
      setDriveStatus({
        type: 'success',
        message: `Saved "${normalizedName}" to your Freedom Fest 2027 Drive folder.`,
      });
    } catch (err) {
      if (err instanceof DriveAuthExpiredError) {
        setDriveToken(null);
        setDriveStatus({ type: 'error', message: err.message });
      } else {
        setDriveStatus({ type: 'error', message: 'Could not save settings to Google Drive.' });
      }
    } finally {
      setDriveBusy(null);
    }
  };

  const handleLoadConfigFromDrive = async (file: DriveFileSummary) => {
    if (!driveToken) return;
    setDriveBusy('load');
    setDriveStatus(null);
    try {
      const text = await readDriveTextFile(driveToken, file.id);
      const parsed = JSON.parse(text) as unknown;
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        throw new Error('Selected Drive file is not a valid flyer JSON backup.');
      }
      commitOverrides(() => parsed as Partial<FlyerConfig>, true);
      setDriveBackupFilename(file.name);
      setDriveStatus({
        type: 'success',
        message: `Loaded "${file.name}" into Flyer Studio.`,
      });
    } catch (err) {
      if (err instanceof DriveAuthExpiredError) {
        setDriveToken(null);
        setDriveStatus({ type: 'error', message: err.message });
      } else {
        setDriveStatus({
          type: 'error',
          message:
            err instanceof Error ? err.message : 'Could not load that file from Google Drive.',
        });
      }
    } finally {
      setDriveBusy(null);
    }
  };

  const handleConfirmPendingDriveAction = async () => {
    if (!pendingDriveConfirm || !driveToken) return;
    const action = pendingDriveConfirm;
    setPendingDriveConfirm(null);

    if (action.kind === 'overwrite-json') {
      setDriveBusy('save-json');
      try {
        const blob = new Blob([overridesJson], { type: 'application/json;charset=utf-8' });
        await saveFileToDrive(
          driveToken,
          action.filename,
          blob,
          'application/json',
          action.existingFile.id
        );
        await refreshDriveFiles(driveToken);
        setDriveStatus({
          type: 'success',
          message: `Updated "${action.filename}" in Google Drive.`,
        });
      } catch (err) {
        if (err instanceof DriveAuthExpiredError) {
          setDriveToken(null);
          setDriveStatus({ type: 'error', message: err.message });
        } else {
          setDriveStatus({ type: 'error', message: 'Could not update file in Google Drive.' });
        }
      } finally {
        setDriveBusy(null);
      }
      return;
    }

    if (action.kind === 'overwrite-pdf') {
      setDriveBusy('save-pdf');
      try {
        await saveFileToDrive(
          driveToken,
          action.filename,
          action.blob,
          'application/pdf',
          action.existingFile.id
        );
        await refreshDriveFiles(driveToken);
        setDriveStatus({
          type: 'success',
          message: `Updated "${action.filename}" (${action.pageCount} ${
            action.pageCount === 1 ? 'page' : 'pages'
          }) in Google Drive.`,
        });
      } catch (err) {
        if (err instanceof DriveAuthExpiredError) {
          setDriveToken(null);
          setDriveStatus({ type: 'error', message: err.message });
        } else {
          setDriveStatus({ type: 'error', message: 'Could not update PDF in Google Drive.' });
        }
      } finally {
        setDriveBusy(null);
      }
      return;
    }

    if (action.kind === 'delete-file') {
      setDriveBusy('delete');
      try {
        await deleteDriveFile(driveToken, action.file.id);
        await refreshDriveFiles(driveToken);
        setDriveStatus({
          type: 'success',
          message: `Deleted "${action.file.name}" from Google Drive.`,
        });
      } catch (err) {
        if (err instanceof DriveAuthExpiredError) {
          setDriveToken(null);
          setDriveStatus({ type: 'error', message: err.message });
        } else {
          setDriveStatus({ type: 'error', message: 'Could not delete file from Google Drive.' });
        }
      } finally {
        setDriveBusy(null);
      }
    }
  };

  const handleReset = () => {
    clearLocalStorageOverrides();
    commitOverrides(() => ({}), true);
  };

  const handleCopyOverridesJson = async () => {
    let copied = false;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(overridesJson);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      try {
        const helper = document.createElement('textarea');
        helper.value = overridesJson;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        copied = document.execCommand('copy');
        document.body.removeChild(helper);
      } catch {
        copied = false;
      }
    }

    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
    }

    if (copied) {
      setCopyState('copied');
      copyTimerRef.current = window.setTimeout(() => {
        setCopyState('idle');
      }, 2500);
    } else {
      setCopyState('manual');
    }
  };

  const handleDownloadOverridesJson = () => {
    const blob = new Blob([overridesJson], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'flyerOverrides.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const showFront = previewSide === 'both' || previewSide === 'front';
  const showBack =
    config.sideMode === 'double-sided' && (previewSide === 'both' || previewSide === 'back');

  const scaleStyle = useMemo<CSSProperties>(() => {
    return { zoom: parseFloat(zoom) };
  }, [zoom]);

  return (
    <div className="min-h-screen bg-[#000B26] text-white font-body flex flex-col">
      {/* Dynamic @page rule matching exact A5 trim or 3mm bleed dimensions */}
      <style>{pageSizeCss.css}</style>

      {/* Top Studio Bar */}
      <header className="no-print h-16 border-b-2 border-[#C8102E] bg-[#011A53] px-6 flex items-center justify-between gap-8 shrink-0">
        <div className="flex items-center gap-4 min-w-0">
          <button
            type="button"
            onClick={onOpenFestivalSite}
            className="inline-flex items-center gap-1.5 text-xs font-headline font-bold uppercase tracking-wider text-slate-300 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Website</span>
          </button>
          <span className="text-slate-600" aria-hidden="true">
            |
          </span>
          <span className="font-headline text-sm font-black uppercase tracking-wider text-white whitespace-nowrap shrink-0">
            {FLYER_CONTENT.brand.name} {FLYER_CONTENT.brand.year} · A5 Print Flyer
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-xs font-headline font-bold uppercase tracking-wider text-slate-300">
          <button
            type="button"
            onClick={() => updateField('theme', 'website-royal')}
            className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              config.theme === 'website-royal'
                ? 'text-white border-[#C8102E]'
                : 'border-transparent hover:text-white'
            }`}
          >
            Royal Edition
          </button>
          <button
            type="button"
            onClick={() => updateField('theme', 'print-white')}
            className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              config.theme === 'print-white'
                ? 'text-white border-[#C8102E]'
                : 'border-transparent hover:text-white'
            }`}
          >
            Light Ink Edition
          </button>
          <button
            type="button"
            onClick={() =>
              updateField(
                'sideMode',
                config.sideMode === 'double-sided' ? 'front-only' : 'double-sided'
              )
            }
            className="py-1 border-b-2 border-transparent hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {config.sideMode === 'double-sided' ? 'Double-Sided (2pp)' : 'Single-Sided (1p)'}
          </button>
        </nav>

        <div className="shrink-0 flex items-center gap-3">
          {exportStatus && (
            <span
              role="status"
              aria-live="polite"
              className={`hidden sm:inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 border ${
                exportStatus.type === 'success'
                  ? 'bg-[#000B26] border-emerald-400/70 text-emerald-300'
                  : 'bg-[#000B26] border-[#ff2a4b] text-[#ff2a4b]'
              }`}
            >
              {exportStatus.type === 'success' && <Check className="w-3.5 h-3.5 shrink-0" />}
              <span>{exportStatus.message}</span>
            </span>
          )}
          <button
            type="button"
            onClick={() => setActiveTab('drive')}
            className={`hidden sm:inline-flex items-center gap-1.5 text-xs font-headline font-bold uppercase tracking-wider px-3 py-2.5 border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              driveToken
                ? 'bg-[#000B26] border-emerald-400/70 text-emerald-300 hover:border-white'
                : 'bg-[#000B26] border-[#1a3b8b] text-slate-200 hover:border-white hover:text-white'
            }`}
          >
            <Cloud className="w-3.5 h-3.5 shrink-0" />
            <span>{driveToken ? 'Drive Connected' : 'Google Drive'}</span>
          </button>
          <button
            type="button"
            onClick={handleExportPdf}
            disabled={isExportingPdf}
            className="inline-flex items-center gap-2 bg-[#C8102E] hover:bg-[#ff2a4b] disabled:opacity-70 disabled:cursor-wait text-white font-headline text-xs font-black uppercase tracking-widest px-4 py-2.5 border-2 border-white shadow-[3px_3px_0px_#000B26] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isExportingPdf ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Generating PDF…</span>
              </>
            ) : (
              <>
                <Printer className="w-4 h-4" />
                <span>Export A5 PDF</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col lg:flex-row min-h-0">
        {/* Left Editor Sidebar */}
        <aside className="no-print w-full lg:w-[370px] border-b lg:border-b-0 lg:border-r border-[#1a3b8b] bg-[#011A53] flex flex-col shrink-0 lg:h-[calc(100vh-4rem)]">
          {/* Segmented Editor Tabs */}
          <div className="p-3 border-b border-[#1a3b8b]">
            <div className="grid grid-cols-4 gap-1 p-1 bg-[#000B26] border border-[#1a3b8b]">
              {(
                [
                  ['front', 'Front'],
                  ['back', 'Back'],
                  ['print', 'Print'],
                  ['drive', 'Drive'],
                ] as const
              ).map(([tabId, label]) => (
                <button
                  key={tabId}
                  type="button"
                  onClick={() => setActiveTab(tabId)}
                  className={`py-2 px-1.5 text-xs font-headline font-bold uppercase tracking-wider transition-colors whitespace-nowrap cursor-pointer ${
                    activeTab === tabId
                      ? 'bg-[#C8102E] text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-5">
            {activeTab === 'front' && (
              <>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="font-headline text-xs font-black uppercase tracking-widest text-[#ff2a4b]">
                      Logo &amp; Hero
                    </h2>
                    <span className="font-mono text-xs text-slate-300 tabular-nums">
                      Logo {config.logoScale}%
                    </span>
                  </div>

                  <div>
                    <label className="block text-xs text-slate-300 mb-1">
                      Center Logo Size
                    </label>
                    <input
                      type="range"
                      min={75}
                      max={125}
                      value={config.logoScale}
                      onChange={(e) => updateField('logoScale', Number(e.target.value))}
                      className="w-full accent-[#C8102E] cursor-pointer"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-xs text-slate-300 mb-1">Hero 1</label>
                      <input
                        type="text"
                        value={config.heroLine1}
                        onChange={(e) => updateField('heroLine1', e.target.value)}
                        className="w-full bg-[#000B26] border border-[#1a3b8b] focus:border-white px-2.5 py-1.5 text-xs text-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-300 mb-1">Hero 2</label>
                      <input
                        type="text"
                        value={config.heroLine2}
                        onChange={(e) => updateField('heroLine2', e.target.value)}
                        className="w-full bg-[#000B26] border border-[#1a3b8b] focus:border-white px-2.5 py-1.5 text-xs text-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-300 mb-1">Hero 3</label>
                      <input
                        type="text"
                        value={config.heroLine3}
                        onChange={(e) => updateField('heroLine3', e.target.value)}
                        className="w-full bg-[#000B26] border border-[#1a3b8b] focus:border-white px-2.5 py-1.5 text-xs text-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-slate-300 mb-1">Dates Ribbon</label>
                    <input
                      type="text"
                      value={config.tickerDates}
                      onChange={(e) => updateField('tickerDates', e.target.value)}
                      className="w-full bg-[#000B26] border border-[#1a3b8b] focus:border-white px-3 py-1.5 text-xs text-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-slate-300 mb-1">
                      Festival Description
                    </label>
                    <textarea
                      rows={4}
                      value={config.backIntro}
                      onChange={(e) => updateField('backIntro', e.target.value)}
                      className="w-full bg-[#000B26] border border-[#1a3b8b] focus:border-white px-3 py-1.5 text-xs text-white focus:outline-none leading-relaxed"
                    />
                  </div>
                </div>

                <div className="border-t border-[#1a3b8b] pt-5 space-y-3">
                  <h2 className="font-headline text-xs font-black uppercase tracking-widest text-[#ff2a4b]">
                    Feature Boxes (4)
                  </h2>

                  <div className="space-y-2.5">
                    {config.featureBoxes.slice(0, 4).map((featureBox, idx) => {
                      const currentIcon: FlyerFeatureIcon =
                        featureBox.icon ??
                        (idx === 0 ? 'mic' : idx === 1 ? 'music' : idx === 2 ? 'laugh' : 'tent');
                      return (
                        <div
                          key={`feature-box-${idx}`}
                          className="bg-[#000B26] border border-[#1a3b8b] p-2.5 space-y-2"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[11px] text-slate-300 font-bold">
                              Box #{idx + 1}
                            </span>

                            <div className="flex items-center gap-1.5">
                              <select
                                aria-label={`Feature box ${idx + 1} icon`}
                                value={currentIcon}
                                onChange={(e) =>
                                  updateFeatureBox(idx, {
                                    icon: e.target.value as FlyerFeatureIcon,
                                  })
                                }
                                className="bg-[#011A53] border border-[#1a3b8b] focus:border-white px-1.5 py-0.5 text-[10px] text-slate-200 focus:outline-none cursor-pointer"
                              >
                                <option value="mic">Talks (Mic)</option>
                                <option value="music">Music</option>
                                <option value="laugh">Comedy</option>
                                <option value="tent">Festival (Tent)</option>
                              </select>

                              <button
                                type="button"
                                onClick={() =>
                                  updateFeatureBox(idx, {
                                    accent: featureBox.accent === 'red' ? 'white' : 'red',
                                  })
                                }
                                aria-label={`Toggle feature box ${idx + 1} accent`}
                                className={`px-2 py-0.5 text-[10px] font-headline font-bold uppercase border cursor-pointer ${
                                  featureBox.accent === 'red'
                                    ? 'bg-[#C8102E] text-white border-white'
                                    : 'bg-white text-[#011A53] border-[#1a3b8b]'
                                }`}
                              >
                                {featureBox.accent === 'red' ? 'Red' : 'White'}
                              </button>
                            </div>
                          </div>

                          <input
                            type="text"
                            aria-label={`Feature box ${idx + 1} title`}
                            value={featureBox.title}
                            onChange={(e) => updateFeatureBox(idx, { title: e.target.value })}
                            className="w-full bg-[#011A53] border border-[#1a3b8b] focus:border-white px-2.5 py-1 text-xs text-white focus:outline-none"
                          />
                          <textarea
                            rows={2}
                            aria-label={`Feature box ${idx + 1} description`}
                            value={featureBox.description}
                            onChange={(e) => updateFeatureBox(idx, { description: e.target.value })}
                            className="w-full bg-[#011A53] border border-[#1a3b8b] focus:border-white px-2.5 py-1 text-xs text-slate-200 focus:outline-none resize-none leading-snug"
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="border-t border-[#1a3b8b] pt-5 space-y-3">
                  <h2 className="font-headline text-xs font-black uppercase tracking-widest text-[#ff2a4b]">
                    Tickets &amp; Glamping
                  </h2>

                  <div className="grid grid-cols-3 gap-2">
                    <div className="col-span-2">
                      <label className="block text-xs text-slate-300 mb-1">Weekend Pass</label>
                      <input
                        type="text"
                        value={config.earlyBirdTitle}
                        onChange={(e) => updateField('earlyBirdTitle', e.target.value)}
                        className="w-full bg-[#000B26] border border-[#1a3b8b] focus:border-white px-2.5 py-1.5 text-xs text-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-300 mb-1">Price</label>
                      <input
                        type="text"
                        value={config.earlyBirdPrice}
                        onChange={(e) => updateField('earlyBirdPrice', e.target.value)}
                        className="w-full bg-[#000B26] border border-[#1a3b8b] focus:border-white px-2.5 py-1.5 text-xs text-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div className="col-span-2">
                      <label className="block text-xs text-slate-300 mb-1">Glamping Title</label>
                      <input
                        type="text"
                        value={config.glampingTitle}
                        onChange={(e) => updateField('glampingTitle', e.target.value)}
                        className="w-full bg-[#000B26] border border-[#1a3b8b] focus:border-white px-2.5 py-1.5 text-xs text-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-slate-300 mb-1">Status</label>
                      <input
                        type="text"
                        value={config.glampingPrice}
                        onChange={(e) => updateField('glampingPrice', e.target.value)}
                        className="w-full bg-[#000B26] border border-[#1a3b8b] focus:border-white px-2.5 py-1.5 text-xs text-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-slate-300 mb-1">Glamping Copy</label>
                    <textarea
                      rows={2}
                      value={config.glampingDetails}
                      onChange={(e) => updateField('glampingDetails', e.target.value)}
                      className="w-full bg-[#000B26] border border-[#1a3b8b] focus:border-white px-3 py-1.5 text-xs text-white focus:outline-none resize-none"
                    />
                  </div>

                  <label className="flex items-center justify-between text-xs text-slate-200 cursor-pointer">
                    <span>Show Bell Tents Photo</span>
                    <input
                      type="checkbox"
                      checked={config.showGlampingPhoto}
                      onChange={(e) => updateField('showGlampingPhoto', e.target.checked)}
                      className="h-4 w-4 accent-[#C8102E] cursor-pointer"
                    />
                  </label>
                </div>

                <div className="border-t border-[#1a3b8b] pt-5 space-y-3">
                  <h2 className="font-headline text-xs font-black uppercase tracking-widest text-[#ff2a4b]">
                    Website, QR Code &amp; Contact
                  </h2>
                  <div>
                    <label className="block text-xs text-slate-300 mb-1">
                      Prominent Website URL
                    </label>
                    <input
                      type="text"
                      value={config.websiteUrl}
                      onChange={(e) => updateField('websiteUrl', e.target.value)}
                      className="w-full bg-[#000B26] border border-[#1a3b8b] focus:border-white px-3 py-1.5 text-xs font-mono text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-300 mb-1">
                      Ticket Link (QR target)
                    </label>
                    <input
                      type="url"
                      value={config.ticketUrl}
                      onChange={(e) => updateField('ticketUrl', e.target.value)}
                      className="w-full bg-[#000B26] border border-[#1a3b8b] focus:border-white px-3 py-1.5 text-xs font-mono text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-300 mb-1">Contact Email</label>
                    <input
                      type="text"
                      value={config.contactEmail}
                      onChange={(e) => updateField('contactEmail', e.target.value)}
                      className="w-full bg-[#000B26] border border-[#1a3b8b] focus:border-white px-3 py-1.5 text-xs text-white focus:outline-none"
                    />
                  </div>
                </div>
              </>
            )}

            {activeTab === 'back' && (
              <>
                <div className="space-y-3">
                  <h2 className="font-headline text-xs font-black uppercase tracking-widest text-[#ff2a4b]">
                    Back Manifesto &amp; Banner
                  </h2>

                  <div>
                    <label
                      htmlFor="flyer-back-birthday-text"
                      className="block text-xs text-slate-300 mb-1"
                    >
                      Birthday Banner Text
                    </label>
                    <input
                      id="flyer-back-birthday-text"
                      type="text"
                      value={config.backAnniversaryBadge}
                      onChange={(e) => updateField('backAnniversaryBadge', e.target.value)}
                      className="w-full bg-[#000B26] border border-[#1a3b8b] focus:border-white px-3 py-1.5 text-xs text-white focus:outline-none"
                    />
                  </div>
                </div>

                {/* Artists Studio Controls */}
                <div className="border-t border-[#1a3b8b] pt-5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-headline text-xs font-black uppercase tracking-widest text-[#ff2a4b]">
                      Artists ({config.artistCards.length})
                    </h2>
                    <button
                      type="button"
                      onClick={() => addRosterCard('artistCards')}
                      className="inline-flex items-center gap-1 bg-[#C8102E] hover:bg-[#ff2a4b] text-white font-headline text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 border border-white cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                      <span>Add Artist</span>
                    </button>
                  </div>

                  <div>
                    <label
                      htmlFor="flyer-artists-heading"
                      className="block text-xs text-slate-300 mb-1"
                    >
                      Artists Heading
                    </label>
                    <input
                      id="flyer-artists-heading"
                      type="text"
                      value={config.artistsHeading}
                      onChange={(e) => updateField('artistsHeading', e.target.value)}
                      className="w-full bg-[#000B26] border border-[#1a3b8b] focus:border-white px-3 py-1.5 text-xs text-white focus:outline-none"
                    />
                  </div>

                  <div className="space-y-2">
                      {config.artistCards.map((artist, idx) => (
                        <div
                          key={artist.id}
                          className="bg-[#000B26] border border-[#1a3b8b] p-2.5 space-y-2"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2 min-w-0">
                              {artist.imageUrl ? (
                                <img
                                  src={artist.imageUrl}
                                  alt={artist.title}
                                  className="w-7 h-7 object-cover border border-white/30 shrink-0 filter grayscale"
                                />
                              ) : (
                                <span className="w-7 h-7 flex items-center justify-center border border-[#1a3b8b] bg-[#011A53] text-[9px] font-mono text-slate-300 shrink-0">
                                  TXT
                                </span>
                              )}
                              <span className="font-mono text-[11px] text-slate-300 font-bold">
                                #{idx + 1}
                              </span>
                            </div>

                            <div className="flex items-center gap-1 shrink-0">
                              <label
                                className="inline-flex items-center gap-1 px-1.5 py-1 text-[10px] font-headline font-bold uppercase bg-[#011A53] hover:bg-[#082d8c] border border-[#1a3b8b] text-slate-200 cursor-pointer"
                                title="Upload photo"
                              >
                                <ImagePlus className="w-3 h-3" />
                                <span>{artist.imageUrl ? 'Photo' : '+ Photo'}</span>
                                <input
                                  type="file"
                                  accept="image/*"
                                  aria-label={`Upload photo for artist ${idx + 1}`}
                                  onChange={(e) => {
                                    void handleRosterImageUpload(
                                      'artistCards',
                                      idx,
                                      e.target.files?.[0]
                                    );
                                    e.target.value = '';
                                  }}
                                  className="sr-only"
                                />
                              </label>
                              {artist.imageUrl && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateRosterCard('artistCards', idx, { imageUrl: undefined })
                                  }
                                  aria-label={`Remove photo for artist ${idx + 1}`}
                                  title="Text-only box (remove photo)"
                                  className="p-1 text-slate-300 hover:text-white border border-[#1a3b8b] bg-[#011A53] cursor-pointer"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => moveRosterCard('artistCards', idx, -1)}
                                disabled={idx === 0}
                                aria-label={`Move artist ${idx + 1} up`}
                                className="p-1 text-slate-300 hover:text-white disabled:opacity-35 border border-[#1a3b8b] bg-[#011A53] cursor-pointer disabled:cursor-default"
                              >
                                <ArrowUp className="w-3 h-3" />
                              </button>
                              <button
                                type="button"
                                onClick={() => moveRosterCard('artistCards', idx, 1)}
                                disabled={idx === config.artistCards.length - 1}
                                aria-label={`Move artist ${idx + 1} down`}
                                className="p-1 text-slate-300 hover:text-white disabled:opacity-35 border border-[#1a3b8b] bg-[#011A53] cursor-pointer disabled:cursor-default"
                              >
                                <ArrowDown className="w-3 h-3" />
                              </button>
                              <button
                                type="button"
                                onClick={() => removeRosterCard('artistCards', idx)}
                                aria-label={`Delete artist ${idx + 1}`}
                                className="p-1 text-slate-300 hover:text-[#ff2a4b] border border-[#1a3b8b] bg-[#011A53] cursor-pointer"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          </div>

                          <div className="space-y-1.5">
                            <input
                              type="text"
                              value={artist.title}
                              aria-label={`Artist ${idx + 1} title`}
                              placeholder="Artist name or heading"
                              onChange={(e) =>
                                updateRosterCard('artistCards', idx, { title: e.target.value })
                              }
                              className="w-full bg-[#011A53] border border-[#1a3b8b] focus:border-white px-2.5 py-1 text-xs text-white focus:outline-none"
                            />
                            <input
                              type="text"
                              value={artist.subtitle ?? ''}
                              aria-label={`Artist ${idx + 1} subtitle`}
                              placeholder="Tagline / subtitle"
                              onChange={(e) =>
                                updateRosterCard('artistCards', idx, { subtitle: e.target.value })
                              }
                              className="w-full bg-[#011A53] border border-[#1a3b8b] focus:border-white px-2.5 py-1 text-xs text-slate-200 focus:outline-none"
                            />
                          </div>
                        </div>
                      ))}
                  </div>
                </div>

                {/* Speakers Studio Controls */}
                <div className="border-t border-[#1a3b8b] pt-5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-headline text-xs font-black uppercase tracking-widest text-[#ff2a4b]">
                      Speakers ({config.speakerCards.length})
                    </h2>
                    <button
                      type="button"
                      onClick={() => addRosterCard('speakerCards')}
                      className="inline-flex items-center gap-1 bg-[#C8102E] hover:bg-[#ff2a4b] text-white font-headline text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 border border-white cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                      <span>Add Speaker</span>
                    </button>
                  </div>

                  <div>
                    <label
                      htmlFor="flyer-speakers-heading"
                      className="block text-xs text-slate-300 mb-1"
                    >
                      Speakers Heading
                    </label>
                    <input
                      id="flyer-speakers-heading"
                      type="text"
                      value={config.speakersHeading}
                      onChange={(e) => updateField('speakersHeading', e.target.value)}
                      className="w-full bg-[#000B26] border border-[#1a3b8b] focus:border-white px-3 py-1.5 text-xs text-white focus:outline-none"
                    />
                  </div>

                  <div className="space-y-2">
                      {config.speakerCards.map((speaker, idx) => (
                        <div
                          key={speaker.id}
                          className="bg-[#000B26] border border-[#1a3b8b] p-2.5 space-y-2"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2 min-w-0">
                              {speaker.imageUrl ? (
                                <img
                                  src={speaker.imageUrl}
                                  alt={speaker.title}
                                  className="w-7 h-7 object-cover object-top border border-white/30 shrink-0 filter grayscale"
                                />
                              ) : (
                                <span className="w-7 h-7 flex items-center justify-center border border-[#1a3b8b] bg-[#011A53] text-[9px] font-mono text-slate-300 shrink-0">
                                  TXT
                                </span>
                              )}
                              <span className="font-mono text-[11px] text-slate-300 font-bold">
                                #{idx + 1}
                              </span>
                            </div>

                            <div className="flex items-center gap-1 shrink-0">
                              <label
                                className="inline-flex items-center gap-1 px-1.5 py-1 text-[10px] font-headline font-bold uppercase bg-[#011A53] hover:bg-[#082d8c] border border-[#1a3b8b] text-slate-200 cursor-pointer"
                                title="Upload photo"
                              >
                                <ImagePlus className="w-3 h-3" />
                                <span>{speaker.imageUrl ? 'Photo' : '+ Photo'}</span>
                                <input
                                  type="file"
                                  accept="image/*"
                                  aria-label={`Upload photo for speaker ${idx + 1}`}
                                  onChange={(e) => {
                                    void handleRosterImageUpload(
                                      'speakerCards',
                                      idx,
                                      e.target.files?.[0]
                                    );
                                    e.target.value = '';
                                  }}
                                  className="sr-only"
                                />
                              </label>
                              {speaker.imageUrl && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateRosterCard('speakerCards', idx, { imageUrl: undefined })
                                  }
                                  aria-label={`Remove photo for speaker ${idx + 1}`}
                                  title="Text-only box (remove photo)"
                                  className="p-1 text-slate-300 hover:text-white border border-[#1a3b8b] bg-[#011A53] cursor-pointer"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => moveRosterCard('speakerCards', idx, -1)}
                                disabled={idx === 0}
                                aria-label={`Move speaker ${idx + 1} up`}
                                className="p-1 text-slate-300 hover:text-white disabled:opacity-35 border border-[#1a3b8b] bg-[#011A53] cursor-pointer disabled:cursor-default"
                              >
                                <ArrowUp className="w-3 h-3" />
                              </button>
                              <button
                                type="button"
                                onClick={() => moveRosterCard('speakerCards', idx, 1)}
                                disabled={idx === config.speakerCards.length - 1}
                                aria-label={`Move speaker ${idx + 1} down`}
                                className="p-1 text-slate-300 hover:text-white disabled:opacity-35 border border-[#1a3b8b] bg-[#011A53] cursor-pointer disabled:cursor-default"
                              >
                                <ArrowDown className="w-3 h-3" />
                              </button>
                              <button
                                type="button"
                                onClick={() => removeRosterCard('speakerCards', idx)}
                                aria-label={`Delete speaker ${idx + 1}`}
                                className="p-1 text-slate-300 hover:text-[#ff2a4b] border border-[#1a3b8b] bg-[#011A53] cursor-pointer"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          </div>

                          <div className="space-y-1.5">
                            <input
                              type="text"
                              value={speaker.title}
                              aria-label={`Speaker ${idx + 1} name`}
                              placeholder="Speaker name"
                              onChange={(e) =>
                                updateRosterCard('speakerCards', idx, { title: e.target.value })
                              }
                              className="w-full bg-[#011A53] border border-[#1a3b8b] focus:border-white px-2.5 py-1 text-xs text-white focus:outline-none"
                            />
                            <input
                              type="text"
                              value={speaker.subtitle ?? ''}
                              aria-label={`Speaker ${idx + 1} subtitle`}
                              placeholder="Alias or subtitle (optional)"
                              onChange={(e) =>
                                updateRosterCard('speakerCards', idx, { subtitle: e.target.value })
                              }
                              className="w-full bg-[#011A53] border border-[#1a3b8b] focus:border-white px-2.5 py-1 text-xs text-slate-200 focus:outline-none"
                            />
                          </div>
                        </div>
                      ))}
                  </div>
                </div>

                {/* Sunday Morning Prayers Box Controls */}
                <div className="border-t border-[#1a3b8b] pt-5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-headline text-xs font-black uppercase tracking-widest text-[#ff2a4b]">
                      Sunday Morning Prayers
                    </h2>
                    <label className="inline-flex items-center gap-1.5 text-xs text-slate-200 cursor-pointer">
                      <span>Show</span>
                      <input
                        type="checkbox"
                        checked={config.showSundayPrayers}
                        onChange={(e) => updateField('showSundayPrayers', e.target.checked)}
                        className="h-4 w-4 accent-[#C8102E] cursor-pointer"
                      />
                    </label>
                  </div>

                  {config.showSundayPrayers && (
                    <div className="space-y-3">
                      <div>
                        <div className="block text-xs text-slate-300 mb-1.5">Cross Emblem</div>
                        <div className="grid grid-cols-3 gap-1.5">
                          {FLYER_CROSS_OPTIONS.map((opt) => {
                            const active = config.sundayPrayersIcon === opt.id;
                            const isWhiteCross = opt.id === 'st-james';
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => updateField('sundayPrayersIcon', opt.id)}
                                aria-pressed={active}
                                className={`flex ${
                                  isWhiteCross
                                    ? 'col-span-3 flex-row items-center justify-start gap-2.5 px-2 py-1.5'
                                    : 'flex-col items-center gap-1 p-1.5'
                                } border transition-colors cursor-pointer ${
                                  active
                                    ? 'bg-[#C8102E] border-white text-white'
                                    : 'bg-[#000B26] border-[#1a3b8b] hover:border-white/70 text-slate-200'
                                }`}
                              >
                                <div
                                  className={`w-9 h-9 flex items-center justify-center overflow-hidden shrink-0 border ${
                                    isWhiteCross
                                      ? 'bg-white border-[#C8102E]'
                                      : 'border-[#FBBF24]/70'
                                  }`}
                                  style={
                                    isWhiteCross
                                      ? undefined
                                      : {
                                          background:
                                            'radial-gradient(circle at 50% 42%, #e11d38 0%, #8f0a1f 100%)',
                                        }
                                  }
                                >
                                  <ChristianCrossSvg
                                    variant={opt.id}
                                    className={
                                      isWhiteCross
                                        ? 'w-full h-full object-contain p-0.5'
                                        : 'w-7 h-7'
                                    }
                                  />
                                </div>
                                <span className="text-[10px] font-headline font-bold uppercase tracking-tight leading-none whitespace-nowrap">
                                  {opt.label}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="flyer-sunday-prayers-title"
                          className="block text-xs text-slate-300 mb-1"
                        >
                          Box Heading
                        </label>
                        <input
                          id="flyer-sunday-prayers-title"
                          type="text"
                          value={config.sundayPrayersTitle}
                          onChange={(e) => updateField('sundayPrayersTitle', e.target.value)}
                          className="w-full bg-[#000B26] border border-[#1a3b8b] focus:border-white px-3 py-1.5 text-xs text-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="flyer-sunday-prayers-text"
                          className="block text-xs text-slate-300 mb-1"
                        >
                          Prayers Text
                        </label>
                        <textarea
                          id="flyer-sunday-prayers-text"
                          rows={3}
                          value={config.sundayPrayersText}
                          onChange={(e) => updateField('sundayPrayersText', e.target.value)}
                          className="w-full bg-[#000B26] border border-[#1a3b8b] focus:border-white px-3 py-1.5 text-xs text-white focus:outline-none resize-none leading-snug"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}

            {activeTab === 'print' && (
              <>
                <div className="space-y-3">
                  <h2 className="font-headline text-xs font-black uppercase tracking-widest text-[#ff2a4b]">
                    Paper &amp; Style
                  </h2>

                  <div className="grid grid-cols-2 gap-2">
                    {(
                      [
                        ['website-royal', 'Royal Website Style'],
                        ['print-white', 'White Paper Saver'],
                      ] as [FlyerThemeId, string][]
                    ).map(([value, label]) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => updateField('theme', value)}
                        className={`py-2 px-2.5 text-xs font-headline font-bold uppercase border transition-colors cursor-pointer ${
                          config.theme === value
                            ? 'bg-[#C8102E] border-white text-white'
                            : 'bg-[#000B26] border-[#1a3b8b] text-slate-300 hover:border-white'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {(
                      [
                        ['double-sided', 'Double-Sided (2pp)'],
                        ['front-only', 'Single-Sided (1p)'],
                      ] as [FlyerSideMode, string][]
                    ).map(([value, label]) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => updateField('sideMode', value)}
                        className={`py-2 px-2.5 text-xs font-headline font-bold uppercase border transition-colors cursor-pointer ${
                          config.sideMode === value
                            ? 'bg-[#C8102E] border-white text-white'
                            : 'bg-[#000B26] border-[#1a3b8b] text-slate-300 hover:border-white'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>

                  <div className="bg-[#000B26] border border-[#1a3b8b] p-3.5 space-y-1.5 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Trim Size</span>
                      <span className="font-mono font-bold text-white tabular-nums">
                        148 × 210 mm (A5)
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">PDF Page Size</span>
                      <span className="font-mono font-bold text-white tabular-nums">
                        {pageSizeCss.w} × {pageSizeCss.h} mm
                      </span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-[#1a3b8b] pt-5 space-y-3">
                  <h2 className="font-headline text-xs font-black uppercase tracking-widest text-[#ff2a4b]">
                    Commercial Bleed &amp; Marks
                  </h2>

                  <label className="flex items-start justify-between gap-3 bg-[#000B26] border border-[#1a3b8b] p-3 cursor-pointer">
                    <div>
                      <div className="text-xs font-bold text-white">Add 3mm Print Bleed</div>
                      <div className="text-[11px] text-slate-400 mt-0.5">
                        Exports 154 × 216 mm for UK print shops (Solopress, Instantprint, Vistaprint).
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={config.includeBleed}
                      onChange={(e) => updateField('includeBleed', e.target.checked)}
                      className="mt-0.5 h-4 w-4 accent-[#C8102E] cursor-pointer shrink-0"
                    />
                  </label>

                  {config.includeBleed && (
                    <label className="flex items-start justify-between gap-3 bg-[#000B26] border border-[#1a3b8b] p-3 cursor-pointer">
                      <div>
                        <div className="text-xs font-bold text-white">Corner Crop Marks</div>
                        <div className="text-[11px] text-slate-400 mt-0.5">
                          Hairline trim marks at 148 × 210 mm corners.
                        </div>
                      </div>
                      <input
                        type="checkbox"
                        checked={config.showCropMarks}
                        onChange={(e) => updateField('showCropMarks', e.target.checked)}
                        className="mt-0.5 h-4 w-4 accent-[#C8102E] cursor-pointer shrink-0"
                      />
                    </label>
                  )}

                  <label className="flex items-start justify-between gap-3 bg-[#000B26] border border-[#1a3b8b] p-3 cursor-pointer">
                    <div>
                      <div className="text-xs font-bold text-white">Screen Safe-Margin Guides</div>
                      <div className="text-[11px] text-slate-400 mt-0.5">
                        5mm safe zone preview (hidden when printing).
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={config.showSafeGuides}
                      onChange={(e) => updateField('showSafeGuides', e.target.checked)}
                      className="mt-0.5 h-4 w-4 accent-[#C8102E] cursor-pointer shrink-0"
                    />
                  </label>
                </div>

                <div className="border-t border-[#1a3b8b] pt-5 space-y-2">
                  <h2 className="font-headline text-xs font-black uppercase tracking-widest text-[#ff2a4b]">
                    Direct PDF Export
                  </h2>
                  <ol className="text-xs text-slate-200 space-y-1 list-decimal list-inside leading-relaxed">
                    <li>
                      Downloads a print-ready <strong>{pageSizeCss.w} × {pageSizeCss.h} mm</strong>{' '}
                      PDF ({pdfSpec.sides.length} {pdfSpec.sides.length === 1 ? 'page' : 'pages'}).
                    </li>
                    <li>
                      Rendered at high print resolution with full-bleed backgrounds and crisp QR code.
                    </li>
                    <li>Safe-margin screen guides are excluded automatically.</li>
                  </ol>
                </div>

                {exportStatus && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`text-xs font-mono px-3 py-2 border ${
                      exportStatus.type === 'success'
                        ? 'bg-[#000B26] border-emerald-400/70 text-emerald-300'
                        : 'bg-[#000B26] border-[#ff2a4b] text-[#ff2a4b]'
                    }`}
                  >
                    {exportStatus.message}
                  </div>
                )}

                <div className="border-t border-[#1a3b8b] pt-4 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleExportPdf}
                    disabled={isExportingPdf}
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-[#C8102E] hover:bg-[#ff2a4b] disabled:opacity-70 disabled:cursor-wait text-white font-headline text-xs font-black uppercase tracking-wider px-4 py-2.5 border-2 border-white cursor-pointer"
                  >
                    {isExportingPdf ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Generating PDF…</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4" />
                        <span>Save A5 PDF</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    disabled={isExportingPdf}
                    className="inline-flex items-center gap-1.5 bg-[#000B26] hover:bg-[#082d8c] disabled:opacity-60 border border-[#1a3b8b] text-slate-200 text-xs font-semibold px-3 py-2.5 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset</span>
                  </button>
                </div>
              </>
            )}

            {activeTab === 'drive' && (
              <>
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-headline text-xs font-black uppercase tracking-widest text-[#ff2a4b]">
                      Google Drive Sync
                    </h2>
                    {driveToken && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase text-emerald-300">
                        <Check className="w-3 h-3" />
                        <span>Connected</span>
                      </span>
                    )}
                  </div>

                  {!driveToken ? (
                    <div className="bg-[#000B26] border border-[#1a3b8b] p-4 space-y-3">
                      <p className="text-xs text-slate-200 leading-relaxed">
                        Connect your Google account to browse your Drive folders, import artist and
                        speaker photos straight onto the flyer, and save flyer backups and A5 PDFs
                        to Google Drive.
                      </p>
                      <GoogleSignInButton
                        onClick={() => void handleDriveSignIn()}
                        disabled={driveConnecting}
                        label={driveConnecting ? 'Connecting…' : 'Sign in with Google'}
                      />
                    </div>
                  ) : (
                    <>
                      <div className="bg-[#000B26] border border-[#1a3b8b] p-3 flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <div className="text-[10px] font-mono uppercase text-slate-400">
                            Signed in
                          </div>
                          <div className="text-xs font-semibold text-white truncate">
                            {driveUser?.email ?? driveUser?.displayName ?? 'Google Account'}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => void handleDriveSignOut()}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-[#011A53] hover:bg-[#082d8c] border border-[#1a3b8b] text-[11px] font-headline font-bold uppercase text-slate-200 hover:text-white shrink-0 cursor-pointer"
                        >
                          <LogOut className="w-3 h-3" />
                          <span>Sign Out</span>
                        </button>
                      </div>

                      <div className="border-t border-[#1a3b8b] pt-4 space-y-2.5">
                        <h3 className="font-headline text-xs font-black uppercase tracking-widest text-slate-200">
                          Save Flyer Backup &amp; PDF
                        </h3>

                        <div>
                          <label
                            htmlFor="drive-backup-filename"
                            className="block text-xs text-slate-300 mb-1"
                          >
                            Backup Filename (.json)
                          </label>
                          <input
                            id="drive-backup-filename"
                            type="text"
                            value={driveBackupFilename}
                            onChange={(e) => setDriveBackupFilename(e.target.value)}
                            className="w-full bg-[#000B26] border border-[#1a3b8b] focus:border-white px-3 py-1.5 text-xs font-mono text-white focus:outline-none"
                          />
                        </div>

                        <div className="grid grid-cols-1 gap-2">
                          <button
                            type="button"
                            onClick={() => void handleSaveConfigToDrive()}
                            disabled={driveBusy !== null || isExportingPdf}
                            className="inline-flex items-center justify-center gap-2 bg-[#C8102E] hover:bg-[#ff2a4b] disabled:opacity-60 text-white font-headline text-xs font-black uppercase tracking-wider px-3 py-2.5 border-2 border-white cursor-pointer"
                          >
                            {driveBusy === 'save-json' ? (
                              <>
                                <Loader2 className="w-4 h-4 animate-spin" />
                                <span>Saving Settings…</span>
                              </>
                            ) : (
                              <>
                                <CloudUpload className="w-4 h-4" />
                                <span>Save Settings to Drive</span>
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={handleSavePdfToDrive}
                            disabled={driveBusy !== null || isExportingPdf}
                            className="inline-flex items-center justify-center gap-2 bg-[#000B26] hover:bg-[#082d8c] disabled:opacity-60 border border-white/80 text-white font-headline text-xs font-bold uppercase tracking-wider px-3 py-2.5 cursor-pointer"
                          >
                            {isExportingPdf || driveBusy === 'save-pdf' ? (
                              <>
                                <Loader2 className="w-4 h-4 animate-spin" />
                                <span>Uploading A5 PDF…</span>
                              </>
                            ) : (
                              <>
                                <Printer className="w-4 h-4" />
                                <span>Save A5 PDF to Drive</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                      <div className="border-t border-[#1a3b8b] pt-4 space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-headline text-xs font-black uppercase tracking-widest text-slate-200">
                            Browse Google Drive ({driveFiles.length})
                          </h3>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => void handleJumpToFestivalFolder()}
                              disabled={driveBusy === 'list'}
                              title={`Open ${FESTIVAL_FOLDER_NAME} folder`}
                              className="px-2 py-1 bg-[#000B26] hover:bg-[#082d8c] border border-[#1a3b8b] text-[10px] font-headline font-bold uppercase text-slate-200 cursor-pointer"
                            >
                              Fest Folder
                            </button>
                            <button
                              type="button"
                              onClick={() => void refreshDriveFiles()}
                              disabled={driveBusy === 'list'}
                              className="inline-flex items-center gap-1 px-2 py-1 bg-[#000B26] hover:bg-[#082d8c] border border-[#1a3b8b] text-[10px] font-headline font-bold uppercase text-slate-200 cursor-pointer"
                            >
                              <RefreshCw
                                className={`w-3 h-3 ${driveBusy === 'list' ? 'animate-spin' : ''}`}
                              />
                              <span>Refresh</span>
                            </button>
                          </div>
                        </div>

                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            setDriveActiveSearch(driveSearchInput.trim());
                          }}
                          className="flex items-center gap-1"
                        >
                          <div className="relative flex-1">
                            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <input
                              type="text"
                              value={driveSearchInput}
                              onChange={(e) => setDriveSearchInput(e.target.value)}
                              placeholder="Search Drive files…"
                              aria-label="Search Google Drive files"
                              className="w-full bg-[#000B26] border border-[#1a3b8b] focus:border-white pl-8 pr-7 py-1.5 text-xs text-white focus:outline-none"
                            />
                            {(driveSearchInput || driveActiveSearch) && (
                              <button
                                type="button"
                                onClick={() => {
                                  setDriveSearchInput('');
                                  setDriveActiveSearch('');
                                }}
                                aria-label="Clear Drive search"
                                className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            )}
                          </div>
                          <button
                            type="submit"
                            className="px-2.5 py-1.5 bg-[#000B26] hover:bg-[#082d8c] border border-[#1a3b8b] text-[10px] font-headline font-bold uppercase text-white cursor-pointer"
                          >
                            Find
                          </button>
                        </form>

                        {!driveActiveSearch ? (
                          <div className="flex flex-wrap items-center gap-1 text-[11px] font-mono text-slate-300 bg-[#000B26] border border-[#1a3b8b] px-2.5 py-1.5">
                            {driveFolderStack.map((crumb, idx) => (
                              <span key={`${crumb.id}-${idx}`} className="inline-flex items-center gap-1">
                                {idx > 0 && <ChevronRight className="w-3 h-3 text-slate-500" />}
                                <button
                                  type="button"
                                  onClick={() => handleDriveBreadcrumbClick(idx)}
                                  className={`hover:text-white cursor-pointer ${
                                    idx === driveFolderStack.length - 1
                                      ? 'text-white font-bold'
                                      : 'text-slate-300 underline'
                                  }`}
                                >
                                  {crumb.name}
                                </button>
                              </span>
                            ))}
                          </div>
                        ) : (
                          <div className="text-[11px] font-mono text-slate-300 bg-[#000B26] border border-[#1a3b8b] px-2.5 py-1.5">
                            Search results for &ldquo;{driveActiveSearch}&rdquo;
                          </div>
                        )}

                        {driveBusy === 'list' && driveFiles.length === 0 ? (
                          <div className="py-5 text-center font-mono text-xs text-slate-300">
                            Loading Google Drive files…
                          </div>
                        ) : driveFiles.length === 0 ? (
                          <div className="bg-[#000B26] border border-[#1a3b8b] p-3 text-xs text-slate-300">
                            {driveActiveSearch
                              ? 'No matching files found in your Google Drive.'
                              : 'This folder is empty.'}
                          </div>
                        ) : (
                          <div className="space-y-2">
                            {driveFiles.map((file) => {
                              const isFolder = file.mimeType === DRIVE_FOLDER_MIME;
                              const isJson =
                                !isFolder &&
                                (file.mimeType === 'application/json' ||
                                  file.name.toLowerCase().endsWith('.json'));
                              const isImage = !isFolder && file.mimeType.startsWith('image/');
                              const canTrash =
                                !isFolder && file.capabilities?.canTrash === true;
                              const pickerOpen = imagePickerFileId === file.id;

                              return (
                                <div
                                  key={file.id}
                                  className="bg-[#000B26] border border-[#1a3b8b] p-2.5 space-y-2"
                                >
                                  <div className="flex items-start justify-between gap-2">
                                    {isFolder ? (
                                      <button
                                        type="button"
                                        onClick={() => handleOpenDriveFolder(file)}
                                        className="flex items-center gap-2 min-w-0 flex-1 text-left group cursor-pointer"
                                      >
                                        <Folder className="w-4 h-4 text-[#fbbf24] shrink-0" />
                                        <div className="min-w-0">
                                          <div className="text-xs font-semibold text-white group-hover:underline truncate">
                                            {file.name}
                                          </div>
                                          <div className="text-[10px] font-mono text-slate-400">
                                            FOLDER
                                          </div>
                                        </div>
                                      </button>
                                    ) : (
                                      <div className="min-w-0 flex-1">
                                        <div className="text-xs font-semibold text-white truncate">
                                          {file.name}
                                        </div>
                                        <div className="text-[10px] font-mono text-slate-400 mt-0.5">
                                          {isJson
                                            ? 'JSON BACKUP'
                                            : isImage
                                            ? 'IMAGE'
                                            : file.mimeType.includes('pdf')
                                            ? 'PDF PRINT FILE'
                                            : 'DRIVE FILE'}
                                          {file.modifiedTime
                                            ? ` · ${new Date(file.modifiedTime).toLocaleDateString(
                                                'en-GB',
                                                {
                                                  day: '2-digit',
                                                  month: 'short',
                                                }
                                              )}`
                                            : ''}
                                        </div>
                                      </div>
                                    )}

                                    <div className="flex items-center gap-1 shrink-0">
                                      {file.webViewLink && !isFolder && (
                                        <a
                                          href={file.webViewLink}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          title="Open in Google Drive"
                                          aria-label={`Open ${file.name} in Google Drive`}
                                          className="p-1 text-slate-300 hover:text-white border border-[#1a3b8b] bg-[#011A53]"
                                        >
                                          <ExternalLink className="w-3 h-3" />
                                        </a>
                                      )}
                                      {canTrash && (
                                        <button
                                          type="button"
                                          onClick={() =>
                                            setPendingDriveConfirm({ kind: 'delete-file', file })
                                          }
                                          disabled={driveBusy !== null}
                                          title="Delete from Google Drive"
                                          aria-label={`Delete ${file.name} from Google Drive`}
                                          className="p-1 text-slate-300 hover:text-[#ff2a4b] border border-[#1a3b8b] bg-[#011A53] cursor-pointer"
                                        >
                                          <Trash2 className="w-3 h-3" />
                                        </button>
                                      )}
                                    </div>
                                  </div>

                                  {isJson && (
                                    <button
                                      type="button"
                                      onClick={() => void handleLoadConfigFromDrive(file)}
                                      disabled={driveBusy !== null}
                                      className="w-full inline-flex items-center justify-center gap-1.5 py-1.5 px-2 bg-[#011A53] hover:bg-[#082d8c] border border-[#1a3b8b] hover:border-white text-[11px] font-headline font-bold uppercase text-white cursor-pointer"
                                    >
                                      <FolderOpen className="w-3.5 h-3.5" />
                                      <span>Load into Studio</span>
                                    </button>
                                  )}

                                  {isImage && (
                                    <div className="space-y-1.5">
                                      <button
                                        type="button"
                                        onClick={() =>
                                          setImagePickerFileId(pickerOpen ? null : file.id)
                                        }
                                        disabled={driveBusy !== null}
                                        className="w-full inline-flex items-center justify-center gap-1.5 py-1.5 px-2 bg-[#011A53] hover:bg-[#082d8c] border border-[#1a3b8b] hover:border-white text-[11px] font-headline font-bold uppercase text-white cursor-pointer"
                                      >
                                        <ImagePlus className="w-3.5 h-3.5" />
                                        <span>{pickerOpen ? 'Cancel' : 'Use Photo on Flyer'}</span>
                                      </button>

                                      {pickerOpen && (
                                        <div className="flex items-center gap-1.5 pt-1">
                                          <select
                                            aria-label={`Target artist or speaker for ${file.name}`}
                                            value={imagePickerTarget}
                                            onChange={(e) => setImagePickerTarget(e.target.value)}
                                            className="flex-1 min-w-0 bg-[#011A53] border border-[#1a3b8b] focus:border-white px-2 py-1 text-[11px] text-white focus:outline-none cursor-pointer"
                                          >
                                            {config.artistCards.map((card, i) => (
                                              <option key={`a-${card.id}`} value={`artistCards:${i}`}>
                                                Artist: {card.title || `#${i + 1}`}
                                              </option>
                                            ))}
                                            {config.speakerCards.map((card, i) => (
                                              <option
                                                key={`s-${card.id}`}
                                                value={`speakerCards:${i}`}
                                              >
                                                Speaker: {card.title || `#${i + 1}`}
                                              </option>
                                            ))}
                                          </select>
                                          <button
                                            type="button"
                                            onClick={() => void handleApplyDriveImage(file)}
                                            disabled={driveBusy === 'image'}
                                            className="px-2.5 py-1 bg-[#C8102E] hover:bg-[#ff2a4b] border border-white text-[11px] font-headline font-bold uppercase text-white shrink-0 cursor-pointer"
                                          >
                                            {driveBusy === 'image' ? '…' : 'Apply'}
                                          </button>
                                        </div>
                                      )}
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </>
                  )}

                  {driveStatus && (
                    <div
                      role="status"
                      aria-live="polite"
                      className={`text-xs font-mono px-3 py-2 border ${
                        driveStatus.type === 'success'
                          ? 'bg-[#000B26] border-emerald-400/70 text-emerald-300'
                          : 'bg-[#000B26] border-[#ff2a4b] text-[#ff2a4b]'
                      }`}
                    >
                      {driveStatus.message}
                    </div>
                  )}
                </div>
              </>
            )}
          </div>

          <div className="no-print p-3 border-t border-[#1a3b8b] bg-[#000B26] shrink-0 space-y-2">
            <div className="flex items-center justify-between gap-2 text-[11px]">
              <span className="font-headline font-bold uppercase tracking-wider text-slate-300">
                Save Changes for GitHub
              </span>
              <span className="font-mono text-slate-400 tabular-nums">
                {overrideCount} {overrideCount === 1 ? 'edit' : 'edits'}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => void handleCopyOverridesJson()}
                className="inline-flex items-center justify-center gap-1.5 bg-[#011A53] hover:bg-[#082d8c] border border-[#1a3b8b] hover:border-white text-white font-headline text-[11px] font-bold uppercase tracking-wider px-3 py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copyState === 'copied' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Copied JSON</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 shrink-0" />
                    <span>Copy JSON</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleDownloadOverridesJson}
                className="inline-flex items-center justify-center gap-1.5 bg-[#011A53] hover:bg-[#082d8c] border border-[#1a3b8b] hover:border-white text-white font-headline text-[11px] font-bold uppercase tracking-wider px-3 py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 shrink-0" />
                <span>Download JSON</span>
              </button>
            </div>

            {copyState === 'manual' && (
              <div className="space-y-1.5 pt-1">
                <div className="flex items-center justify-between text-[11px] text-slate-300">
                  <span>Copy into flyerOverrides.json or chat:</span>
                  <button
                    type="button"
                    onClick={() => setCopyState('idle')}
                    aria-label="Close JSON box"
                    className="p-0.5 text-slate-400 hover:text-white cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <textarea
                  readOnly
                  rows={4}
                  value={overridesJson}
                  onFocus={(e) => e.currentTarget.select()}
                  aria-label="Flyer overrides JSON"
                  className="w-full bg-[#011A53] border border-[#1a3b8b] p-2 text-[11px] font-mono text-slate-100 focus:outline-none"
                />
              </div>
            )}
          </div>
        </aside>

        {/* Right Live Print Desk */}
        <main className="flex-1 flex flex-col min-w-0 bg-[#05102E]">
          <div className="no-print h-12 border-b border-[#1a3b8b] bg-[#000B26]/80 px-6 flex items-center justify-between gap-4 shrink-0">
            <div className="text-xs font-mono text-slate-300 tabular-nums">
              A5 Portrait · {pageSizeCss.w} × {pageSizeCss.h} mm
              {config.includeBleed ? ' · 3mm Bleed' : ''}
            </div>

            <div className="flex items-center gap-4">
              {config.sideMode === 'double-sided' && (
                <div className="flex items-center gap-1 bg-[#011A53] p-0.5 border border-[#1a3b8b]">
                  {(
                    [
                      ['both', 'Both Sides'],
                      ['front', 'Front'],
                      ['back', 'Back'],
                    ] as const
                  ).map(([val, label]) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setPreviewSide(val)}
                      className={`px-2.5 py-1 text-xs font-headline font-bold uppercase transition-colors cursor-pointer ${
                        previewSide === val
                          ? 'bg-[#C8102E] text-white'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              )}

              <div className="hidden sm:flex items-center gap-1 bg-[#011A53] p-0.5 border border-[#1a3b8b] font-mono tabular-nums">
                {(
                  [
                    ['0.68', '68%'],
                    ['0.8', '80%'],
                    ['0.92', '92%'],
                    ['1', '100%'],
                  ] as [ZoomLevel, string][]
                ).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setZoom(val)}
                    className={`px-2 py-1 text-xs transition-colors cursor-pointer ${
                      zoom === val ? 'bg-[#C8102E] text-white' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-auto p-6 lg:p-8 flex items-start justify-center">
            <div
              className="print-only-root flex flex-wrap items-start justify-center gap-8"
              style={scaleStyle}
            >
              {showFront && (
                <div className="flyer-page-slot flex flex-col items-center gap-2">
                  <span className="no-print text-[11px] font-mono uppercase tracking-widest text-slate-400">
                    Side A · Front (148 × 210 mm)
                  </span>
                  <FlyerSheet config={config} side="front" />
                </div>
              )}

              {showBack && (
                <div className="flyer-page-slot flex flex-col items-center gap-2">
                  <span className="no-print text-[11px] font-mono uppercase tracking-widest text-slate-400">
                    Side B · Back (148 × 210 mm)
                  </span>
                  <FlyerSheet config={config} side="back" />
                </div>
              )}
            </div>
          </div>
        </main>
      </div>

      {/* Offscreen 100%-scale staging mount rendered only while exporting PDF */}
      {isExportingPdf && (
        <div
          ref={exportStageRef}
          aria-hidden="true"
          className="fixed top-0 -left-[10000px] pointer-events-none flex flex-col gap-4 opacity-100"
          style={{ zIndex: -1 }}
        >
          {pdfSpec.sides.map((side) => (
            <FlyerSheet key={`export-${side}`} config={exportConfig} side={side} />
          ))}
        </div>
      )}

      {/* Explicit user confirmation modal for Google Drive overwrites & deletions */}
      {pendingDriveConfirm && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#000B26]/85 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drive-confirm-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPendingDriveConfirm(null);
          }}
        >
          <div className="w-full max-w-md bg-[#011A53] border-4 border-white shadow-[10px_10px_0px_#C8102E] p-6 space-y-4">
            <h2
              id="drive-confirm-title"
              className="font-headline text-lg font-black uppercase tracking-wide text-white"
            >
              {pendingDriveConfirm.kind === 'delete-file'
                ? 'Delete Google Drive File?'
                : 'Overwrite Google Drive File?'}
            </h2>
            <p className="text-xs text-slate-200 leading-relaxed">
              {pendingDriveConfirm.kind === 'delete-file' ? (
                <>
                  Are you sure you want to delete{' '}
                  <strong className="text-white">{pendingDriveConfirm.file.name}</strong> from
                  Google Drive? This action cannot be undone.
                </>
              ) : (
                <>
                  A file named{' '}
                  <strong className="text-white">{pendingDriveConfirm.filename}</strong> already
                  exists in your Google Drive. Do you want to overwrite it with the latest version?
                </>
              )}
            </p>
            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setPendingDriveConfirm(null)}
                className="px-4 py-2 bg-[#000B26] hover:bg-[#082d8c] border border-[#1a3b8b] text-xs font-headline font-bold uppercase text-slate-200 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => void handleConfirmPendingDriveAction()}
                className="px-4 py-2 bg-[#C8102E] hover:bg-[#ff2a4b] border-2 border-white text-xs font-headline font-black uppercase text-white cursor-pointer"
              >
                {pendingDriveConfirm.kind === 'delete-file' ? 'Confirm Delete' : 'Confirm Overwrite'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
