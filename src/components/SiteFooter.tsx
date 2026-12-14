import { Link } from "react-router-dom"
import { essayAuthor, group } from "../data/content"

export const SiteFooter = () => {
  return (
    <footer className="border-t border-line bg-paper">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-14 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-serif text-4xl leading-[0.95] tracking-[-0.04em]">
            Del CO₂
            <span className="block italic">al concreto</span>
          </p>
          <ul className="mt-4 space-y-1 text-sm leading-snug text-ink">
            {group.map((person) => (
              <li key={person.name}>{person.name}</li>
            ))}
          </ul>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
            Exposición del grupo. El ensayo «Mineralización de <span className="whitespace-nowrap">CO₂</span> en el concreto» es de {essayAuthor}. Mineralizar
            para construir con menor huella. Las fotografías de arquitectura y de obra son referencias visuales de
            Unsplash y Pexels. Las figuras del ensayo están señaladas como ilustrativas.
          </p>
        </div>
        <nav className="grid grid-cols-2 gap-8 text-sm lg:col-span-4 lg:col-start-8" aria-label="Pie de página">
          <div className="flex flex-col gap-3">
            <Link className="hover:text-pine focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine" to="/#salas">
              Cuatro salas
            </Link>
            <Link className="hover:text-pine focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine" to="/#articulos">
              Artículos
            </Link>
            <Link className="hover:text-pine focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine" to="/mezcla">
              Memoria de mezcla
            </Link>
          </div>
          <div className="flex flex-col gap-3">
            <Link className="hover:text-pine focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine" to="/fuentes">
              Bibliografía
            </Link>
            <a
              className="hover:text-pine focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine"
              href="https://unsplash.com"
              target="_blank"
              rel="noreferrer"
            >
              Unsplash
            </a>
            <a
              className="hover:text-pine focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine"
              href="https://www.pexels.com"
              target="_blank"
              rel="noreferrer"
            >
              Pexels
            </a>
          </div>
        </nav>
      </div>
      <div className="border-t border-line px-5 py-4 text-xs tracking-wide text-muted sm:px-8">
        Ca(OH)₂ + CO₂ → CaCO₃ + H₂O
      </div>
    </footer>
  )
}
