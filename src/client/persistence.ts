import {
  decodeImageSkinSettings,
  DEFAULT_IMAGE_SKIN_SETTINGS,
  type ImageSkinSettings,
} from "../skin-settings.js";

export const IMAGE_SKIN_STORAGE_KEY = "dsh-image-skin/settings/v1";
const DATABASE_NAME = "dsh-image-skin";
const ASSET_STORE = "assets";

export interface SkinMetadataStorage {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
}

export function browserSkinStorage(): SkinMetadataStorage | undefined {
  try {
    return globalThis.localStorage;
  } catch {
    return undefined;
  }
}

export function loadImageSkinSettings(
  storage: SkinMetadataStorage | undefined,
): ImageSkinSettings {
  if (storage === undefined) return structuredClone(DEFAULT_IMAGE_SKIN_SETTINGS);
  try {
    const raw = storage.getItem(IMAGE_SKIN_STORAGE_KEY);
    return raw === null
      ? structuredClone(DEFAULT_IMAGE_SKIN_SETTINGS)
      : (decodeImageSkinSettings(JSON.parse(raw)) ??
          structuredClone(DEFAULT_IMAGE_SKIN_SETTINGS));
  } catch {
    return structuredClone(DEFAULT_IMAGE_SKIN_SETTINGS);
  }
}

export function saveImageSkinSettings(
  storage: SkinMetadataStorage | undefined,
  settings: ImageSkinSettings,
): boolean {
  if (storage === undefined) return false;
  try {
    storage.setItem(IMAGE_SKIN_STORAGE_KEY, JSON.stringify(settings));
    return true;
  } catch {
    return false;
  }
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (globalThis.indexedDB === undefined) {
      reject(new Error("IndexedDB is unavailable."));
      return;
    }
    const request = globalThis.indexedDB.open(DATABASE_NAME, 1);
    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains(ASSET_STORE)) {
        request.result.createObjectStore(ASSET_STORE);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("Unable to open image storage."));
  });
}

async function assetRequest<T>(
  mode: IDBTransactionMode,
  operation: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
  const database = await openDatabase();
  try {
    return await new Promise<T>((resolve, reject) => {
      const transaction = database.transaction(ASSET_STORE, mode);
      const request = operation(transaction.objectStore(ASSET_STORE));
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error ?? new Error("Image storage failed."));
    });
  } finally {
    database.close();
  }
}

export async function saveImageAsset(id: string, blob: Blob): Promise<void> {
  await assetRequest("readwrite", (store) => store.put(blob, id));
}

export async function loadImageAsset(id: string): Promise<Blob | undefined> {
  return assetRequest<Blob | undefined>("readonly", (store) => store.get(id));
}

export async function deleteImageAsset(id: string): Promise<void> {
  await assetRequest("readwrite", (store) => store.delete(id));
}
