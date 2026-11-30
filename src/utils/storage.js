import { DEFAULT_PORTFOLIO_DATA } from '../data'

const DATA_STORAGE_KEY = 'azim_portfolio_data_v2'
const IDB_NAME = 'azim_portfolio_db'
const IDB_STORE = 'media'

function openMediaDB() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'))
      return
    }
    const req = indexedDB.open(IDB_NAME, 1)
    req.onupgradeneeded = () => {
      const db = req.result
      if (!db.objectStoreNames.contains(IDB_STORE)) {
        db.createObjectStore(IDB_STORE)
      }
    }
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
}

export async function saveMediaAsset(key, dataUrl) {
  const db = await openMediaDB()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(IDB_STORE, 'readwrite')
    tx.objectStore(IDB_STORE).put(dataUrl, key)
    tx.oncomplete = () => resolve()
    tx.onerror = () => reject(tx.error)
  })
}

export async function loadAllMediaAssets() {
  try {
    const db = await openMediaDB()
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readonly')
      const store = tx.objectStore(IDB_STORE)
      const map = {}
      const cursorReq = store.openCursor()
      cursorReq.onsuccess = (e) => {
        const cursor = e.target.result
        if (cursor) {
          map[cursor.key] = cursor.value
          cursor.continue()
        } else {
          resolve(map)
        }
      }
      cursorReq.onerror = () => reject(cursorReq.error)
    })
  } catch {
    return {}
  }
}

export async function clearAllMediaAssets() {
  try {
    const db = await openMediaDB()
    await new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readwrite')
      tx.objectStore(IDB_STORE).clear()
      tx.oncomplete = () => resolve()
      tx.onerror = () => reject(tx.error)
    })
  } catch {}
}

export function compressImageFile(file, maxWidth = 1280, quality = 0.86) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('Failed to read image file'))
    reader.onload = () => {
      const img = new Image()
      img.onerror = () => reject(new Error('Invalid image format'))
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width)
        const w = Math.round(img.width * scale)
        const h = Math.round(img.height * scale)
        const canvas = document.createElement('canvas')
        canvas.width = w
        canvas.height = h
        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, 0, 0, w, h)
        let dataUrl = canvas.toDataURL('image/webp', quality)
        if (!dataUrl.startsWith('data:image/webp')) {
          dataUrl = canvas.toDataURL('image/jpeg', quality)
        }
        resolve({ dataUrl, width: w, height: h })
      }
      img.src = reader.result
    }
    reader.readAsDataURL(file)
  })
}

export function loadStoredPortfolioData() {
  try {
    const raw = localStorage.getItem(DATA_STORAGE_KEY)
    if (!raw) return structuredClone(DEFAULT_PORTFOLIO_DATA)
    const parsed = JSON.parse(raw)
    return {
      ...structuredClone(DEFAULT_PORTFOLIO_DATA),
      ...parsed,
      site: { ...DEFAULT_PORTFOLIO_DATA.site, ...(parsed.site || {}) },
      images: {
        navAvatar: {
          ...DEFAULT_PORTFOLIO_DATA.images.navAvatar,
          ...(parsed.images?.navAvatar || {}),
        },
        heroPortrait: {
          ...DEFAULT_PORTFOLIO_DATA.images.heroPortrait,
          ...(parsed.images?.heroPortrait || {}),
        },
        aboutPortrait: {
          ...DEFAULT_PORTFOLIO_DATA.images.aboutPortrait,
          ...(parsed.images?.aboutPortrait || {}),
        },
      },
      contact: { ...DEFAULT_PORTFOLIO_DATA.contact, ...(parsed.contact || {}) },
      hero: { ...DEFAULT_PORTFOLIO_DATA.hero, ...(parsed.hero || {}) },
      experience: {
        ...DEFAULT_PORTFOLIO_DATA.experience,
        ...(parsed.experience || {}),
      },
      process: { ...DEFAULT_PORTFOLIO_DATA.process, ...(parsed.process || {}) },
      about: { ...DEFAULT_PORTFOLIO_DATA.about, ...(parsed.about || {}) },
    }
  } catch {
    return structuredClone(DEFAULT_PORTFOLIO_DATA)
  }
}

export function saveStoredPortfolioData(data) {
  // Strip inline data: URLs before storing JSON in localStorage; binary assets live in IndexedDB
  const clean = structuredClone(data)
  for (const key of ['navAvatar', 'heroPortrait', 'aboutPortrait']) {
    if (clean.images?.[key]?.src?.startsWith('data:')) {
      clean.images[key].src = `idb:${key}`
    }
  }
  if (Array.isArray(clean.projects)) {
    clean.projects = clean.projects.map((p) => {
      if (p.image?.src?.startsWith('data:')) {
        return { ...p, image: { ...p.image, src: `idb:project:${p.id}` } }
      }
      return p
    })
  }
  localStorage.setItem(DATA_STORAGE_KEY, JSON.stringify(clean))
}

export function clearStoredPortfolioData() {
  localStorage.removeItem(DATA_STORAGE_KEY)
}
