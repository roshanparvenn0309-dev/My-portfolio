import {useEffect, useState} from 'react';
import {ArrowUp} from 'lucide-react';
import AdminCertificateDashboard from './components/AdminCertificateDashboard';
import ErrorBoundary from './components/ErrorBoundary';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Experience from './components/Experience';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';

function isAdminRouteActive(): boolean {
  const hash = window.location.hash.toLowerCase();
  const params = new URLSearchParams(window.location.search);
  return hash === '#admin' || params.get('admin') === '1';
}

export default function App() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [adminOpen, setAdminOpen] = useState<boolean>(() => isAdminRouteActive());

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 480);
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      if (isAdminRouteActive()) {
        setAdminOpen(true);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  function handleCloseAdmin() {
    setAdminOpen(false);
    if (window.location.hash.toLowerCase() === '#admin') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-[#172337] bg-architectural-grid text-[#F5F7FA]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#8BA7C9] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#172337]"
        >
          Skip to content
        </a>

        <Navbar />

        <main id="main-content">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Certifications />
          <Experience />
          <Achievements />
          <Contact />
        </main>

        <Footer onOpenAdmin={() => setAdminOpen(true)} />

        {showBackToTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
            aria-label="Back to top"
            className="fixed right-5 bottom-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#40536B] bg-[#263951]/95 text-[#DCE3EC] shadow-lg shadow-[#0D1522]/55 backdrop-blur-md hover:border-[#8BA7C9] hover:bg-[#8BA7C9] hover:text-[#172337] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8BA7C9]"
          >
            <ArrowUp className="h-5 w-5" aria-hidden="true" />
          </button>
        )}

        <AdminCertificateDashboard open={adminOpen} onClose={handleCloseAdmin} />
      </div>
    </ErrorBoundary>
  );
}
