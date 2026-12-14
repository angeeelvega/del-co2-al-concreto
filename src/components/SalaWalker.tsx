import type { KeyboardEvent } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { salas } from "../data/content"

const kicker = "text-[0.7rem] font-medium uppercase tracking-[0.22em] text-muted"

const shortLabel: Record<(typeof salas)[number]["id"], string> = {
  inyeccion: "Mezclado",
  curado: "Curado",
  agregados: "Agregados",
  polvos: "Polvos",
}

export const SalaWalker = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const hash = location.hash.replace("#", "")
  const matched = salas.findIndex((sala) => sala.id === hash)
  const activeIndex = matched >= 0 ? matched : 0
  const sala = salas[activeIndex]
  const previous = activeIndex > 0 ? salas[activeIndex - 1] : null
  const next = activeIndex < salas.length - 1 ? salas[activeIndex + 1] : null

  const handleSelect = (id: (typeof salas)[number]["id"]) => {
    navigate({ pathname: "/", hash: id })
    window.requestAnimationFrame(() => {
      document.getElementById("sala-titulo")?.focus({ preventScroll: true })
    })
  }

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = salas.length - 1
    let nextIndex = index
    if (event.key === "ArrowRight") nextIndex = index === last ? 0 : index + 1
    else if (event.key === "ArrowLeft") nextIndex = index === 0 ? last : index - 1
    else if (event.key === "Home") nextIndex = 0
    else if (event.key === "End") nextIndex = last
    else return

    event.preventDefault()
    const target = salas[nextIndex]
    handleSelect(target.id)
    window.requestAnimationFrame(() => {
      document.getElementById(`tab-${target.id}`)?.focus({ preventScroll: true })
    })
  }

  return (
    <div id={sala.id} className="mt-10 scroll-mt-20">
      <div className="sticky top-16 z-30 -mx-5 border-b border-line bg-paper px-5 py-4 sm:-mx-8 sm:px-8">
        <div className="flex items-baseline justify-between gap-4">
          <p className={kicker}>Recorrido</p>
          <p className="text-sm text-ink" aria-live="polite">
            Sala {activeIndex + 1} de {salas.length}
          </p>
        </div>
        <div
          className="mt-3 h-1 overflow-hidden rounded-full bg-line"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={salas.length}
          aria-valuenow={activeIndex + 1}
          aria-label="Avance del recorrido"
        >
          <div
            className="h-full bg-pine motion-safe:transition-[width] motion-safe:duration-300"
            style={{ width: `${((activeIndex + 1) / salas.length) * 100}%` }}
          />
        </div>
        <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Salas de la exposición">
          {salas.map((item, index) => {
            const selected = index === activeIndex
            return (
              <button
                key={item.id}
                id={`tab-${item.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="sala-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => handleSelect(item.id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={[
                  "inline-flex min-h-11 cursor-pointer items-center rounded-full border px-4 text-sm motion-safe:transition motion-safe:active:scale-[0.98]",
                  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine",
                  selected ? "border-ink bg-ink text-paper" : "border-line bg-card text-ink hover:border-ink",
                ].join(" ")}
              >
                {item.index} {shortLabel[item.id]}
              </button>
            )
          })}
        </div>
      </div>

      <div>
      <article
        id="sala-panel"
        role="tabpanel"
        aria-labelledby={`tab-${sala.id}`}
        className="grid items-start gap-8 pt-8 lg:grid-cols-12 lg:gap-12 lg:pt-12"
      >
        <figure className="lg:col-span-7">
          <img
            src={sala.image}
            alt={sala.alt}
            className="aspect-[4/5] w-full object-cover sm:aspect-[5/4]"
          />
          <figcaption className="mt-3 max-w-md text-sm leading-relaxed text-muted">{sala.caption}</figcaption>
        </figure>
        <div className="lg:col-span-5">
          <p className={kicker}>
            {sala.index} · {sala.stage}
          </p>
          <h3
            id="sala-titulo"
            tabIndex={-1}
            className="mt-3 font-serif text-[clamp(2rem,3.5vw,3.3rem)] leading-[1] font-medium tracking-[-0.04em] outline-none"
          >
            {sala.title}
          </h3>
          <p className="mt-3 text-sm text-ink/75">{sala.product}</p>
          <div className="mt-6 space-y-4 text-[1.02rem] leading-[1.75] text-ink/85">
            {sala.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </article>
      </div>

      <nav className="mt-10 grid gap-3 border-t border-line pt-6 sm:grid-cols-2" aria-label="Sala anterior y siguiente">
        {previous ? (
          <button
            type="button"
            onClick={() => handleSelect(previous.id)}
            className="flex min-h-16 cursor-pointer flex-col items-start justify-center rounded-2xl border border-line bg-card px-5 py-4 text-left motion-safe:active:scale-[0.99] hover:border-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
          >
            <span className={kicker}>Anterior</span>
            <span className="mt-1 font-serif text-2xl tracking-[-0.03em]">{previous.title}</span>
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
            <span className="mt-1 font-serif text-2xl tracking-[-0.03em]">{next.title}</span>
          </button>
        ) : (
          <a
            href="#articulos"
            className="flex min-h-16 cursor-pointer flex-col items-start justify-center rounded-2xl bg-ink px-5 py-4 text-paper no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine sm:items-end sm:text-right"
          >
            <span className="text-[0.7rem] font-medium uppercase tracking-[0.22em] text-paper/70">Al salir</span>
            <span className="mt-1 font-serif text-2xl tracking-[-0.03em]">Seguir a los artículos</span>
          </a>
        )}
      </nav>
    </div>
  )
}
