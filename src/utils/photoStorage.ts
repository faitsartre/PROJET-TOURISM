/**
 * Client-side photo storage utility using IndexedDB with Canvas compression.
 * Avoids raw uncompressed base64 bloat while providing real local persistence.
 */

const DB_NAME = 'ruangdesa_photo_db';
const DB_VERSION = 1;
const STORE_NAME = 'photos';

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('IndexedDB not available'));
      return;
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function compressImageFile(file: File, maxWidth = 800, quality = 0.8): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        let width = img.width;
        let height = img.height;

        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(e.target?.result as string);
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', quality);
        resolve(dataUrl);
      };
      img.onerror = reject;
      img.src = e.target?.result as string;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export async function storePhotoBlob(id: string, dataUrl: string): Promise<string> {
  try {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(STORE_NAME, 'readwrite');
      const store = transaction.objectStore(STORE_NAME);
      const req = store.put({ id, dataUrl, savedAt: new Date().toISOString() });
      req.onsuccess = () => resolve(dataUrl);
      req.onerror = () => reject(req.error);
    });
  } catch {
    // Fallback to localStorage thumbnail if IndexedDB is blocked
    try {
      localStorage.setItem(`ruangdesa_photo_${id}`, dataUrl);
    } catch {
      // ignore
    }
    return dataUrl;
  }
}

export async function getPhotoBlob(id: string): Promise<string | null> {
  try {
    const db = await openDatabase();
    return new Promise((resolve) => {
      const transaction = db.transaction(STORE_NAME, 'readonly');
      const store = transaction.objectStore(STORE_NAME);
      const req = store.get(id);
      req.onsuccess = () => {
        if (req.result && req.result.dataUrl) {
          resolve(req.result.dataUrl);
        } else {
          // Check fallback
          const fallback = localStorage.getItem(`ruangdesa_photo_${id}`);
          resolve(fallback);
        }
      };
      req.onerror = () => {
        const fallback = localStorage.getItem(`ruangdesa_photo_${id}`);
        resolve(fallback);
      };
    });
  } catch {
    return localStorage.getItem(`ruangdesa_photo_${id}`);
  }
}

export async function deletePhotoBlob(id: string): Promise<void> {
  try {
    const db = await openDatabase();
    const transaction = db.transaction(STORE_NAME, 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    store.delete(id);
  } catch {
    // ignore
  }
  localStorage.removeItem(`ruangdesa_photo_${id}`);
}
