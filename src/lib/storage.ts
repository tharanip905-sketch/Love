"use client";

import {
  BIRTHDAY_HEALER_LETTER,
  DEFAULT_LETTERS,
  DEFAULT_PHOTOS,
  DEFAULT_SECRETS,
  DEFAULT_SETTINGS,
  DEFAULT_TIMELINE,
  DEFAULT_WISHES,
  UPLOADED_GALLERY_PHOTOS,
} from "./defaultData";
import {
  BirthdayWish,
  LoveLetter,
  PhotoMemory,
  ScrapbookSettings,
  SecretMemory,
  TimelineMemory,
} from "@/types/memory";

const DB_NAME = "MyLittleWorldScrapbookDB";
const DB_VERSION = 2;

const STORES = {
  PHOTOS: "photos",
  TIMELINE: "timeline",
  LETTERS: "letters",
  SECRETS: "secrets",
  WISHES: "wishes",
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
  wishes: BirthdayWish[];
  settings: ScrapbookSettings;
}

function mergeBuiltIns<T extends { id: string }>(
  existing: T[],
  defaults: T[]
): T[] {
  const defaultMap = new Map(defaults.map((item) => [item.id, item]));
  const customOnly = existing.filter((item) => !defaultMap.has(item.id));
  return [...customOnly, ...defaults];
}

export async function loadScrapbookData(): Promise<ScrapbookDataState> {
  try {
    const [photos, timeline, letters, secrets, wishes, settingsArr] =
      await Promise.all([
        getAllFromStore<PhotoMemory>(STORES.PHOTOS),
        getAllFromStore<TimelineMemory>(STORES.TIMELINE),
        getAllFromStore<LoveLetter>(STORES.LETTERS),
        getAllFromStore<SecretMemory>(STORES.SECRETS),
        getAllFromStore<BirthdayWish>(STORES.WISHES),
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
        wishes: DEFAULT_WISHES,
        settings: DEFAULT_SETTINGS,
      };
      await saveAllScrapbookData(initial);
      return initial;
    }

    const currentSettings = settingsArr[0]
      ? { ...DEFAULT_SETTINGS, ...settingsArr[0], localeVersion: settingsArr[0].localeVersion }
      : DEFAULT_SETTINGS;

    // Upgrade built-in text items to latest Tanglish edition while preserving user-added custom items
    if (currentSettings.localeVersion !== "tanglish-v2") {
      const favMap = new Map(photos.map((p) => [p.id, p.isFavorite]));
      const refreshedDefaults = DEFAULT_PHOTOS.map((p) => ({
        ...p,
        isFavorite: favMap.has(p.id) ? favMap.get(p.id) : p.isFavorite,
      }));
      const upgradedPhotos = mergeBuiltIns(photos, refreshedDefaults);
      const upgradedLetters = mergeBuiltIns(letters, DEFAULT_LETTERS);
      const upgradedWishes = mergeBuiltIns(wishes, DEFAULT_WISHES);
      const upgradedSecrets = mergeBuiltIns(secrets, DEFAULT_SECRETS);
      const upgradedSettings: ScrapbookSettings = {
        ...currentSettings,
        secretHint: DEFAULT_SETTINGS.secretHint,
        localeVersion: "tanglish-v2",
      };

      const upgraded: ScrapbookDataState = {
        photos: upgradedPhotos,
        timeline: DEFAULT_TIMELINE,
        letters: upgradedLetters,
        secrets: upgradedSecrets,
        wishes: upgradedWishes,
        settings: upgradedSettings,
      };
      await saveAllScrapbookData(upgraded);
      return upgraded;
    }

    const existingIds = new Set(photos.map((p) => p.id));
    const missingUploaded = UPLOADED_GALLERY_PHOTOS.filter(
      (p) => !existingIds.has(p.id)
    );

    const mergedPhotos =
      photos.length > 0 ? [...missingUploaded, ...photos] : DEFAULT_PHOTOS;

    if (missingUploaded.length > 0) {
      await replaceStore(STORES.PHOTOS, mergedPhotos);
    }

    const hasBirthdayLetter = letters.some(
      (l) => l.id === BIRTHDAY_HEALER_LETTER.id
    );
    const mergedLetters =
      letters.length > 0
        ? hasBirthdayLetter
          ? letters
          : [BIRTHDAY_HEALER_LETTER, ...letters]
        : DEFAULT_LETTERS;

    if (!hasBirthdayLetter && letters.length > 0) {
      await replaceStore(STORES.LETTERS, mergedLetters);
    }

    const mergedWishes = wishes.length > 0 ? wishes : DEFAULT_WISHES;
    if (wishes.length === 0) {
      await replaceStore(STORES.WISHES, mergedWishes);
    }

    return {
      photos: mergedPhotos,
      timeline: timeline.length > 0 ? timeline : DEFAULT_TIMELINE,
      letters: mergedLetters,
      secrets: secrets.length > 0 ? secrets : DEFAULT_SECRETS,
      wishes: mergedWishes,
      settings: currentSettings,
    };
  } catch {
    return {
      photos: DEFAULT_PHOTOS,
      timeline: DEFAULT_TIMELINE,
      letters: DEFAULT_LETTERS,
      secrets: DEFAULT_SECRETS,
      wishes: DEFAULT_WISHES,
      settings: DEFAULT_SETTINGS,
    };
  }
}

export async function saveAllScrapbookData(
  data: ScrapbookDataState
): Promise<void> {
  await Promise.all([
    replaceStore(STORES.PHOTOS, data.photos),
    replaceStore(STORES.TIMELINE, data.timeline),
    replaceStore(STORES.LETTERS, data.letters),
    replaceStore(STORES.SECRETS, data.secrets),
    replaceStore(STORES.WISHES, data.wishes),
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

export async function saveWishes(wishes: BirthdayWish[]): Promise<void> {
  await replaceStore(STORES.WISHES, wishes);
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
    wishes: DEFAULT_WISHES,
    settings: DEFAULT_SETTINGS,
  };
  await saveAllScrapbookData(fresh);
  return fresh;
}

export function compressImageFile(
  file: File,
  maxDimension = 1400,
  quality = 0.85
): Promise<string> {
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
