import Link from 'next/link'
import { ArrowRight, Bookmark, Clock3, ExternalLink } from 'lucide-react'
import type { SitePost } from '@/lib/site-connector'
import type { TaskKey } from '@/lib/site-config'
import { editableDesignContract as dc } from '@/editable/layouts/design-contract'

export function getEditablePostImage(post?: SitePost | null) {
  const media = Array.isArray(post?.media) ? post?.media : []
  const mediaUrl = media.find((item) => typeof item?.url === 'string' && item.url)?.url
  const content = post?.content && typeof post.content === 'object' ? post.content as Record<string, unknown> : {}
  const images = Array.isArray(content.images) ? imagesFrom(content.images) : []
  const contentImage = images.find((url) => Boolean(url))
  const logo = typeof content.logo === 'string' ? content.logo : ''
  return mediaUrl || contentImage || logo || '/placeholder.svg?height=900&width=1400'
}

function imagesFrom(value: unknown[]) {
  return value.filter((url): url is string => typeof url === 'string' && Boolean(url))
}

export function toPlainText(value: unknown): string {
  if (typeof value !== 'string') return ''
  return value
    .replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#0?39;|&apos;/gi, "'")
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function getEditableExcerpt(post?: SitePost | null, limit = 150) {
  const content = post?.content && typeof post.content === 'object' ? post.content as Record<string, unknown> : {}
  const raw =
    (typeof content.description === 'string' && content.description) ||
    (typeof content.summary === 'string' && content.summary) ||
    (typeof post?.summary === 'string' && post.summary) ||
    (typeof content.body === 'string' && content.body) ||
    (typeof content.excerpt === 'string' && content.excerpt) ||
    ''
  const clean = toPlainText(raw)
  return clean.length > limit ? `${clean.slice(0, limit).trim()}...` : clean
}

export function getEditableCategory(post?: SitePost | null) {
  const content = post?.content && typeof post.content === 'object' ? post.content as Record<string, unknown> : {}
  return (typeof content.category === 'string' && content.category) || post?.tags?.[0] || 'Resource'
}

export function postHref(task: TaskKey, post: SitePost, route = `/${task}`) {
  return `${route}/${post.slug}`
}

function domainOf(post: SitePost) {
  const content = post.content && typeof post.content === 'object' ? post.content as Record<string, unknown> : {}
  const raw = ['website', 'url', 'link'].map((key) => content[key]).find((value): value is string => typeof value === 'string' && Boolean(value.trim()))
  return raw ? raw.replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/.*$/, '') : 'saved link'
}

export function EditorialFeatureCard({ post, href, label = 'Featured resource' }: { post: SitePost; href: string; label?: string }) {
  return (
    <Link href={href} className={`group block min-w-0 ${dc.surface.dark} ${dc.motion.lift}`}>
      <div className="grid min-h-[560px] content-between p-6 sm:p-8 lg:p-10">
        <div className="flex items-center justify-between gap-4 text-[0.7rem] uppercase tracking-[0.26em] text-white/50">
          <span>{label}</span>
          <ExternalLink className="h-4 w-4 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
        <div>
          <p className="text-sm text-white/55">{domainOf(post)}</p>
          <h3 className="mt-5 text-[clamp(2.5rem,5vw,5rem)] font-normal leading-[0.95] text-white">{post.title}</h3>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/65">{getEditableExcerpt(post, 190)}</p>
          <span className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black">
            Open brief <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  )
}

export function RailPostCard({ post, href, index }: { post: SitePost; href: string; index: number }) {
  return (
    <Link href={href} className={`group ${dc.layout.minRailCard} block ${dc.surface.card} p-5 ${dc.motion.lift}`}>
      <div className="flex items-center justify-between gap-3">
        <span className="text-[0.7rem] uppercase tracking-[0.24em] text-[var(--slot4-muted-text)]">No. {String(index + 1).padStart(2, '0')}</span>
        <Bookmark className="h-4 w-4 text-[var(--slot4-accent)]" />
      </div>
      <h3 className="mt-8 line-clamp-3 text-2xl font-normal leading-[1.05]">{post.title}</h3>
      <p className="mt-4 line-clamp-3 text-sm leading-7 text-[var(--slot4-muted-text)]">{getEditableExcerpt(post, 135)}</p>
      <p className="mt-8 truncate text-xs font-medium uppercase tracking-[0.18em] text-[var(--slot4-page-text)]/55">{domainOf(post)}</p>
    </Link>
  )
}

export function CompactIndexCard({ post, href, index }: { post: SitePost; href: string; index: number }) {
  return (
    <Link href={href} className={`group block min-w-0 ${dc.surface.soft} p-5 ${dc.motion.lift}`}>
      <div className="flex items-start gap-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--slot4-dark-bg)] text-xs font-semibold text-white">{index + 1}</span>
        <div className="min-w-0">
          <p className="flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.22em] text-[var(--slot4-muted-text)]"><Clock3 className="h-3.5 w-3.5" /> {getEditableCategory(post)}</p>
          <h3 className="mt-2 line-clamp-2 text-xl font-normal leading-tight">{post.title}</h3>
          <p className="mt-2 line-clamp-2 text-sm leading-6 text-[var(--slot4-muted-text)]">{getEditableExcerpt(post, 105)}</p>
        </div>
      </div>
    </Link>
  )
}

export function ArticleListCard({ post, href, index }: { post: SitePost; href: string; index: number }) {
  return (
    <Link href={href} className={`group grid min-w-0 gap-5 ${dc.surface.card} p-5 ${dc.motion.lift} sm:grid-cols-[90px_minmax(0,1fr)]`}>
      <div className="flex aspect-square items-center justify-center rounded-[var(--editable-card-radius)] bg-[var(--slot4-dark-bg)] text-lg font-medium text-white">
        {String(index + 1).padStart(2, '0')}
      </div>
      <div className="min-w-0">
        <p className="text-[0.7rem] uppercase tracking-[0.22em] text-[var(--slot4-muted-text)]">{getEditableCategory(post)}</p>
        <h2 className="mt-3 line-clamp-3 text-2xl font-normal leading-tight">{post.title}</h2>
        <p className="mt-4 line-clamp-3 text-sm leading-7 text-[var(--slot4-muted-text)]">{getEditableExcerpt(post, 180)}</p>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold">Open resource <ArrowRight className="h-4 w-4" /></span>
      </div>
    </Link>
  )
}
