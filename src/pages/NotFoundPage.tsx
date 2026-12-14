import { Link } from "react-router-dom"

export const NotFoundPage = () => {
  return (
    <section className="px-5 py-24 sm:px-8">
      <p className="text-[0.7rem] font-medium uppercase tracking-[0.22em] text-muted">404</p>
      <h1 className="mt-4 font-serif text-5xl tracking-[-0.04em] sm:text-7xl">Esta sala no existe.</h1>
      <Link
        to="/"
        className="mt-8 inline-flex h-11 items-center rounded-full bg-ink px-5 text-sm text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine"
      >
        Volver a la exposición
      </Link>
    </section>
  )
}
