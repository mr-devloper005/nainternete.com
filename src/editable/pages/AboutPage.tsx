import { SITE_CONFIG } from '@/lib/site-config'
import { pagesContent } from '@/editable/content/pages.content'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'

export default function AboutPage() {
  return (
    <EditableSiteShell>
      <main className="bg-[var(--slot4-page-bg)] text-[var(--slot4-page-text)]">
        <section className="mx-auto max-w-[var(--editable-container)] px-5 py-[var(--editable-section-y-lg)] sm:px-8 lg:px-[5vw]">
          <p className="text-[0.7rem] uppercase tracking-[0.28em] text-[var(--slot4-muted-text)]">{pagesContent.about.badge}</p>
          <h1 className="mt-6 max-w-6xl text-[clamp(3.2rem,8vw,8rem)] font-normal leading-[0.94]">About {SITE_CONFIG.name}</h1>
          <p className="mt-8 max-w-3xl text-xl leading-9 text-[var(--slot4-muted-text)]">{pagesContent.about.description}</p>
        </section>
        <section className="border-y border-[var(--editable-border)] bg-white">
          <div className="mx-auto grid max-w-[var(--editable-container)] gap-8 px-5 py-[var(--editable-section-y)] sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-[5vw]">
            <div className="text-[clamp(2.4rem,5vw,5rem)] font-normal leading-[0.98]">{pagesContent.about.title}</div>
            <div className="space-y-5 text-base leading-8 text-[var(--slot4-muted-text)]">
              {pagesContent.about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
        </section>
        <section className="mx-auto grid max-w-[var(--editable-container)] gap-5 px-5 py-[var(--editable-section-y)] sm:px-8 lg:grid-cols-3 lg:px-[5vw]">
          {pagesContent.about.values.map((value, index) => (
            <article key={value.title} className="grid min-h-[260px] rounded-[var(--editable-card-radius)] border border-[var(--editable-border)] bg-white p-6">
              <span className="text-[0.68rem] uppercase tracking-[0.24em] text-[var(--slot4-muted-text)]">Principle {String(index + 1).padStart(2, '0')}</span>
              <div className="self-end">
                <h2 className="text-3xl font-normal leading-tight">{value.title}</h2>
                <p className="mt-4 text-sm leading-7 text-[var(--slot4-muted-text)]">{value.description}</p>
              </div>
            </article>
          ))}
        </section>
      </main>
    </EditableSiteShell>
  )
}
