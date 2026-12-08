import { initializeApp } from 'firebase/app';
import {
  GoogleAuthProvider,
  User,
  getAuth,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  Timestamp,
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocFromServer,
  getDocs,
  getFirestore,
  limit,
  orderBy,
  query,
  serverTimestamp,
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

export const EMAIL_MIN_LENGTH = 5;
export const EMAIL_MAX_LENGTH = 160;
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const SUBSCRIBERS_COLLECTION = 'newsletter_subscribers';

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

void testConnection();

export type SignupSource = 'newsletter' | 'arrival-updates';

export interface SubscriberRecord {
  id: string;
  email: string;
  source: SignupSource;
  createdAt: Date | null;
}

export async function saveNewsletterEmail(rawEmail: string, source: SignupSource): Promise<void> {
  const normalizedEmail = rawEmail.trim().toLowerCase();
  if (
    normalizedEmail.length < EMAIL_MIN_LENGTH ||
    normalizedEmail.length > EMAIL_MAX_LENGTH ||
    !EMAIL_REGEX.test(normalizedEmail)
  ) {
    throw new Error('Please enter a valid email address (5–160 characters).');
  }

  try {
    await addDoc(collection(db, SUBSCRIBERS_COLLECTION), {
      email: normalizedEmail,
      source,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, SUBSCRIBERS_COLLECTION);
  }
}

export async function fetchSubscribers(): Promise<SubscriberRecord[]> {
  try {
    const q = query(
      collection(db, SUBSCRIBERS_COLLECTION),
      orderBy('createdAt', 'desc'),
      limit(500)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((docSnap) => {
      const data = docSnap.data() as {
        email?: string;
        source?: SignupSource;
        createdAt?: Timestamp;
      };
      return {
        id: docSnap.id,
        email: data.email ?? '',
        source: data.source ?? 'newsletter',
        createdAt: data.createdAt ? data.createdAt.toDate() : null,
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, SUBSCRIBERS_COLLECTION);
  }
}

export async function removeSubscriber(subscriberId: string): Promise<void> {
  const path = `${SUBSCRIBERS_COLLECTION}/${subscriberId}`;
  try {
    await deleteDoc(doc(db, SUBSCRIBERS_COLLECTION, subscriberId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function signInOrganiserWithGoogle(): Promise<User> {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  const result = await signInWithPopup(auth, provider);
  return result.user;
}

export async function signOutOrganiser(): Promise<void> {
  await signOut(auth);
}

export function subscribeOrganiserAuth(callback: (user: User | null) => void): () => void {
  return onAuthStateChanged(auth, callback);
}
