"use client";

import {
  DEFAULT_LETTERS,
  DEFAULT_PHOTOS,
  DEFAULT_SECRETS,
  DEFAULT_SETTINGS,
  DEFAULT_TIMELINE,
  UPLOADED_GALLERY_PHOTOS,
} from "./defaultData";
import {
  LoveLetter,
  PhotoMemory,
  ScrapbookSettings,
  SecretMemory,
  TimelineMemory,
} from "@/types/memory";

const DB_NAME = "MyLittleWorldScrapbookDB";
const DB_VERSION = 1;

const STORES = {
  PHOTOS: "photos",
  TIMELINE: "timeline",
  LETTERS: "letters",
  SECRETS: "secrets",
  SETTINGS: "settings",
} as const;

type StoreName = (typeof STORES)[keyof typeof STORES];

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined" || !("indexedDB" in window)) {
      reject(new Error("IndexedDB unavailable"));
      return;
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      Object.values(STORES).forEach((storeName) => {
        if (!db.objectStoreNames.contains(storeName)) {
          db.createObjectStore(storeName, { keyPath: "id" });
        }
      });
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function getAllFromStore<T>(storeName: StoreName): Promise<T[]> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, "readonly");
    const store = tx.objectStore(storeName);
    const req = store.getAll();
    req.onsuccess = () => resolve(req.result as T[]);
    req.onerror = () => reject(req.error);
  });
}

async function replaceStore<T extends { id: string }>(
  storeName: StoreName,
  items: T[]
): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, "readwrite");
    const store = tx.objectStore(storeName);
    const clearReq = store.clear();
    clearReq.onsuccess = () => {
      items.forEach((item) => store.put(item));
    };
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export interface ScrapbookDataState {
  photos: PhotoMemory[];
  timeline: TimelineMemory[];
  letters: LoveLetter[];
  secrets: SecretMemory[];
  settings: ScrapbookSettings;
}

export async function loadScrapbookData(): Promise<ScrapbookDataState> {
  try {
    const [photos, timeline, letters, secrets, settingsArr] = await Promise.all([
      getAllFromStore<PhotoMemory>(STORES.PHOTOS),
      getAllFromStore<TimelineMemory>(STORES.TIMELINE),
      getAllFromStore<LoveLetter>(STORES.LETTERS),
      getAllFromStore<SecretMemory>(STORES.SECRETS),
      getAllFromStore<ScrapbookSettings>(STORES.SETTINGS),
    ]);

    const hasSeeded =
      photos.length > 0 ||
      timeline.length > 0 ||
      letters.length > 0 ||
      settingsArr.length > 0;

    if (!hasSeeded) {
      const initial: ScrapbookDataState = {
        photos: DEFAULT_PHOTOS,
        timeline: DEFAULT_TIMELINE,
        letters: DEFAULT_LETTERS,
        secrets: DEFAULT_SECRETS,
        settings: DEFAULT_SETTINGS,
      };
      await saveAllScrapbookData(initial);
      return initial;
    }

    // Ensure newly added user gallery photos (user-photo-01..17) appear automatically
    // even if the browser already seeded an earlier version of IndexedDB.
    const existingIds = new Set(photos.map((p) => p.id));
    const missingUploaded = UPLOADED_GALLERY_PHOTOS.filter(
      (p) => !existingIds.has(p.id)
    );

    const mergedPhotos =
      photos.length > 0
        ? [...missingUploaded, ...photos]
        : DEFAULT_PHOTOS;

    if (missingUploaded.length > 0) {
      await replaceStore(STORES.PHOTOS, mergedPhotos);
    }

    return {
      photos: mergedPhotos,
      timeline: timeline.length > 0 ? timeline : DEFAULT_TIMELINE,
      letters: letters.length > 0 ? letters : DEFAULT_LETTERS,
      secrets: secrets.length > 0 ? secrets : DEFAULT_SECRETS,
      settings: settingsArr[0] ? { ...DEFAULT_SETTINGS, ...settingsArr[0] } : DEFAULT_SETTINGS,
    };
  } catch {
    return {
      photos: DEFAULT_PHOTOS,
      timeline: DEFAULT_TIMELINE,
      letters: DEFAULT_LETTERS,
      secrets: DEFAULT_SECRETS,
      settings: DEFAULT_SETTINGS,
    };
  }
}

export async function saveAllScrapbookData(data: ScrapbookDataState): Promise<void> {
  await Promise.all([
    replaceStore(STORES.PHOTOS, data.photos),
    replaceStore(STORES.TIMELINE, data.timeline),
    replaceStore(STORES.LETTERS, data.letters),
    replaceStore(STORES.SECRETS, data.secrets),
    replaceStore(STORES.SETTINGS, [data.settings]),
  ]);
}

export async function savePhotos(photos: PhotoMemory[]): Promise<void> {
  await replaceStore(STORES.PHOTOS, photos);
}

export async function saveTimeline(timeline: TimelineMemory[]): Promise<void> {
  await replaceStore(STORES.TIMELINE, timeline);
}

export async function saveLetters(letters: LoveLetter[]): Promise<void> {
  await replaceStore(STORES.LETTERS, letters);
}

export async function saveSecrets(secrets: SecretMemory[]): Promise<void> {
  await replaceStore(STORES.SECRETS, secrets);
}

export async function saveSettings(settings: ScrapbookSettings): Promise<void> {
  await replaceStore(STORES.SETTINGS, [settings]);
}

export async function resetScrapbookData(): Promise<ScrapbookDataState> {
  const fresh: ScrapbookDataState = {
    photos: DEFAULT_PHOTOS,
    timeline: DEFAULT_TIMELINE,
    letters: DEFAULT_LETTERS,
    secrets: DEFAULT_SECRETS,
    settings: DEFAULT_SETTINGS,
  };
  await saveAllScrapbookData(fresh);
  return fresh;
}

/**
 * Compresses an uploaded image file to a fast-loading JPEG/WebP Data URL
 * while preserving crisp quality for Polaroids & full-screen lightbox.
 */
export function compressImageFile(file: File, maxDimension = 1400, quality = 0.85): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDimension || height > maxDimension) {
          if (width >= height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const compressed = canvas.toDataURL("image/jpeg", quality);
        resolve(compressed);
      };
      img.onerror = () => reject(new Error("Could not process image"));
      img.src = reader.result as string;
    };
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });
}

export function readAudioFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error("Failed to read audio file"));
    reader.readAsDataURL(file);
  });
}
