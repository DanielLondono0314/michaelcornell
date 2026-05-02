import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Coaching from './pages/Coaching'
import Courses from './pages/Courses'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'
import ScrollToTop from './components/layout/ScrollToTop'

// Base path matches Vite's `base` so the same routes work on both
// localhost (`/`) and GitHub Pages (`/michaelcornell`).
const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || undefined

function App() {
  return (
    <BrowserRouter basename={basename}>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/coaching" element={<Coaching />} />
        <Route path="/advanced-opportunities" element={<Coaching />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/all-courses" element={<Courses />} />
        <Route path="/about-me" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App
