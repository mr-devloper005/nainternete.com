import type { CSSProperties } from 'react'
import type { TaskKey } from '@/lib/site-config'

export type TaskTheme = {
  kicker: string
  note: string
  dark: boolean
  fontDisplay: string
  fontBody: string
  bg: string
  surface: string
  raised: string
  text: string
  muted: string
  line: string
  accent: string
  accentSoft: string
  onAccent: string
  glow: string
  radius: string
}

const REFERENCE_FONT = "'Inter', system-ui, -apple-system, 'Helvetica Neue', Arial, sans-serif"

const base = {
  dark: false,
  fontDisplay: REFERENCE_FONT,
  fontBody: REFERENCE_FONT,
  bg: '#f2f0eb',
  surface: '#ffffff',
  raised: '#eeeeee',
  text: '#080808',
  muted: '#686866',
  line: '#d8d2cd',
  accent: '#00bc00',
  accentSoft: '#e4dfdf',
  onAccent: '#f2f0eb',
  glow: 'rgba(0,188,0,0.10)',
  radius: '0.6vw',
} satisfies Omit<TaskTheme, 'kicker' | 'note'>

export const taskThemes: Record<TaskKey, TaskTheme> = {
  article: { ...base, kicker: 'Archive', note: 'Reading branch kept intact.' },
  listing: { ...base, kicker: 'Archive', note: 'Listing branch kept intact.' },
  classified: { ...base, kicker: 'Archive', note: 'Classified branch kept intact.' },
  image: { ...base, kicker: 'Archive', note: 'Image branch kept intact.' },
  sbm: { ...base, kicker: 'Collections', note: 'Curated resources, useful links, and saved references.' },
  pdf: { ...base, kicker: 'Archive', note: 'Document branch kept intact.' },
  profile: { ...base, kicker: 'Identity', note: 'Direct identity record.' },
}

export function getTaskTheme(task: TaskKey): TaskTheme {
  return taskThemes[task] || taskThemes.sbm
}

export function taskThemeStyle(task: TaskKey): CSSProperties {
  const t = getTaskTheme(task)
  return {
    '--tk-bg': t.bg,
    '--tk-surface': t.surface,
    '--tk-raised': t.raised,
    '--tk-text': t.text,
    '--tk-muted': t.muted,
    '--tk-line': t.line,
    '--tk-accent': t.accent,
    '--tk-accent-soft': t.accentSoft,
    '--tk-on-accent': t.onAccent,
    '--tk-glow': t.glow,
    '--tk-radius': t.radius,
    '--slot4-accent': t.accent,
    '--slot4-accent-fill': '#080808',
    '--editable-font-display': t.fontDisplay,
    '--editable-font-body': t.fontBody,
    fontFamily: t.fontBody,
  } as CSSProperties
}
