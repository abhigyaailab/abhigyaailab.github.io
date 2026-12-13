import { findRoute, notFoundRoute, normalisePath } from './data/routes'
import { useLocation, useScrollOnNavigate } from './lib/router'
import { usePageMeta } from './lib/usePageMeta'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import AISolutionsPage from './pages/AISolutionsPage'
import ConsultingPage from './pages/ConsultingPage'
import TrainingPage from './pages/TrainingPage'
import CaseStudiesPage from './pages/CaseStudiesPage'
import CaseStudyDetailPage from './pages/CaseStudyDetailPage'
import BlogPage from './pages/BlogPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import NotFoundPage from './pages/NotFoundPage'

const pages = {
  '/': HomePage,
  '/ai-solutions/': AISolutionsPage,
  '/consulting/': ConsultingPage,
  '/training/': TrainingPage,
  '/case-studies/': CaseStudiesPage,
  '/blog/': BlogPage,
  '/about/': AboutPage,
  '/contact/': ContactPage,
}

function resolve(pathname) {
  const path = normalisePath(pathname)
  const route = findRoute(path)
  if (!route) return { route: notFoundRoute, element: <NotFoundPage /> }
  const caseMatch = path.match(/^\/case-studies\/([^/]+)\/$/)
  if (caseMatch) return { route, element: <CaseStudyDetailPage slug={caseMatch[1]} /> }
  const Page = pages[path]
  return { route, element: <Page /> }
}

export default function App() {
  const { pathname, hash } = useLocation()
  const { route, element } = resolve(pathname)

  usePageMeta(route)
  useScrollOnNavigate(pathname, hash)

  return (
    <div className="min-h-screen bg-surface">
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        {element}
      </main>
      <Footer />
    </div>
  )
}
