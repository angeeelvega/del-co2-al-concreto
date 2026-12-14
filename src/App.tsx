import { useEffect } from "react"
import { Route, Routes, useLocation } from "react-router-dom"
import { SiteFooter } from "./components/SiteFooter"
import { SiteHeader } from "./components/SiteHeader"
import { ArticlePage } from "./pages/ArticlePage"
import { HomePage } from "./pages/HomePage"
import { MixPage } from "./pages/MixPage"
import { NotFoundPage } from "./pages/NotFoundPage"
import { SourcesPage } from "./pages/SourcesPage"

const ScrollManager = () => {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const node = document.getElementById(location.hash.slice(1))
      if (node) {
        node.scrollIntoView()
        return
      }
    }
    window.scrollTo(0, 0)
  }, [location.pathname, location.hash])

  return null
}

const App = () => {
  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:bg-ink focus:px-4 focus:py-3 focus:text-paper"
      >
        Saltar al contenido
      </a>
      <ScrollManager />
      <SiteHeader />
      <main id="contenido">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/articulos/:slug" element={<ArticlePage />} />
          <Route path="/mezcla" element={<MixPage />} />
          <Route path="/fuentes" element={<SourcesPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <SiteFooter />
    </>
  )
}

export default App
