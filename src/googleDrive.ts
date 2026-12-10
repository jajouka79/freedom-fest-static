import {
  GoogleAuthProvider,
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import { auth } from './firebase';

export const DRIVE_SCOPES = [
  'https://www.googleapis.com/auth/drive.file',
  'https://www.googleapis.com/auth/drive.readonly',
] as const;

const DRIVE_API_BASE = 'https://www.googleapis.com/drive/v3';
const DRIVE_UPLOAD_BASE = 'https://www.googleapis.com/upload/drive/v3';
export const FESTIVAL_FOLDER_NAME = 'Freedom Fest 2027';
export const DRIVE_FOLDER_MIME = 'application/vnd.google-apps.folder';

export interface DriveFileSummary {
  id: string;
  name: string;
  mimeType: string;
  modifiedTime?: string;
  size?: string;
  webViewLink?: string;
  capabilities?: {
    canEdit?: boolean;
    canTrash?: boolean;
  };
}

// Keep OAuth access token strictly in memory (never in localStorage or sessionStorage)
let cachedDriveAccessToken: string | null = null;
let isSigningInDrive = false;

export function subscribeDriveAuth(
  onSignedInWithToken: (user: User, accessToken: string) => void,
  onNeedsSignIn: (user: User | null) => void
): () => void {
  return onAuthStateChanged(auth, (user) => {
    if (user && cachedDriveAccessToken) {
      onSignedInWithToken(user, cachedDriveAccessToken);
    } else {
      if (!isSigningInDrive && !user) {
        cachedDriveAccessToken = null;
      }
      onNeedsSignIn(user);
    }
  });
}

export async function signInWithGoogleDrive(): Promise<{ user: User; accessToken: string }> {
  const provider = new GoogleAuthProvider();
  for (const scope of DRIVE_SCOPES) {
    provider.addScope(scope);
  }
  provider.setCustomParameters({ prompt: 'select_account' });

  isSigningInDrive = true;
  try {
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error('Could not obtain Google Drive permission token.');
    }
    cachedDriveAccessToken = credential.accessToken;
    return { user: result.user, accessToken: cachedDriveAccessToken };
  } finally {
    isSigningInDrive = false;
  }
}

export async function signOutGoogleDrive(): Promise<void> {
  cachedDriveAccessToken = null;
  await signOut(auth);
}

export function getCachedDriveAccessToken(): string | null {
  return cachedDriveAccessToken;
}

export function clearCachedDriveAccessToken(): void {
  cachedDriveAccessToken = null;
}

export class DriveAuthExpiredError extends Error {
  constructor() {
    super('Your Google Drive session expired. Please sign in with Google again.');
    this.name = 'DriveAuthExpiredError';
  }
}

async function driveFetch(
  url: string,
  accessToken: string,
  init?: RequestInit
): Promise<Response> {
  const headers = new Headers(init?.headers);
  headers.set('Authorization', `Bearer ${accessToken}`);

  const res = await fetch(url, { ...init, headers });
  if (res.status === 401) {
    cachedDriveAccessToken = null;
    throw new DriveAuthExpiredError();
  }
  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(errText || `Google Drive request failed (${res.status})`);
  }
  return res;
}

export async function ensureFestivalDriveFolder(accessToken: string): Promise<string> {
  const q = encodeURIComponent(
    `name = '${FESTIVAL_FOLDER_NAME}' and mimeType = '${DRIVE_FOLDER_MIME}' and trashed = false`
  );
  const searchRes = await driveFetch(
    `${DRIVE_API_BASE}/files?q=${q}&fields=files(id,name)&pageSize=1`,
    accessToken
  );
  const searchPayload = (await searchRes.json()) as { files?: { id: string; name: string }[] };
  const existing = searchPayload.files?.[0];
  if (existing?.id) {
    return existing.id;
  }

  const createRes = await driveFetch(`${DRIVE_API_BASE}/files?fields=id`, accessToken, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: FESTIVAL_FOLDER_NAME,
      mimeType: DRIVE_FOLDER_MIME,
    }),
  });
  const created = (await createRes.json()) as { id: string };
  return created.id;
}

