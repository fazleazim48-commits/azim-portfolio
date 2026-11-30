import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react'
import { DEFAULT_PORTFOLIO_DATA } from '../data'
import {
  clearAllMediaAssets,
  clearStoredPortfolioData,
  compressImageFile,
  loadAllMediaAssets,
  loadStoredPortfolioData,
  saveMediaAsset,
  saveStoredPortfolioData,
} from '../utils/storage'
import {
  clearSession,
  createSession,
  getStoredSession,
  updateAdminCredentials,
  verifyAdminCredentials,
} from '../utils/auth'

const PortfolioContext = createContext(null)

function hydrateImages(baseData, mediaMap) {
  const next = structuredClone(baseData)
  for (const key of ['navAvatar', 'heroPortrait', 'aboutPortrait']) {
    if (mediaMap[key]) {
      next.images[key] = { ...next.images[key], src: mediaMap[key] }
    } else if (next.images[key]?.src?.startsWith('idb:')) {
      next.images[key].src = DEFAULT_PORTFOLIO_DATA.images[key].src
    }
  }
  next.projects = (next.projects || []).map((project) => {
    const mKey = `project:${project.id}`
    if (mediaMap[mKey]) {
      return { ...project, image: { ...project.image, src: mediaMap[mKey] } }
    }
    if (project.image?.src?.startsWith('idb:')) {
      const fallback = DEFAULT_PORTFOLIO_DATA.projects.find(
        (p) => p.id === project.id
      )
      return {
        ...project,
        image: {
          ...project.image,
          src: fallback?.image?.src || '/images/project-khamarbari.webp',
        },
      }
    }
    return project
  })
  return next
}

export function PortfolioProvider({ children }) {
  const [data, setData] = useState(() => loadStoredPortfolioData())
  const [session, setSession] = useState(() => getStoredSession())
  const [authModalOpen, setAuthModalOpen] = useState(false)
  const [adminDrawerOpen, setAdminDrawerOpen] = useState(false)

  useEffect(() => {
    let active = true
    loadAllMediaAssets().then((mediaMap) => {
      if (!active || Object.keys(mediaMap).length === 0) return
      setData((prev) => hydrateImages(prev, mediaMap))
    })
    return () => {
      active = false
    }
  }, [])

  // Keyboard shortcut Ctrl+Shift+A opens Admin / Auth
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault()
        if (session) setAdminDrawerOpen((v) => !v)
        else setAuthModalOpen(true)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [session])

  const updateData = useCallback((updater) => {
    setData((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater
      saveStoredPortfolioData(next)
      return next
    })
  }, [])

  const uploadMedia = useCallback(
    async (slotKey, file, maxWidth = 1280) => {
      const { dataUrl, width, height } = await compressImageFile(file, maxWidth)
      await saveMediaAsset(slotKey, dataUrl)
      setData((prev) => {
        const next = structuredClone(prev)
        if (slotKey.startsWith('project:')) {
          const id = slotKey.replace('project:', '')
          next.projects = next.projects.map((p) =>
            p.id === id
              ? { ...p, image: { ...p.image, src: dataUrl, width, height } }
              : p
          )
        } else if (next.images[slotKey]) {
          next.images[slotKey] = {
            ...next.images[slotKey],
            src: dataUrl,
            width,
            height,
          }
        }
        saveStoredPortfolioData(next)
        return next
      })
      return dataUrl
    },
    []
  )

  const login = useCallback(async (email, password) => {
    const res = await verifyAdminCredentials(email, password)
    if (res.ok) {
      const nextSession = createSession(res.email)
      setSession(nextSession)
      setAuthModalOpen(false)
      setAdminDrawerOpen(true)
    }
    return res
  }, [])

  const logout = useCallback(() => {
    clearSession()
    setSession(null)
    setAdminDrawerOpen(false)
  }, [])

  const changePassword = useCallback(async (email, newPassword) => {
    const updatedEmail = await updateAdminCredentials(email, newPassword)
    const nextSession = createSession(updatedEmail)
    setSession(nextSession)
    return updatedEmail
  }, [])

  const openAdmin = useCallback(() => {
    if (session) setAdminDrawerOpen(true)
    else setAuthModalOpen(true)
  }, [session])

  const exportBackupJson = useCallback(() => {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'azim-portfolio-backup.json'
    a.click()
    URL.revokeObjectURL(url)
  }, [data])

  const importBackupJson = useCallback(async (file) => {
    const text = await file.text()
    const parsed = JSON.parse(text)
    if (!parsed || !parsed.site || !parsed.hero) {
      throw new Error('Invalid portfolio backup JSON file.')
    }
    // Persist any embedded data-URL images into IndexedDB
    for (const key of ['navAvatar', 'heroPortrait', 'aboutPortrait']) {
      if (parsed.images?.[key]?.src?.startsWith('data:')) {
        await saveMediaAsset(key, parsed.images[key].src)
      }
    }
    for (const proj of parsed.projects || []) {
      if (proj.image?.src?.startsWith('data:')) {
        await saveMediaAsset(`project:${proj.id}`, proj.image.src)
      }
    }
    saveStoredPortfolioData(parsed)
    setData(parsed)
  }, [])

  const resetAllToDefault = useCallback(async () => {
    clearStoredPortfolioData()
    await clearAllMediaAssets()
    setData(structuredClone(DEFAULT_PORTFOLIO_DATA))
  }, [])

  return (
    <PortfolioContext.Provider
      value={{
        data,
        isAuthenticated: Boolean(session),
        adminEmail: session?.email || '',
        authModalOpen,
        setAuthModalOpen,
        adminDrawerOpen,
        setAdminDrawerOpen,
        openAdmin,
        login,
        logout,
        changePassword,
        updateData,
        uploadMedia,
        exportBackupJson,
        importBackupJson,
        resetAllToDefault,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  )
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext)
  if (!ctx) throw new Error('usePortfolio must be used inside PortfolioProvider')
  return ctx
}
