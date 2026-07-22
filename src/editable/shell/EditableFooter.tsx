'use client'

import Link from 'next/link'
import { ArrowUpRight, Bookmark, Mail, Search, Sparkles } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { globalContent } from '@/editable/content/global.content'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'

const collectionLinks = [
  { label: 'Business', href: '/sbm?category=business' },
  { label: 'Health', href: '/sbm?category=health' },
  { label: 'Lifestyle', href: '/sbm?category=lifestyle' },
  { label: 'Technology', href: '/sbm?category=technology' },
  { label: 'Travel', href: '/sbm?category=travel' },
  { label: 'Entertainment', href: '/sbm?category=entertainment' },
  { label: 'Education', href: '/sbm?category=education' },

]

const utilityLinks = [
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'Search', href: '/search' },
]

export function EditableFooter() {
  const year = new Date().getFullYear()
  const { session, logout } = useEditableLocalAuthSession()

  return (
    <footer className="relative overflow-hidden bg-[var(--editable-footer-bg)] text-[var(--editable-footer-text)]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/15" />
      <div className="pointer-events-none absolute -right-24 top-20 h-72 w-72 rounded-full bg-[var(--slot4-accent)]/10 blur-3xl" />

      <div className="mx-auto max-w-[var(--editable-container)] px-5 py-[var(--editable-section-y)] sm:px-8 lg:px-[5vw]">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_0.78fr_0.72fr]">
          <div className="min-w-0">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-white/15 bg-white">
                <img src="/favicon.png?v=20260413" alt={SITE_CONFIG.name} className="h-10 w-10 object-contain" />
              </span>
              <span>
                <span className="block text-xl font-medium">{SITE_CONFIG.name}</span>
                <span className="mt-1 block text-[0.65rem] uppercase tracking-[0.28em] text-white/40">{globalContent.footer.tagline}</span>
              </span>
            </Link>

            <h2 className="mt-9 max-w-4xl text-[clamp(2.8rem,6.6vw,7rem)] font-normal leading-[0.92] text-white">
              Save the links worth finding twice.
            </h2>
            <p className="mt-7 max-w-xl text-base leading-8 text-white/60">{globalContent.footer.description}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/sbm" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition duration-300 hover:-translate-y-0.5">
                Browse collections <Bookmark className="h-4 w-4" />
              </Link>
              <Link href="/search" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white/75 transition duration-300 hover:-translate-y-0.5 hover:text-white">
                Search library <Search className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="rounded-[var(--editable-card-radius)] border border-white/10 bg-white/[0.04] p-5">
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-[0.7rem] font-medium uppercase tracking-[0.28em] text-white/45">Collections</h3>
              <Sparkles className="h-4 w-4 text-[var(--slot4-accent)]" />
            </div>
            <div className="mt-6 grid gap-3">
              {collectionLinks.map((item, index) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex items-center justify-between gap-4 rounded-[var(--editable-input-radius)] border border-white/10 bg-black/10 px-4 py-3 text-sm font-medium text-white/70 transition duration-300 hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
                >
                  <span className="inline-flex items-center gap-3">
                    <span className="text-[0.65rem] uppercase tracking-[0.2em] text-white/30">{String(index + 1).padStart(2, '0')}</span>
                    {item.label}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              ))}
            </div>
          </div>

          <div className="grid content-between gap-8 rounded-[var(--editable-card-radius)] border border-white/10 bg-white/[0.04] p-5">
            <div>
              <h3 className="text-[0.7rem] font-medium uppercase tracking-[0.28em] text-white/45">Site</h3>
              <div className="mt-6 grid gap-3">
                {[...utilityLinks, ...(session ? [{ label: 'Create', href: '/create' }] : [{ label: 'Login', href: '/login' }, { label: 'Sign up', href: '/signup' }])].map((item) => (
                  <Link key={item.href} href={item.href} className="inline-flex items-center justify-between gap-4 text-sm font-medium text-white/70 transition hover:text-white">
                    {item.label}
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-40" />
                  </Link>
                ))}
                {session ? <button type="button" onClick={logout} className="text-left text-sm font-medium text-white/70 transition hover:text-white">Logout</button> : null}
              </div>
            </div>

            <Link href="/contact" className="group rounded-[var(--editable-input-radius)] border border-white/10 bg-black/10 p-4 transition duration-300 hover:border-white/20 hover:bg-white/[0.06]">
              <Mail className="h-5 w-5 text-white/50 transition group-hover:text-white" />
              <p className="mt-4 text-lg font-normal leading-tight text-white">Suggest a resource or collection.</p>
              <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-white/55 group-hover:text-white">
                Contact us <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[var(--editable-container)] flex-col gap-3 px-5 py-5 text-xs uppercase tracking-[0.2em] text-white/40 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-[5vw]">
          <p>© {year} {SITE_CONFIG.name}. {globalContent.footer.bottomNote}</p>
          <p>Collections · Curators</p>
        </div>
      </div>
    </footer>
  )
}
