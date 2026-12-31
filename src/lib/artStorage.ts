import { CARD_BACK_ID, LOCATIONS, SPY_CARD_ID } from '../data/locations';
import { getSupabaseClient } from './supabase';
import type { CardArtEntry } from '../types/game';

const DB_NAME = 'dossie_oculto_card_art_v1';
const STORE_NAME = 'card_artworks';
const STORAGE_BUCKET = 'card-art';

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'cardId' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function loadAllCardArt(): Promise<Record<string, CardArtEntry>> {
  try {
    const db = await openDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();
      req.onsuccess = () => {
        const result: Record<string, CardArtEntry> = {};
        for (const entry of req.result as CardArtEntry[]) {
          result[entry.cardId] = entry;
        }
        resolve(result);
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    return {};
  }
}

export async function saveCardArtEntry(entry: CardArtEntry): Promise<void> {
  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(entry);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function deleteCardArtEntry(cardId: string): Promise<void> {
  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).delete(cardId);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function clearAllCardArt(): Promise<void> {
  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).clear();
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

/**
 * Process an uploaded image file into a crisp 2:3 card-ready data URL (max 900x1350)
 * so it stays fast on mobile devices while preserving full visual detail.
 */
export async function processImageFile(
  file: File,
  cardId: string
): Promise<CardArtEntry> {
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Não foi possível ler a imagem.'));
      el.src = objectUrl;
    });

    const maxW = 900;
    const maxH = 1350;
    const scale = Math.min(1, maxW / img.naturalWidth, maxH / img.naturalHeight);
    const outW = Math.max(1, Math.round(img.naturalWidth * scale));
    const outH = Math.max(1, Math.round(img.naturalHeight * scale));

    const canvas = document.createElement('canvas');
    canvas.width = outW;
    canvas.height = outH;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Contexto gráfico indisponível.');
    }
    ctx.drawImage(img, 0, 0, outW, outH);

    const dataUrl = canvas.toDataURL('image/webp', 0.88);

    // Optional cloud upload to Supabase Storage bucket `card-art` when configured
    let remoteUrl: string | undefined;
    const supabase = getSupabaseClient();
    if (supabase) {
      try {
        const blob = await new Promise<Blob | null>((resolve) =>
          canvas.toBlob((b) => resolve(b), 'image/webp', 0.88)
        );
        if (blob) {
          const path = `custom/${cardId}.webp`;
          const { error } = await supabase.storage
            .from(STORAGE_BUCKET)
            .upload(path, blob, { upsert: true, contentType: 'image/webp' });
          if (!error) {
            const { data } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(path);
            if (data?.publicUrl) {
              remoteUrl = `${data.publicUrl}?t=${Date.now()}`;
            }
          }
        }
      } catch {
        // Storage bucket may not be created yet; keep local IndexedDB copy smoothly
      }
    }

    const entry: CardArtEntry = {
      cardId,
      dataUrl,
      fileName: file.name,
      width: img.naturalWidth,
      height: img.naturalHeight,
      updatedAt: Date.now(),
      remoteUrl,
    };

    await saveCardArtEntry(entry);
    return entry;
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

/**
 * Matches a dragged filename (e.g. "01_museu.png", "infiltrado.webp", "navio-cruzeiro.jpg")
 * to one of the 30 scenarios, the Infiltrado card, or the Card Back.
 */
export function matchFilenameToCardId(fileName: string): string | null {
  const base = fileName.replace(/\.[^.]+$/, '');
  const norm = normalizeText(base);

  if (
    norm.includes('infiltrado') ||
    norm.includes('espiao') ||
    norm.includes('spy') ||
    norm === '0' ||
    norm === '00'
  ) {
    return SPY_CARD_ID;
  }

  if (norm.includes('verso') || norm.includes('back') || norm.includes('capa')) {
    return CARD_BACK_ID;
  }

  // Exact number prefix match (e.g., "01", "1 - museu", "21_cruzeiro")
  const leadingNum = base.match(/^0*(\d{1,2})(?:\b|[^0-9])/);
  if (leadingNum) {
    const num = Number(leadingNum[1]);
    const byNum = LOCATIONS.find((loc) => loc.number === num);
    if (byNum) return byNum.id;
  }

  // Keyword fuzzy match against location names
  for (const loc of LOCATIONS) {
    const locNorm = normalizeText(loc.name);
    const shortNorm = normalizeText(loc.shortName);
    if (norm.includes(locNorm) || locNorm.includes(norm) || norm.includes(shortNorm)) {
      return loc.id;
    }
    const tokens = locNorm.split(' ').filter((t) => t.length >= 4);
    if (tokens.some((token) => norm.includes(token))) {
      return loc.id;
    }
  }

  return null;
}
