import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import QuickContact from './components/QuickContact';
import ScrollToTop from './components/ScrollToTop';
import SeoHead from './components/SeoHead';
// Every page is in the main bundle on purpose. Loaded on demand, a page whose
// file failed to arrive (weak signal, or a tab open across a deploy) went blank.
import HomePage from './pages/HomePage';
import RoomsPage from './pages/RoomsPage';
import ExplorePage from './pages/ExplorePage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';

const BASENAME = import.meta.env.BASE_URL.replace(/\/$/, '');

export default function App() {
  return (
    <BrowserRouter basename={BASENAME}>
      <ScrollToTop />
      <SeoHead />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/rooms" element={<RoomsPage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <Footer />
      <QuickContact />
    </BrowserRouter>
  );
}
