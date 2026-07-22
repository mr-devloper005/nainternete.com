import Link from 'next/link'
import { ArrowRight, Bookmark, Check, ExternalLink, Search, Sparkles } from 'lucide-react'
import type { SitePost } from '@/lib/site-connector'
import type { HomeTimeSection } from '@/lib/task-data'
import type { TaskKey } from '@/lib/site-config'
import { SITE_CONFIG } from '@/lib/site-config'
import { pagesContent } from '@/editable/content/pages.content'
import { getEditableCategory, getEditableExcerpt, postHref } from '@/editable/cards/PostCards'
import { EditableReveal } from '@/editable/shell/EditableReveal'
import { isUiHiddenTask } from '@/editable/content/global.content'

type HomeSectionProps = {
  primaryTask: TaskKey
  primaryRoute: string
  posts: SitePost[]
  timeSections: HomeTimeSection[]
}

const container = 'mx-auto w-full max-w-[var(--editable-container)] px-5 sm:px-8 lg:px-[5vw]'
const publicTasks = () => SITE_CONFIG.tasks.filter((task) => task.enabled && !isUiHiddenTask(task.key))

function getContent(post?: SitePost | null) {
  return post?.content && typeof post.content === 'object' ? post.content as Record<string, unknown> : {}
}

function getField(post: SitePost, keys: string[]) {
  const content = getContent(post)
  for (const key of keys) {
    const value = content[key]
    if (typeof value === 'string' && value.trim()) return value.trim()
  }
  return ''
}

function cleanDomain(value: string) {
  return value.replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/.*$/, '')
}

function domainOf(post: SitePost) {
  return cleanDomain(getField(post, ['website', 'url', 'link']) || '')
}

function dedupePosts(posts: SitePost[]) {
  const seen = new Set<string>()
  const out: SitePost[] = []
  for (const post of posts) {
    const key = post.slug || post.id || post.title
    if (!key || seen.has(key)) continue
    seen.add(key)
    out.push(post)
  }
  return out
}

function collectionHrefs(posts: SitePost[]) {
  const categories = Array.from(new Set(posts.map((post) => getEditableCategory(post)).filter(Boolean))).slice(0, 8)
  return categories.length ? categories : ['Design', 'Development', 'Research', 'Tools', 'Writing', 'Product']
}

function ResourceCard({ post, href, index, strong = false }: { post: SitePost; href: string; index: number; strong?: boolean }) {
  const domain = domainOf(post)
  return (
    <Link
      href={href}
      className={`group grid min-h-[260px] min-w-0 overflow-hidden rounded-[var(--editable-card-radius)] border border-[var(--editable-border)] bg-white p-5 transition duration-500 hover:-translate-y-1 hover:shadow-[0_26px_70px_rgba(8,8,8,0.12)] ${strong ? 'md:col-span-2 md:min-h-[360px]' : ''}`}
    >
      <div className="flex items-start justify-between gap-4">
        <span className="text-[0.68rem] uppercase tracking-[0.24em] text-[var(--slot4-muted-text)]">Saved {String(index + 1).padStart(2, '0')}</span>
        <ExternalLink className="h-4 w-4 text-[var(--slot4-page-text)]/35 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--slot4-page-text)]" />
      </div>
      <div className="min-w-0 self-end overflow-hidden">
        <p className="truncate text-sm text-[var(--slot4-muted-text)]">{domain || getEditableCategory(post)}</p>
        <h3 className={`mt-3 line-clamp-3 max-w-full break-words font-normal leading-[1.02] ${strong ? 'text-[clamp(2.15rem,3.8vw,3.8rem)]' : 'text-2xl sm:text-3xl'}`}>{post.title}</h3>
        <p className="mt-4 line-clamp-3 max-w-2xl text-sm leading-7 text-[var(--slot4-muted-text)]">{getEditableExcerpt(post, strong ? 190 : 130)}</p>
      </div>
    </Link>
  )
}

