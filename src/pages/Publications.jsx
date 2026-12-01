import { publications, presentations } from '../content.js'
import { EntryCard, PageHeader, SectionHeading } from '../components/ui.jsx'
import { presentationCard, publicationCard } from './entries.jsx'

export default function Publications() {
  return (
    <>
      <PageHeader title="Publications" />
      <div className="space-y-16">
        {/* Each section is hidden while its list in content.js is empty. */}
        {publications.length > 0 && (
          <section>
            <SectionHeading id="papers">Papers</SectionHeading>
            <div className="space-y-8">
              {publications.map((p) => (
                <EntryCard key={p.slug} {...publicationCard(p)} />
              ))}
            </div>
          </section>
        )}

        {presentations.length > 0 && (
          <section>
            <SectionHeading id="posters-talks">Posters &amp; Talks</SectionHeading>
            <div className="space-y-8">
              {presentations.map((t) => (
                <EntryCard key={t.slug} {...presentationCard(t)} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  )
}
