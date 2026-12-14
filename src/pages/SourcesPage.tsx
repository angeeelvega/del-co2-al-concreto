import { essayAuthor, glossary, group, sources } from "../data/content"

const kicker = "text-[0.7rem] font-medium uppercase tracking-[0.22em] text-muted"

export const SourcesPage = () => {
  return (
    <article className="px-5 py-14 sm:px-8 lg:py-20">
      <header className="mx-auto max-w-[1100px]">
        <p className={kicker}>Fuentes</p>
        <h1 className="mt-4 max-w-3xl font-serif text-[clamp(2.8rem,6vw,5rem)] leading-[0.92] font-medium tracking-[-0.045em]">
          De dónde sale cada cifra
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/75">
          Bibliografía del ensayo «Mineralización de CO₂ en el concreto», de {essayAuthor}, y un glosario corto con
          los términos que usa la exposición.
        </p>
        <ul className="mt-8 max-w-xl space-y-2 text-sm leading-snug">
          {group.map((person) => (
            <li key={person.name}>
              <span className="text-ink">{person.name}</span>
              <span className="text-muted"> · {person.credit}</span>
            </li>
          ))}
        </ul>
      </header>

      <ol className="mx-auto mt-14 max-w-[1100px] divide-y divide-line border-y border-line">
        {sources.map((source, index) => (
          <li key={source.href} className="grid gap-3 py-6 sm:grid-cols-[4rem_1fr] sm:gap-6">
            <p className="font-serif text-2xl text-brass">{String(index + 1).padStart(2, "0")}</p>
            <div>
              <p className="text-sm text-muted">{source.cite}</p>
              <p className="mt-1 font-serif text-xl leading-snug tracking-[-0.02em]">{source.title}</p>
              <p className="mt-2 text-sm text-ink/70">{source.detail}</p>
              <a
                href={source.href}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex text-sm underline decoration-line underline-offset-4 hover:decoration-pine focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine"
              >
                Abrir fuente
              </a>
            </div>
          </li>
        ))}
      </ol>

      <section className="mx-auto mt-20 max-w-[1100px]">
        <h2 className="font-serif text-4xl tracking-[-0.04em]">Glosario breve</h2>
        <dl className="mt-8 grid gap-px bg-line sm:grid-cols-2">
          {glossary.map((entry) => (
            <div key={entry.term} className="bg-paper p-5">
              <dt className="font-serif text-2xl tracking-[-0.03em]">{entry.term}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-ink/75">{entry.text}</dd>
            </div>
          ))}
        </dl>
      </section>
    </article>
  )
}
