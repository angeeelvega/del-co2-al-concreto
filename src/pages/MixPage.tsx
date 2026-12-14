import type { KeyboardEvent } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { mixNotes, mixes, type MixId } from "../data/content"

const kicker = "text-[0.7rem] font-medium uppercase tracking-[0.22em] text-muted"

const chipClass = (selected: boolean) =>
  [
    "inline-flex min-h-11 cursor-pointer items-center rounded-full border px-4 text-sm",
    "motion-safe:transition motion-safe:active:scale-[0.98]",
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine",
    selected ? "border-ink bg-ink text-paper" : "border-line bg-card text-ink hover:border-ink",
  ].join(" ")

export const MixPage = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const hash = location.hash.replace("#", "")
  const matched = mixes.findIndex((item) => item.id === hash)
  const activeIndex = matched >= 0 ? matched : 0
  const mix = mixes[activeIndex]
  const previous = activeIndex > 0 ? mixes[activeIndex - 1] : null
  const next = activeIndex < mixes.length - 1 ? mixes[activeIndex + 1] : null

  const handleSelect = (id: MixId) => {
    navigate({ pathname: "/mezcla", hash: id })
    window.requestAnimationFrame(() => {
      document.getElementById("mix-titulo")?.focus({ preventScroll: true })
    })
  }

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = mixes.length - 1
    let nextIndex = index
    if (event.key === "ArrowRight") nextIndex = index === last ? 0 : index + 1
    else if (event.key === "ArrowLeft") nextIndex = index === 0 ? last : index - 1
    else if (event.key === "Home") nextIndex = 0
    else if (event.key === "End") nextIndex = last
    else return

    event.preventDefault()
    const target = mixes[nextIndex]
    handleSelect(target.id)
    window.requestAnimationFrame(() => {
      document.getElementById(`tab-${target.id}`)?.focus({ preventScroll: true })
    })
  }

  return (
    <article>
      <header className="relative min-h-[46vh]">
        <img
          src="/photos/fresh.jpg"
          alt="Concreto fresco extendido sobre el refuerzo mientras se allana"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-pine-deep/80 via-pine-deep/20 to-transparent" />
        <div className="relative flex min-h-[46vh] flex-col justify-end px-5 py-12 sm:px-10">
          <p className="text-[0.7rem] uppercase tracking-[0.22em] text-paper/70">
            ACI PRC-211.1-22 · NSR-10 · base seca
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-[clamp(2.8rem,7vw,5.4rem)] leading-[0.92] font-medium tracking-[-0.045em] text-paper">
            Cuatro concretos
          </h1>
          <p className="mt-4 max-w-lg text-paper/85">
            La memoria resuelve K1, K2, K3 y K4 por metro cúbico. Las cifras son las del documento. Si un producto
            no está escrito, el paso lo dice y no se completa.
          </p>
        </div>
      </header>

      <div id={mix.id} className="scroll-mt-16">
        <div className="sticky top-16 z-30 border-b border-line bg-paper px-5 py-4 sm:px-8">
          <div className="mx-auto max-w-[1100px]">
            <div className="flex items-baseline justify-between gap-4">
              <p className={kicker}>Memoria</p>
              <p className="text-sm text-ink" aria-live="polite">
                Concreto {activeIndex + 1} de {mixes.length}
              </p>
            </div>
            <div
              className="mt-3 h-1 overflow-hidden rounded-full bg-line"
              role="progressbar"
              aria-valuemin={1}
              aria-valuemax={mixes.length}
              aria-valuenow={activeIndex + 1}
              aria-label="Avance de los concretos"
            >
              <div
                className="h-full bg-pine motion-safe:transition-[width] motion-safe:duration-300"
                style={{ width: `${((activeIndex + 1) / mixes.length) * 100}%` }}
              />
            </div>
            <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Concretos K1 a K4">
              {mixes.map((item, index) => {
                const selected = index === activeIndex
                return (
                  <button
                    key={item.id}
                    id={`tab-${item.id}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls="mix-panel"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => handleSelect(item.id)}
                    onKeyDown={(event) => handleTabKeyDown(event, index)}
                    className={chipClass(selected)}
                  >
                    {item.code}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        <div id="mix-panel" role="tabpanel" aria-labelledby={`tab-${mix.id}`} className="px-5 py-12 sm:px-8 lg:py-16">
          <div className="mx-auto max-w-[1100px] rounded-[28px] bg-card px-6 py-8 shadow-[0_24px_70px_rgba(22,21,19,0.06)] sm:px-10 sm:py-10">
            <p className={kicker}>
              {mix.code} · {mix.element}
            </p>
            <p
              id="mix-titulo"
              tabIndex={-1}
              className="mt-4 font-serif text-[clamp(4rem,10vw,7rem)] leading-none tracking-[-0.055em] outline-none"
            >
              {mix.cement}
            </p>
            <p className="mt-2 text-muted">{mix.cementLine}</p>
            <p className="mt-4 max-w-2xl leading-relaxed text-ink/80">{mix.lede}</p>
            <ul className="mt-8 grid grid-cols-2 gap-4 border-t border-line pt-6 sm:grid-cols-4">
              {mix.facts.slice(0, 4).map((fact) => (
                <li key={fact.label} className="min-w-0">
                  <p className="text-xs uppercase tracking-[0.16em] text-muted">{fact.label}</p>
                  <p className="mt-1 font-serif text-2xl tracking-[-0.03em]">{fact.value}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="px-5 pb-8 sm:px-8">
          <ul className="mx-auto grid max-w-[1100px] grid-cols-2 gap-px bg-line sm:grid-cols-4">
            {mix.facts.slice(4).map((fact) => (
              <li key={fact.label} className="min-w-0 bg-paper px-4 py-4">
                <p className="text-xs uppercase tracking-[0.16em] text-muted">{fact.label}</p>
                <p className="mt-1 font-serif text-2xl">{fact.value}</p>
              </li>
            ))}
          </ul>
        </div>

        <section className="px-5 py-8 sm:px-8">
          <div className="mx-auto max-w-[1100px]">
            <h2 className="font-serif text-3xl tracking-[-0.03em]">Tabla por metro cúbico</h2>
            <ul className="mt-6 divide-y divide-line border-y border-line" aria-label={`Dosificación de ${mix.code}, en base seca, por metro cúbico`}>
              {mix.dosage.map((row) => (
                <li key={row.material} className="grid gap-1 py-4 sm:grid-cols-[12rem_8rem_1fr] sm:items-baseline sm:gap-4">
                  <p className="font-serif text-xl">{row.material}</p>
                  <p className="tabular-nums">{row.amount}</p>
                  <p className="text-sm leading-relaxed text-muted">{row.note}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="px-5 py-8 sm:px-8">
          <div className="mx-auto max-w-[1100px]">
            <h2 className="font-serif text-3xl tracking-[-0.03em]">El metro cúbico, en volúmenes</h2>
            <div className="mt-6 flex h-14 overflow-hidden rounded-full" aria-hidden="true">
              {mix.volumes.map((part) => (
                <div key={part.name} className={part.tone} style={{ flexGrow: part.share, flexBasis: 0 }} />
              ))}
            </div>
            <ul className="mt-5 grid gap-3 sm:grid-cols-5">
              {mix.volumes.map((part) => (
                <li key={part.name} className="min-w-0">
                  <p className="text-sm">{part.name}</p>
                  <p className="text-sm text-muted">{part.amount}</p>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-muted">{mix.volumeNote}</p>
          </div>
        </section>

        <section className="px-5 py-10 sm:px-8">
          <div className="mx-auto max-w-[1100px]">
            <h2 className="font-serif text-[clamp(2rem,4vw,3.2rem)] tracking-[-0.04em]">Ocho pasos</h2>
            <ol className="mt-8 divide-y divide-line border-y border-line">
              {mix.steps.map((step) => (
                <li key={step.n} className="grid gap-4 py-8 lg:grid-cols-12">
                  <p className="font-serif text-3xl text-brass lg:col-span-1">{step.n}</p>
                  <div className="min-w-0 lg:col-span-6">
                    <h3 className="font-serif text-2xl tracking-[-0.03em] sm:text-3xl">{step.title}</h3>
                    <p className="mt-3 leading-relaxed text-ink/80">{step.body}</p>
                  </div>
                  <div className="min-w-0 lg:col-span-5">
                    <p className="font-serif text-2xl leading-snug tracking-[-0.03em] break-words">{step.formula}</p>
                    <p className="mt-3 text-sm leading-relaxed break-words text-muted">{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <nav className="px-5 pb-8 sm:px-8" aria-label="Concreto anterior y siguiente">
          <div className="mx-auto grid max-w-[1100px] gap-3 border-t border-line pt-6 sm:grid-cols-2">
            {previous ? (
              <button
                type="button"
                onClick={() => handleSelect(previous.id)}
                className="flex min-h-16 cursor-pointer flex-col items-start justify-center rounded-2xl border border-line bg-card px-5 py-4 text-left motion-safe:active:scale-[0.99] hover:border-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
              >
                <span className={kicker}>Anterior</span>
                <span className="mt-1 font-serif text-2xl tracking-[-0.03em]">
                  {previous.code} · {previous.element}
                </span>
              </button>
            ) : (
              <div className="hidden sm:block" />
            )}
            {next ? (
              <button
                type="button"
                onClick={() => handleSelect(next.id)}
                className="flex min-h-16 cursor-pointer flex-col items-start justify-center rounded-2xl bg-ink px-5 py-4 text-left text-paper motion-safe:active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine sm:items-end sm:text-right"
              >
                <span className="text-[0.7rem] font-medium uppercase tracking-[0.22em] text-paper/70">Siguiente</span>
                <span className="mt-1 font-serif text-2xl tracking-[-0.03em]">
                  {next.code} · {next.element}
                </span>
              </button>
            ) : null}
          </div>
        </nav>
      </div>

      <section className="border-t border-line px-5 py-12 sm:px-8">
        <div className="mx-auto max-w-[1100px]">
          <h2 className="font-serif text-3xl tracking-[-0.03em]">Las cuatro, juntas</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
            Arena del cierre de volúmenes, no la de la tabla resumen redondeada. La grava es 1 008 kg/m³ en las
            cuatro.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {mixes.map((item) => {
              const selected = item.id === mix.id
              const governing = item.facts.find((fact) => fact.label === "f'cr")
              const ratio = item.facts.find((fact) => fact.label === "a/c")
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    aria-pressed={selected}
                    className={[
                      "flex h-full min-h-11 w-full cursor-pointer flex-col rounded-2xl border px-5 py-5 text-left",
                      "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine",
                      selected ? "border-ink bg-card" : "border-line bg-paper hover:border-ink",
                    ].join(" ")}
                  >
                    <p className={kicker}>
                      {item.code} · {item.element}
                    </p>
                    <p className="mt-3 font-serif text-4xl tracking-[-0.04em]">{item.cement}</p>
                    <p className="mt-1 text-sm text-muted">kg de cemento por m³ · a/c {ratio?.value}</p>
                    <p className="mt-1 text-sm text-muted">f'cr {governing?.value}</p>
                    <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                      {item.dosage.map((row) => (
                        <li key={row.material} className="min-w-0">
                          <span className="block text-muted">{row.material}</span>
                          <span className="tabular-nums">{row.amount}</span>
                        </li>
                      ))}
                    </ul>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className="grid gap-px bg-line lg:grid-cols-2">
        <div className="bg-paper px-5 py-12 sm:px-10">
          <h2 className="font-serif text-3xl tracking-[-0.03em]">Normas de {mix.code}</h2>
          <ul className="mt-6 space-y-3 text-sm leading-relaxed">
            {mix.norms.map((norm) => (
              <li key={norm} className="border-b border-line pb-3">
                {norm}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-foam px-5 py-12 sm:px-10">
          <h2 className="font-serif text-3xl tracking-[-0.03em]">Cómo se leyó la memoria</h2>
          <ul className="mt-6 space-y-4 text-sm leading-relaxed text-ink/80">
            {mixNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  )
}
