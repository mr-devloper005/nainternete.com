'use client'

import { Bookmark, Mail, MessagesSquare } from 'lucide-react'
import { pagesContent } from '@/editable/content/pages.content'
import { EditableContactLeadForm } from '@/editable/components/EditableContactLeadForm'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'

const lanes = [
  { icon: Bookmark, title: 'Resource submissions', body: 'Send links, tools, guides, and references that belong in a collection.' },
  { icon: MessagesSquare, title: 'Corrections', body: 'Share context when a URL, category, or resource summary needs attention.' },
  { icon: Mail, title: 'Partnerships', body: 'Coordinate collection ideas, curation projects, and resource collaborations.' },
]

export default function ContactPage() {
  return (
    <EditableSiteShell>
      <main className="bg-[var(--slot4-page-bg)] text-[var(--slot4-page-text)]">
        <section className="mx-auto grid max-w-[var(--editable-container)] gap-10 px-5 py-[var(--editable-section-y)] sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:px-[5vw]">
          <div>
            <p className="text-[0.7rem] uppercase tracking-[0.28em] text-[var(--slot4-muted-text)]">{pagesContent.contact.eyebrow}</p>
            <h1 className="mt-5 text-[clamp(3rem,7vw,7rem)] font-normal leading-[0.94]">{pagesContent.contact.title}</h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-[var(--slot4-muted-text)]">{pagesContent.contact.description}</p>
            <div className="mt-10 grid gap-4">
              {lanes.map((lane) => (
                <div key={lane.title} className="rounded-[var(--editable-card-radius)] border border-[var(--editable-border)] bg-white p-5">
                  <lane.icon className="h-5 w-5 text-[var(--slot4-accent)]" />
                  <h2 className="mt-4 text-2xl font-normal">{lane.title}</h2>
                  <p className="mt-2 text-sm leading-7 text-[var(--slot4-muted-text)]">{lane.body}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[var(--editable-card-radius)] border border-[var(--editable-border)] bg-white p-6 sm:p-8">
            <h2 className="text-3xl font-normal">{pagesContent.contact.formTitle}</h2>
            <EditableContactLeadForm />
          </div>
        </section>
      </main>
    </EditableSiteShell>
  )
}
