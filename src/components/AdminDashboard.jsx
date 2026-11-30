import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Download,
  ImagePlus,
  LogOut,
  Plus,
  RotateCcw,
  ShieldCheck,
  Trash2,
  Upload,
  X,
} from 'lucide-react'
import { usePortfolio } from '../context/PortfolioContext'

const TABS = [
  { id: 'hero', label: 'Hero & Photos' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Job Skills & Exp' },
  { id: 'about', label: 'About & Contact' },
  { id: 'security', label: 'Security & Export' },
]

function ImageUploader({ label, currentSrc, slotKey, onUpload, maxWidth = 1280 }) {
  const [uploading, setUploading] = useState(false)

  const handleFile = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    try {
      await onUpload(slotKey, file, maxWidth)
    } finally {
      setUploading(false)
      e.target.value = ''
    }
  }

  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-hairline bg-bg p-3.5">
      <div className="flex items-center gap-3.5 min-w-0">
        <img
          src={currentSrc}
          alt={label}
          className="h-14 w-14 shrink-0 rounded-lg border border-hairline object-cover"
        />
        <div className="min-w-0">
          <p className="text-sm font-medium text-primary truncate">{label}</p>
          <p className="mono-label mt-0.5 text-[10px]">
            Auto-optimized to WebP
          </p>
        </div>
      </div>

      <label className="studio-btn-secondary shrink-0 cursor-pointer px-3.5 py-2 text-xs">
        <ImagePlus className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
        <span>{uploading ? 'Saving...' : 'Change'}</span>
        <input
          type="file"
          accept="image/*"
          onChange={handleFile}
          className="sr-only"
        />
      </label>
    </div>
  )
}

