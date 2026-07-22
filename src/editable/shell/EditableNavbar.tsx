'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LogIn, Menu, PlusCircle, Search, UserPlus, X } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { globalContent } from '@/editable/content/global.content'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'

const publicLinks = [
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

function NavLink({ href, label, onClick }: { href: string; label: string; onClick?: () => void }) {
  const pathname = usePathname()
  const active = pathname === href
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`relative text-[0.72rem] font-medium uppercase tracking-[0.24em] transition duration-300 ${
        active ? 'text-[var(--slot4-page-text)]' : 'text-[var(--slot4-muted-text)] hover:text-[var(--slot4-page-text)]'
      }`}
    >
      {label}
      <span className={`absolute -bottom-2 left-0 h-px bg-current transition-all duration-300 ${active ? 'w-full' : 'w-0 group-hover:w-full'}`} />
    </Link>
  )
}

export function EditableNavbar() {
  const [open, setOpen] = useState(false)
  const { session, logout } = useEditableLocalAuthSession()

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--editable-border)] bg-[var(--editable-nav-bg)]/92 text-[var(--editable-nav-text)] backdrop-blur-xl">
      <nav className="mx-auto flex min-h-[76px] w-full max-w-[var(--editable-container)] items-center gap-5 px-5 sm:px-8 lg:px-[5vw]">
        <Link href="/" className="group flex shrink-0 items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-[var(--editable-border)] bg-[var(--slot4-surface-bg)] transition duration-300 group-hover:-translate-y-0.5">
            <img src="/favicon.png?v=20260413" alt={SITE_CONFIG.name} className="h-9 w-9 object-contain" />
          </span>
          <span className="min-w-0">
            <span className="block max-w-[210px] truncate text-lg font-medium leading-none">{SITE_CONFIG.name}</span>
            <span className="mt-1 hidden max-w-[220px] truncate text-[0.65rem] uppercase tracking-[0.28em] text-[var(--slot4-muted-text)] sm:block">
              {globalContent.footer.tagline}
            </span>
          </span>
        </Link>

        <div className="group ml-8 hidden items-center gap-8 lg:flex">
          {publicLinks.map((item) => <NavLink key={item.href} href={item.href} label={item.label} />)}
        </div>

        <div className="ml-auto flex items-center gap-2">
          <Link
            href="/search"
            aria-label="Search resources"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--editable-border)] transition duration-300 hover:-translate-y-0.5 hover:border-[var(--slot4-page-text)]"
          >
            <Search className="h-4 w-4" />
          </Link>
          {session ? (
            <>
              <Link href="/create" className="hidden items-center gap-2 rounded-full bg-[var(--editable-cta-bg)] px-5 py-2.5 text-sm font-semibold text-[var(--editable-cta-text)] transition duration-300 hover:-translate-y-0.5 sm:inline-flex">
                <PlusCircle className="h-4 w-4" /> Create
              </Link>
              <button type="button" onClick={logout} className="hidden px-4 py-2 text-sm font-semibold text-[var(--slot4-muted-text)] transition hover:text-[var(--slot4-page-text)] sm:inline-flex">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="hidden items-center gap-2 px-4 py-2 text-sm font-semibold text-[var(--slot4-muted-text)] transition hover:text-[var(--slot4-page-text)] sm:inline-flex">
                <LogIn className="h-4 w-4" /> Login
              </Link>
              <Link href="/signup" className="hidden items-center gap-2 rounded-full bg-[var(--editable-cta-bg)] px-5 py-2.5 text-sm font-semibold text-[var(--editable-cta-text)] transition duration-300 hover:-translate-y-0.5 sm:inline-flex">
                <UserPlus className="h-4 w-4" /> Sign up
              </Link>
            </>
          )}
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--editable-border)] lg:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open ? (
        <div className="border-t border-[var(--editable-border)] bg-[var(--editable-nav-bg)] px-5 py-5 lg:hidden">
          <div className="grid gap-4">
            {[{ label: 'Home', href: '/' }, ...publicLinks, { label: 'Search', href: '/search' }, ...(session ? [{ label: 'Create', href: '/create' }] : [{ label: 'Login', href: '/login' }, { label: 'Sign up', href: '/signup' }])].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-[var(--editable-input-radius)] border border-[var(--editable-border)] bg-[var(--slot4-surface-bg)] px-4 py-3 text-sm font-semibold"
              >
                {item.label}
              </Link>
            ))}
            {session ? <button type="button" onClick={logout} className="rounded-[var(--editable-input-radius)] border border-[var(--editable-border)] bg-[var(--slot4-surface-bg)] px-4 py-3 text-left text-sm font-semibold">Logout</button> : null}
          </div>
        </div>
      ) : null}
    </header>
  )
}