export function EditableHomeHero({ primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = dedupePosts([...posts, ...timeSections.flatMap((section) => section.posts)])
  const featured = pool[0]
  const categories = collectionHrefs(pool).slice(0, 5)

  return (
    <section className="overflow-hidden border-b border-[var(--editable-border)]">
      <div className={`${container} py-[var(--editable-section-y-lg)]`}>
        <EditableReveal>
          <div className="grid gap-10 lg:grid-cols-[1fr_0.72fr] lg:items-end">
            <div>
              <p className="text-[0.72rem] font-medium uppercase tracking-[0.28em] text-[var(--slot4-muted-text)]">{pagesContent.home.hero.badge}</p>
              <h1 className="mt-6 max-w-6xl text-[clamp(3.4rem,8.6vw,9rem)] font-normal leading-[0.92]">
                {pagesContent.home.hero.title.join(' ')}
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-[var(--slot4-muted-text)]">{pagesContent.home.hero.description}</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href={primaryRoute} className="inline-flex items-center gap-2 rounded-full bg-[var(--slot4-page-text)] px-7 py-3 text-sm font-semibold text-[var(--slot4-page-bg)] transition hover:-translate-y-0.5">
                  Browse collections <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/search" className="inline-flex items-center gap-2 rounded-full border border-[var(--editable-border)] px-7 py-3 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-[var(--slot4-page-text)]">
                  Search resources <Search className="h-4 w-4" />
                </Link>
              </div>
            </div>
            <div className="rounded-[var(--editable-card-radius)] border border-[var(--editable-border)] bg-white p-5">
              <div className="flex items-center justify-between gap-4">
                <span className="text-[0.68rem] uppercase tracking-[0.24em] text-[var(--slot4-muted-text)]">Featured brief</span>
                <Sparkles className="h-4 w-4 text-[var(--slot4-accent)]" />
              </div>
              <h2 className="mt-14 text-[clamp(2.1rem,4vw,4rem)] font-normal leading-[0.98]">{featured?.title || 'A library built around useful links.'}</h2>
              <p className="mt-5 text-sm leading-7 text-[var(--slot4-muted-text)]">{featured ? getEditableExcerpt(featured, 180) : 'Resource collections, saved references, and practical links stay close to the surface.'}</p>
              {featured ? <Link href={postHref('sbm', featured, primaryRoute)} className="mt-7 inline-flex items-center gap-2 text-sm font-semibold">Open featured <ArrowRight className="h-4 w-4" /></Link> : null}
            </div>
          </div>
        </EditableReveal>

        <EditableReveal index={1}>
          <div className="mt-14 flex flex-wrap gap-3 border-t border-[var(--editable-border)] pt-6">
            {categories.map((category) => (
              <Link key={category} href={`${primaryRoute}?category=${encodeURIComponent(category.toLowerCase())}`} className="rounded-full border border-[var(--editable-border)] px-4 py-2 text-sm font-medium text-[var(--slot4-muted-text)] transition hover:border-[var(--slot4-page-text)] hover:text-[var(--slot4-page-text)]">
                {category}
              </Link>
            ))}
          </div>
        </EditableReveal>
      </div>
    </section>
  )
}

export function EditableStoryRail({ primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = dedupePosts([...posts, ...timeSections.flatMap((section) => section.posts)]).slice(0, 12)
  if (!pool.length) return null
  return (
    <section className="bg-[var(--slot4-dark-bg)] text-white">
      <div className={`${container} py-[var(--editable-section-y)]`}>
        <EditableReveal>
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="text-[0.7rem] uppercase tracking-[0.28em] text-white/45">Collections marquee</p>
              <h2 className="mt-4 text-[clamp(2.3rem,5vw,5.2rem)] font-normal leading-[0.98]">Recently saved references.</h2>
            </div>
            <Link href={primaryRoute} className="hidden items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white/70 transition hover:text-white sm:inline-flex">
              View shelf <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </EditableReveal>
        <div className="mt-10 flex gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {pool.map((post, index) => (
            <EditableReveal key={post.id || post.slug} index={index} className="w-[280px] shrink-0 sm:w-[360px]">
              <Link href={postHref('sbm', post, primaryRoute)} className="group grid min-h-[330px] rounded-[var(--editable-card-radius)] border border-white/12 bg-white/8 p-5 transition hover:-translate-y-1 hover:bg-white/12">
                <span className="text-[0.68rem] uppercase tracking-[0.24em] text-white/40">Resource {String(index + 1).padStart(2, '0')}</span>
                <div className="self-end">
                  <p className="text-sm text-white/45">{domainOf(post) || getEditableCategory(post)}</p>
                  <h3 className="mt-3 line-clamp-3 text-3xl font-normal leading-[1.02]">{post.title}</h3>
                </div>
              </Link>
            </EditableReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function EditableMagazineSplit({ primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = dedupePosts([...posts, ...timeSections.flatMap((section) => section.posts)])
  const featured = pool.slice(0, 5)
  const stats = [
    [String(pool.length || posts.length), 'resources indexed'],
    [String(collectionHrefs(pool).length), 'collection lanes'],
    [String(publicTasks().length), 'public format'],
  ]
  const features = [
    'Every card starts with the saved link, collection, and why it matters.',
    'Search and shelves are tuned for resource discovery, not a generic feed.',
    'Identity records still work by direct URL without public promotion.',
  ]

  return (
    <section className="border-b border-[var(--editable-border)] bg-[var(--slot4-page-bg)]">
      <div className={`${container} py-[var(--editable-section-y)]`}>
        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr]">
          <EditableReveal>
            <div>
              <p className="text-[0.7rem] uppercase tracking-[0.28em] text-[var(--slot4-muted-text)]">Why it works</p>
              <h2 className="mt-4 text-[clamp(2.4rem,5vw,5.2rem)] font-normal leading-[0.98]">A calmer way to find the useful thing again.</h2>
              <div className="mt-8 grid gap-3">
                {features.map((feature) => (
                  <div key={feature} className="flex gap-3 rounded-[var(--editable-card-radius)] border border-[var(--editable-border)] bg-white p-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--slot4-accent)] text-black"><Check className="h-4 w-4" /></span>
                    <p className="text-sm leading-7 text-[var(--slot4-muted-text)]">{feature}</p>
                  </div>
                ))}
              </div>
            </div>
          </EditableReveal>
          <div className="grid gap-5 md:grid-cols-2">
            {featured.map((post, index) => (
              <EditableReveal key={post.id || post.slug} index={index}>
                <ResourceCard post={post} href={postHref('sbm', post, primaryRoute)} index={index} strong={index === 0} />
              </EditableReveal>
            ))}
          </div>
        </div>
        <EditableReveal index={6}>
          <div className="mt-10 grid gap-4 border-t border-[var(--editable-border)] pt-6 sm:grid-cols-3">
            {stats.map(([value, label]) => (
              <div key={label}>
                <p className="text-[clamp(2.3rem,5vw,5rem)] font-normal leading-none">{value}</p>
                <p className="mt-2 text-sm uppercase tracking-[0.18em] text-[var(--slot4-muted-text)]">{label}</p>
              </div>
            ))}
          </div>
        </EditableReveal>
      </div>
    </section>
  )
}

export function EditableTimeCollections({ primaryRoute, posts, timeSections }: HomeSectionProps) {
  const sections =
    timeSections.length > 0
      ? timeSections
      : ([
          { key: 'spotlight', posts: posts.slice(0, 8), href: primaryRoute },
          { key: 'browse', posts: posts.slice(8, 16), href: primaryRoute },
          { key: 'index', posts: posts.slice(16, 24), href: primaryRoute },
        ] as Pick<HomeTimeSection, 'key' | 'posts' | 'href'>[])
  const visible = sections.filter((section) => section.posts.length)
  if (!visible.length) return null

  return (
    <>
      <section className="bg-white">
        <div className={`${container} py-[var(--editable-section-y)]`}>
          <EditableReveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="text-[0.7rem] uppercase tracking-[0.28em] text-[var(--slot4-muted-text)]">Collection grid</p>
                <h2 className="mt-4 text-[clamp(2.4rem,5vw,5.2rem)] font-normal leading-[0.98]">Browse by practical shelf.</h2>
              </div>
              <Link href={primaryRoute} className="inline-flex items-center gap-2 rounded-full border border-[var(--editable-border)] px-5 py-3 text-sm font-semibold">
                All collections <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </EditableReveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {collectionHrefs(posts).slice(0, 8).map((category, index) => (
              <EditableReveal key={category} index={index}>
                <Link href={`${primaryRoute}?category=${encodeURIComponent(category.toLowerCase())}`} className="group grid min-h-[210px] rounded-[var(--editable-card-radius)] border border-[var(--editable-border)] bg-[var(--slot4-page-bg)] p-5 transition hover:-translate-y-1">
                  <span className="text-[0.68rem] uppercase tracking-[0.24em] text-[var(--slot4-muted-text)]">Collection {String(index + 1).padStart(2, '0')}</span>
                  <h3 className="self-end text-3xl font-normal leading-none">{category}</h3>
                </Link>
              </EditableReveal>
            ))}
          </div>
        </div>
      </section>
      {visible.map((section, sectionIndex) => (
        <section key={section.key} className={sectionIndex % 2 === 0 ? 'bg-[var(--slot4-warm)]' : 'bg-[var(--slot4-page-bg)]'}>
          <div className={`${container} py-[var(--editable-section-y)]`}>
            <EditableReveal>
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-[0.7rem] uppercase tracking-[0.28em] text-[var(--slot4-muted-text)]">Dynamic shelf</p>
                  <h2 className="mt-4 text-[clamp(2.2rem,4.6vw,4.8rem)] font-normal leading-[0.98]">{section.key === 'spotlight' ? 'Freshly added resources.' : section.key === 'browse' ? 'Useful links gaining attention.' : 'Evergreen references.'}</h2>
                </div>
                <Link href={section.href || primaryRoute} className="hidden items-center gap-2 text-sm font-semibold sm:inline-flex">See shelf <ArrowRight className="h-4 w-4" /></Link>
              </div>
            </EditableReveal>
            <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {section.posts.slice(0, 8).map((post, index) => (
                <EditableReveal key={post.id || post.slug} index={index}>
                  <ResourceCard post={post} href={postHref('sbm', post, primaryRoute)} index={index} />
                </EditableReveal>
              ))}
            </div>
          </div>
        </section>
      ))}
      <section className="bg-[var(--slot4-dark-bg)] text-white">
        <div className={`${container} py-[var(--editable-section-y)]`}>
          <EditableReveal>
            <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-center">
              <h2 className="text-[clamp(2.6rem,6vw,6rem)] font-normal leading-[0.95]">Built for readers who collect, compare, and return.</h2>
              <p className="text-lg leading-8 text-white/60">Every public surface points back to resources: saved links, organized shelves, searchable references, and clean detail pages with direct visit actions.</p>
            </div>
          </EditableReveal>
        </div>
      </section>
      <FaqBand />
    </>
  )
}

function FaqBand() {
  const items = [
    ['What gets saved here?', 'Useful resources, reference links, tools, guides, and collections that reward a second visit.'],
    ['Can I search by topic?', 'Yes. Search reads titles, summaries, tags, categories, and available resource descriptions.'],
    ['Who can submit?', 'Signed-in contributors can suggest resources through the create workspace.'],
  ]
  return (
    <section className="bg-white">
      <div className={`${container} py-[var(--editable-section-y)]`}>
        <EditableReveal>
          <h2 className="max-w-4xl text-[clamp(2.4rem,5vw,5rem)] font-normal leading-[0.98]">A few notes before you dive in.</h2>
        </EditableReveal>
        <div className="mt-8 grid gap-3">
          {items.map(([question, answer], index) => (
            <EditableReveal key={question} index={index}>
              <details className="group rounded-[var(--editable-card-radius)] border border-[var(--editable-border)] bg-[var(--slot4-page-bg)] p-5">
                <summary className="cursor-pointer list-none text-xl font-normal">{question}</summary>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--slot4-muted-text)]">{answer}</p>
              </details>
            </EditableReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function EditableHomeCta() {
  return (
    <section className="bg-[var(--slot4-accent)]">
      <div className={`${container} py-[var(--editable-section-y)] text-[var(--slot4-page-text)]`}>
        <EditableReveal>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[0.7rem] uppercase tracking-[0.28em] opacity-60">Suggest a find</p>
              <h2 className="mt-4 max-w-5xl text-[clamp(2.8rem,7vw,7rem)] font-normal leading-[0.92]">Found a resource worth saving?</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/create" className="inline-flex items-center gap-2 rounded-full bg-[var(--slot4-page-text)] px-7 py-3 text-sm font-semibold text-[var(--slot4-page-bg)] transition hover:-translate-y-0.5">
                Add resource <Bookmark className="h-4 w-4" />
              </Link>
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-full border border-black/20 px-7 py-3 text-sm font-semibold transition hover:-translate-y-0.5">
                Contact <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </EditableReveal>
      </div>
    </section>
  )
}