export default function AdminDashboard({ reducedMotion }) {
  const {
    data,
    adminEmail,
    adminDrawerOpen,
    setAdminDrawerOpen,
    logout,
    changePassword,
    updateData,
    uploadMedia,
    exportBackupJson,
    importBackupJson,
    resetAllToDefault,
  } = usePortfolio()

  const [tab, setTab] = useState('hero')
  const [notice, setNotice] = useState('')
  const [newSkillText, setNewSkillText] = useState({})
  const [secForm, setSecForm] = useState({
    email: adminEmail || 'fazleazim48@gmail.com',
    password: '',
  })

  useEffect(() => {
    if (!adminDrawerOpen) return
    setSecForm((prev) => ({ ...prev, email: adminEmail || prev.email }))
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setAdminDrawerOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [adminDrawerOpen, adminEmail, setAdminDrawerOpen])

  const flash = (msg) => {
    setNotice(msg)
    window.setTimeout(() => setNotice(''), 3200)
  }

  const handleAddProject = () => {
    const id = `project-${Date.now()}`
    const nextIdx = String(data.projects.length + 1).padStart(2, '0')
    updateData((prev) => ({
      ...prev,
      projects: [
        ...prev.projects,
        {
          id,
          index: nextIdx,
          category: 'Web Application',
          title: 'New Project Title',
          summary: 'Concise overview of the problem solved and architecture.',
          role: 'Full-Stack Web Developer',
          stack: ['React', 'Tailwind CSS'],
          whatIBuilt: ['Implemented core UI and backend integration.'],
          image: {
            src: '/images/project-khamarbari.webp',
            alt: 'New project preview',
            width: 1280,
            height: 800,
          },
          links: [{ label: 'Live Site', href: 'https://' }],
        },
      ],
    }))
    flash('Added new project card.')
  }

  return (
    <AnimatePresence>
      {adminDrawerOpen && (
        <motion.div
          key="admin-drawer-backdrop"
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setAdminDrawerOpen(false)}
          className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio Admin Dashboard"
        >
          <motion.aside
            initial={reducedMotion ? false : { x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-2xl flex-col border-l border-hairline-strong bg-panel shadow-panel-lift"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-hairline px-6 py-4">
              <div>
                <p className="mono-label text-accent">ADMIN CMS // AUTHENTICATED</p>
                <p className="mt-0.5 text-xs text-muted">{adminEmail}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={logout}
                  className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-bg px-3.5 py-1.5 text-xs text-muted transition-colors hover:border-hairline-strong hover:text-primary"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Sign out</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAdminDrawerOpen(false)}
                  aria-label="Close admin panel"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-bg text-primary hover:border-hairline-strong"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 overflow-x-auto border-b border-hairline px-6 py-2.5">
              {TABS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.06em] transition-colors ${
                    tab === item.id
                      ? 'bg-accent text-black font-medium'
                      : 'text-muted hover:text-primary'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {notice && (
              <div className="border-b border-accent/30 bg-accent/10 px-6 py-2.5 text-xs text-accent">
                {notice}
              </div>
            )}

            {/* Tab Content */}
            <div className="flex-1 space-y-6 overflow-y-auto p-6">
              {tab === 'hero' && (
                <div className="space-y-5">
                  <h3 className="mono-label text-primary">Profile &amp; Hero Images</h3>
                  <div className="space-y-3">
                    <ImageUploader
                      label="Hero Banner Side Portrait"
                      currentSrc={data.images.heroPortrait.src}
                      slotKey="heroPortrait"
                      onUpload={async (k, f, w) => {
                        await uploadMedia(k, f, w)
                        flash('Updated Hero Banner image.')
                      }}
                      maxWidth={960}
                    />
                    <ImageUploader
                      label="Navbar Circular Avatar"
                      currentSrc={data.images.navAvatar.src}
                      slotKey="navAvatar"
                      onUpload={async (k, f, w) => {
                        await uploadMedia(k, f, w)
                        flash('Updated Navbar avatar.')
                      }}
                      maxWidth={320}
                    />
                    <ImageUploader
                      label="About Section Portrait"
                      currentSrc={data.images.aboutPortrait.src}
                      slotKey="aboutPortrait"
                      onUpload={async (k, f, w) => {
                        await uploadMedia(k, f, w)
                        flash('Updated About portrait.')
                      }}
                      maxWidth={960}
                    />
                  </div>

                  <div className="space-y-4 border-t border-hairline pt-5">
                    <h3 className="mono-label text-primary">Identity &amp; Hero Copy</h3>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mono-label mb-1 block">Full Name</label>
                        <input
                          type="text"
                          value={data.site.name}
                          onChange={(e) =>
                            updateData((prev) => ({
                              ...prev,
                              site: { ...prev.site, name: e.target.value },
                            }))
                          }
                          className="w-full rounded-xl border border-hairline bg-bg px-3.5 py-2 text-sm text-primary focus:border-accent focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mono-label mb-1 block">Role Line</label>
                        <input
                          type="text"
                          value={data.site.role}
                          onChange={(e) =>
                            updateData((prev) => ({
                              ...prev,
                              site: { ...prev.site, role: e.target.value },
                            }))
                          }
                          className="w-full rounded-xl border border-hairline bg-bg px-3.5 py-2 text-sm text-primary focus:border-accent focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mono-label mb-1 block">
                        Hero Headline (one line per break)
                      </label>
                      <textarea
                        rows={2}
                        value={data.hero.headlineLines.join('\n')}
                        onChange={(e) =>
                          updateData((prev) => ({
                            ...prev,
                            hero: {
                              ...prev.hero,
                              headlineLines: e.target.value.split('\n'),
                            },
                          }))
                        }
                        className="w-full rounded-xl border border-hairline bg-bg px-3.5 py-2 text-sm text-primary focus:border-accent focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="mono-label mb-1 block">Hero Subheadline</label>
                      <textarea
                        rows={3}
                        value={data.hero.subheadline}
                        onChange={(e) =>
                          updateData((prev) => ({
                            ...prev,
                            hero: { ...prev.hero, subheadline: e.target.value },
                          }))
                        }
                        className="w-full rounded-xl border border-hairline bg-bg px-3.5 py-2 text-sm text-primary focus:border-accent focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {tab === 'projects' && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <h3 className="mono-label text-primary">
                      Projects ({data.projects.length})
                    </h3>
                    <button
                      type="button"
                      onClick={handleAddProject}
                      className="studio-btn-primary px-3.5 py-1.5 text-xs"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Add Project</span>
                    </button>
                  </div>

                  {data.projects.map((proj, idx) => (
                    <div
                      key={proj.id}
                      className="space-y-4 rounded-2xl border border-hairline bg-surface p-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="mono-label text-accent">
                          Project {String(idx + 1).padStart(2, '0')}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateData((prev) => ({
                              ...prev,
                              projects: prev.projects.filter(
                                (p) => p.id !== proj.id
                              ),
                            }))
                          }
                          className="inline-flex items-center gap-1 text-xs text-red-400 hover:text-red-300"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Remove</span>
                        </button>
                      </div>

                      <ImageUploader
                        label="Project Screenshot"
                        currentSrc={proj.image.src}
                        slotKey={`project:${proj.id}`}
                        onUpload={async (k, f, w) => {
                          await uploadMedia(k, f, w)
                          flash(`Updated screenshot for ${proj.title}`)
                        }}
                      />

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                          <label className="mono-label mb-1 block">Title</label>
                          <input
                            type="text"
                            value={proj.title}
                            onChange={(e) =>
                              updateData((prev) => ({
                                ...prev,
                                projects: prev.projects.map((p) =>
                                  p.id === proj.id
                                    ? { ...p, title: e.target.value }
                                    : p
                                ),
                              }))
                            }
                            className="w-full rounded-xl border border-hairline bg-bg px-3 py-2 text-sm text-primary focus:border-accent focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="mono-label mb-1 block">Category</label>
                          <input
                            type="text"
                            value={proj.category}
                            onChange={(e) =>
                              updateData((prev) => ({
                                ...prev,
                                projects: prev.projects.map((p) =>
                                  p.id === proj.id
                                    ? { ...p, category: e.target.value }
                                    : p
                                ),
                              }))
                            }
                            className="w-full rounded-xl border border-hairline bg-bg px-3 py-2 text-sm text-primary focus:border-accent focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="mono-label mb-1 block">Summary</label>
                        <textarea
                          rows={2}
                          value={proj.summary}
                          onChange={(e) =>
                            updateData((prev) => ({
                              ...prev,
                              projects: prev.projects.map((p) =>
                                p.id === proj.id
                                  ? { ...p, summary: e.target.value }
                                  : p
                              ),
                            }))
                          }
                          className="w-full rounded-xl border border-hairline bg-bg px-3 py-2 text-sm text-primary focus:border-accent focus:outline-none"
                        />
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                          <label className="mono-label mb-1 block">
                            Live URL
                          </label>
                          <input
                            type="url"
                            value={proj.links?.[0]?.href || ''}
                            onChange={(e) =>
                              updateData((prev) => ({
                                ...prev,
                                projects: prev.projects.map((p) =>
                                  p.id === proj.id
                                    ? {
                                        ...p,
                                        links: [
                                          { label: 'Live Site', href: e.target.value },
                                        ],
                                      }
                                    : p
                                ),
                              }))
                            }
                            className="w-full rounded-xl border border-hairline bg-bg px-3 py-2 text-sm text-primary focus:border-accent focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="mono-label mb-1 block">
                            Tech Stack (comma separated)
                          </label>
                          <input
                            type="text"
                            value={proj.stack.join(', ')}
                            onChange={(e) =>
                              updateData((prev) => ({
                                ...prev,
                                projects: prev.projects.map((p) =>
                                  p.id === proj.id
                                    ? {
                                        ...p,
                                        stack: e.target.value
                                          .split(',')
                                          .map((s) => s.trim())
                                          .filter(Boolean),
                                      }
                                    : p
                                ),
                              }))
                            }
                            className="w-full rounded-xl border border-hairline bg-bg px-3 py-2 text-sm text-primary focus:border-accent focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {tab === 'skills' && (
                <div className="space-y-6">
                  <h3 className="mono-label text-primary">
                    Job Skill Groups (Editable)
                  </h3>
                  {data.skillGroups.map((grp) => (
                    <div
                      key={grp.group}
                      className="rounded-xl border border-hairline bg-bg p-4"
                    >
                      <p className="mono-label mb-3 text-accent">{grp.group}</p>
                      <div className="flex flex-wrap gap-2">
                        {grp.items.map((skill) => (
                          <span
                            key={skill}
                            className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-panel px-3 py-1 text-xs text-primary"
                          >
                            {skill}
                            <button
                              type="button"
                              aria-label={`Remove ${skill}`}
                              onClick={() =>
                                updateData((prev) => ({
                                  ...prev,
                                  skillGroups: prev.skillGroups.map((g) =>
                                    g.group === grp.group
                                      ? {
                                          ...g,
                                          items: g.items.filter((i) => i !== skill),
                                        }
                                      : g
                                  ),
                                }))
                              }
                              className="text-muted hover:text-red-400"
                            >
                              ×
                            </button>
                          </span>
                        ))}
                      </div>
                      <form
                        onSubmit={(e) => {
                          e.preventDefault()
                          const val = (newSkillText[grp.group] || '').trim()
                          if (!val) return
                          updateData((prev) => ({
                            ...prev,
                            skillGroups: prev.skillGroups.map((g) =>
                              g.group === grp.group && !g.items.includes(val)
                                ? { ...g, items: [...g.items, val] }
                                : g
                            ),
                          }))
                          setNewSkillText((prev) => ({ ...prev, [grp.group]: '' }))
                        }}
                        className="mt-3 flex gap-2"
                      >
                        <input
                          type="text"
                          value={newSkillText[grp.group] || ''}
                          onChange={(e) =>
                            setNewSkillText((prev) => ({
                              ...prev,
                              [grp.group]: e.target.value,
                            }))
                          }
                          placeholder={`Add ${grp.group} skill...`}
                          className="flex-1 rounded-lg border border-hairline bg-panel px-3 py-1.5 text-xs text-primary focus:border-accent focus:outline-none"
                        />
                        <button
                          type="submit"
                          className="rounded-lg border border-hairline bg-panel px-3 py-1.5 text-xs text-accent hover:border-accent"
                        >
                          Add
                        </button>
                      </form>
                    </div>
                  ))}
                </div>
              )}

              {tab === 'about' && (
                <div className="space-y-4">
                  <h3 className="mono-label text-primary">About Bio</h3>
                  <textarea
                    rows={5}
                    value={data.about.paragraphs.join('\n\n')}
                    onChange={(e) =>
                      updateData((prev) => ({
                        ...prev,
                        about: {
                          ...prev.about,
                          paragraphs: e.target.value
                            .split('\n\n')
                            .filter(Boolean),
                        },
                      }))
                    }
                    className="w-full rounded-xl border border-hairline bg-bg px-3.5 py-2.5 text-sm text-primary focus:border-accent focus:outline-none"
                  />

                  <h3 className="mono-label pt-2 text-primary">Contact Info</h3>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mono-label mb-1 block">Phone</label>
                      <input
                        type="text"
                        value={data.contact.phone}
                        onChange={(e) =>
                          updateData((prev) => ({
                            ...prev,
                            contact: {
                              ...prev.contact,
                              phone: e.target.value,
                              phoneHref: `tel:${e.target.value}`,
                            },
                          }))
                        }
                        className="w-full rounded-xl border border-hairline bg-bg px-3 py-2 text-sm text-primary focus:border-accent focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mono-label mb-1 block">Email</label>
                      <input
                        type="email"
                        value={data.contact.emailHref ? data.contact.email : ''}
                        placeholder="you@domain.com"
                        onChange={(e) =>
                          updateData((prev) => ({
                            ...prev,
                            contact: {
                              ...prev.contact,
                              email: e.target.value || '[EMAIL]',
                              emailHref: e.target.value
                                ? `mailto:${e.target.value}`
                                : '',
                            },
                          }))
                        }
                        className="w-full rounded-xl border border-hairline bg-bg px-3 py-2 text-sm text-primary focus:border-accent focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mono-label mb-1 block">GitHub URL</label>
                      <input
                        type="url"
                        value={data.contact.githubHref}
                        placeholder="https://github.com/fazleazim48-commits"
                        onChange={(e) =>
                          updateData((prev) => ({
                            ...prev,
                            contact: {
                              ...prev.contact,
                              githubHref: e.target.value,
                              githubLabel: e.target.value
                                ? e.target.value.replace(/^https?:\/\//, '')
                                : '[ADD GITHUB LINK]',
                            },
                          }))
                        }
                        className="w-full rounded-xl border border-hairline bg-bg px-3 py-2 text-sm text-primary focus:border-accent focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mono-label mb-1 block">
                        Formspree Endpoint
                      </label>
                      <input
                        type="url"
                        value={data.site.formspreeEndpoint}
                        onChange={(e) =>
                          updateData((prev) => ({
                            ...prev,
                            site: {
                              ...prev.site,
                              formspreeEndpoint: e.target.value,
                            },
                          }))
                        }
                        className="w-full rounded-xl border border-hairline bg-bg px-3 py-2 text-sm text-primary focus:border-accent focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {tab === 'security' && (
                <div className="space-y-6">
                  <div className="rounded-xl border border-hairline bg-bg p-4 text-xs leading-relaxed text-muted">
                    <span className="font-mono uppercase tracking-[0.08em] text-accent">
                      How Persistence Works
                    </span>
                    <p className="mt-1.5">
                      Changes and uploaded WebP images save immediately in this
                      browser (<code className="text-primary">localStorage</code> +{' '}
                      <code className="text-primary">IndexedDB</code>). Use{' '}
                      <strong className="text-primary">Export Backup JSON</strong>{' '}
                      to download your updated content + images anytime.
                    </p>
                  </div>

                  <form
                    onSubmit={async (e) => {
                      e.preventDefault()
                      try {
                        await changePassword(secForm.email, secForm.password)
                        setSecForm((p) => ({ ...p, password: '' }))
                        flash('Admin credentials updated (SHA-256 hashed).')
                      } catch (err) {
                        flash(err.message)
                      }
                    }}
                    className="space-y-4 rounded-xl border border-hairline bg-bg p-4"
                  >
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="h-4 w-4 text-accent" />
                      <h3 className="mono-label text-primary">
                        Update Admin Credentials
                      </h3>
                    </div>
                    <input
                      type="email"
                      required
                      value={secForm.email}
                      onChange={(e) =>
                        setSecForm((p) => ({ ...p, email: e.target.value }))
                      }
                      placeholder="New admin email"
                      className="w-full rounded-xl border border-hairline bg-panel px-3.5 py-2 text-sm text-primary focus:border-accent focus:outline-none"
                    />
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={secForm.password}
                      onChange={(e) =>
                        setSecForm((p) => ({ ...p, password: e.target.value }))
                      }
                      placeholder="New password (min 6 characters)"
                      className="w-full rounded-xl border border-hairline bg-panel px-3.5 py-2 text-sm text-primary focus:border-accent focus:outline-none"
                    />
                    <button type="submit" className="studio-btn-primary text-xs">
                      Save New Password
                    </button>
                  </form>

                  <div className="flex flex-wrap gap-3 border-t border-hairline pt-4">
                    <button
                      type="button"
                      onClick={exportBackupJson}
                      className="studio-btn-secondary text-xs"
                    >
                      <Download className="h-3.5 w-3.5 text-accent" />
                      <span>Export Backup JSON</span>
                    </button>

                    <label className="studio-btn-secondary cursor-pointer text-xs">
                      <Upload className="h-3.5 w-3.5 text-accent" />
                      <span>Import JSON</span>
                      <input
                        type="file"
                        accept="application/json"
                        className="sr-only"
                        onChange={async (e) => {
                          const f = e.target.files?.[0]
                          if (!f) return
                          try {
                            await importBackupJson(f)
                            flash('Imported backup successfully.')
                          } catch (err) {
                            flash(err.message)
                          }
                          e.target.value = ''
                        }}
                      />
                    </label>

                    <button
                      type="button"
                      onClick={async () => {
                        await resetAllToDefault()
                        flash('Reset all content & images to defaults.')
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full border border-red-500/35 bg-red-500/10 px-4 py-2 text-xs text-red-300 hover:bg-red-500/20"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Reset Defaults</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
