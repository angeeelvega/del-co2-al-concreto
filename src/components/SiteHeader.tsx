import { useEffect, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { group } from "../data/content"

const links = [
  { href: "/#exposicion", label: "Exposición" },
  { href: "/#salas", label: "Salas" },
  { href: "/#articulos", label: "Artículos" },
  { href: "/mezcla", label: "Mezcla" },
  { href: "/fuentes", label: "Fuentes" },
] as const

const salaHashes = new Set(["#salas", "#inyeccion", "#curado", "#agregados", "#polvos"])

const isCurrent = (href: string, pathname: string, hash: string) => {
  if (href === "/#salas") return pathname === "/" && salaHashes.has(hash)
  if (href.startsWith("/#")) {
    return pathname === "/" && (hash === href.slice(1) || (href === "/#exposicion" && hash === ""))
  }
  return pathname === href
}

export const SiteHeader = () => {
  const location = useLocation()
  const locationKey = `${location.pathname}${location.hash}`
  const [menuOpen, setMenuOpen] = useState(false)
  const [openedAt, setOpenedAt] = useState(locationKey)

  if (menuOpen && openedAt !== locationKey) {
    setMenuOpen(false)
    setOpenedAt(locationKey)
  }

  useEffect(() => {
    if (!menuOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false)
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [menuOpen])

  const handleToggleMenu = () => {
    setOpenedAt(locationKey)
    setMenuOpen((open) => !open)
  }

  return (
    <>
    <header className="sticky top-0 z-40 border-b border-line/80 bg-paper">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8">
        <Link
          to="/"
          className="font-serif text-[1.15rem] leading-none tracking-[-0.03em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine"
          aria-label="Ir al inicio"
        >
          CO₂ · concreto
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Secciones">
          {links.map((link) => {
            const current = isCurrent(link.href, location.pathname, location.hash)
            return (
              <Link
                key={link.href}
                to={link.href}
                aria-current={current ? "page" : undefined}
                className={[
                  "text-sm tracking-wide focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine",
                  current ? "text-ink" : "text-muted hover:text-ink",
                ].join(" ")}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        <button
          type="button"
          className="inline-flex h-11 items-center rounded-full border border-line px-4 text-sm lg:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine"
          aria-expanded={menuOpen}
          aria-controls="menu-movil"
          onClick={handleToggleMenu}
        >
          {menuOpen ? "Cerrar" : "Menú"}
        </button>
      </div>
    </header>

      {menuOpen ? (
        <nav
          id="menu-movil"
          className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-paper px-6 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-6 lg:hidden"
          aria-label="Menú móvil"
        >
          <div className="flex items-center justify-between">
            <p className="font-serif text-lg">CO₂ · concreto</p>
            <button
              type="button"
              className="inline-flex h-11 items-center rounded-full border border-line px-4 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine"
              onClick={handleToggleMenu}
            >
              Cerrar
            </button>
          </div>
          <ul className="mt-16 flex flex-col gap-6">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  to={link.href}
                  className="font-serif text-5xl leading-none tracking-[-0.04em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-auto space-y-1 pt-8 text-sm leading-snug text-muted">
            {group.map((person) => (
              <li key={person.name}>{person.name}</li>
            ))}
          </ul>
        </nav>
      ) : null}
    </>
  )
}