export async function listDriveFiles(
  accessToken: string,
  options?: { folderId?: string; searchQuery?: string }
): Promise<DriveFileSummary[]> {
  const trimmedSearch = options?.searchQuery?.trim() ?? '';
  const folderId = options?.folderId?.trim() || 'root';

  let rawQuery: string;
  if (trimmedSearch) {
    const escaped = trimmedSearch.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
    rawQuery = `trashed = false and name contains '${escaped}'`;
  } else {
    const escapedFolder = folderId.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
    rawQuery = `trashed = false and '${escapedFolder}' in parents`;
  }

  const q = encodeURIComponent(rawQuery);
  const fields = encodeURIComponent(
    'files(id,name,mimeType,modifiedTime,size,webViewLink,capabilities(canEdit,canTrash))'
  );
  const orderBy = encodeURIComponent('folder,modifiedTime desc');
  const res = await driveFetch(
    `${DRIVE_API_BASE}/files?q=${q}&orderBy=${orderBy}&pageSize=50&supportsAllDrives=true&includeItemsFromAllDrives=true&fields=${fields}`,
    accessToken
  );
  const payload = (await res.json()) as { files?: DriveFileSummary[] };
  return payload.files ?? [];
}

async function uploadMultipartToDrive(
  accessToken: string,
  metadata: Record<string, unknown>,
  contentBlob: Blob,
  contentType: string,
  existingFileId?: string
): Promise<DriveFileSummary> {
  const boundary = `ff27_${Date.now()}_${Math.random().toString(16).slice(2)}`;
  const metaPart = new Blob(
    [
      `--${boundary}\r\n`,
      'Content-Type: application/json; charset=UTF-8\r\n\r\n',
      JSON.stringify(metadata),
      `\r\n--${boundary}\r\n`,
      `Content-Type: ${contentType}\r\n\r\n`,
    ],
    { type: 'text/plain; charset=UTF-8' }
  );
  const closePart = new Blob([`\r\n--${boundary}--`], { type: 'text/plain; charset=UTF-8' });
  const body = new Blob([metaPart, contentBlob, closePart], {
    type: `multipart/related; boundary=${boundary}`,
  });

  const fields = encodeURIComponent(
    'id,name,mimeType,modifiedTime,size,webViewLink,capabilities(canEdit,canTrash)'
  );
  const url = existingFileId
    ? `${DRIVE_UPLOAD_BASE}/files/${encodeURIComponent(existingFileId)}?uploadType=multipart&fields=${fields}`
    : `${DRIVE_UPLOAD_BASE}/files?uploadType=multipart&fields=${fields}`;

  const res = await driveFetch(url, accessToken, {
    method: existingFileId ? 'PATCH' : 'POST',
    headers: { 'Content-Type': `multipart/related; boundary=${boundary}` },
    body,
  });

  return (await res.json()) as DriveFileSummary;
}

export async function saveFileToDrive(
  accessToken: string,
  filename: string,
  blob: Blob,
  mimeType: string,
  existingFileId?: string
): Promise<DriveFileSummary> {
  if (existingFileId) {
    return uploadMultipartToDrive(accessToken, { name: filename }, blob, mimeType, existingFileId);
  }

  const folderId = await ensureFestivalDriveFolder(accessToken);
  return uploadMultipartToDrive(
    accessToken,
    {
      name: filename,
      parents: [folderId],
    },
    blob,
    mimeType
  );
}

export async function readDriveTextFile(accessToken: string, fileId: string): Promise<string> {
  const res = await driveFetch(
    `${DRIVE_API_BASE}/files/${encodeURIComponent(fileId)}?alt=media`,
    accessToken
  );
  return res.text();
}

export async function readDriveImageAsDataUrl(accessToken: string, fileId: string): Promise<string> {
  const res = await driveFetch(
    `${DRIVE_API_BASE}/files/${encodeURIComponent(fileId)}?alt=media`,
    accessToken
  );
  const blob = await res.blob();
  const objectUrl = URL.createObjectURL(blob);

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Selected Drive file could not be loaded as an image.'));
      el.src = objectUrl;
    });

    const maxSide = 420;
    const scale = Math.min(1, maxSide / Math.max(img.width, img.height, 1));
    const w = Math.max(1, Math.round(img.width * scale));
    const h = Math.max(1, Math.round(img.height * scale));
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Browser canvas is unavailable for image processing.');
    }
    ctx.drawImage(img, 0, 0, w, h);
    return canvas.toDataURL('image/jpeg', 0.85);
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export async function deleteDriveFile(accessToken: string, fileId: string): Promise<void> {
  await driveFetch(`${DRIVE_API_BASE}/files/${encodeURIComponent(fileId)}`, accessToken, {
    method: 'DELETE',
  });
}
