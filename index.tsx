import React from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Suspense } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import LiquidEther from './LiquidEther';

const Home = React.lazy(() => import('./Home').then(m => ({ default: m.Home })));
const CAATPage = React.lazy(() => import('./CAATPage').then(m => ({ default: m.CAATPage })));
const About = React.lazy(() => import('./About').then(m => ({ default: m.About })));
const HowItWorks = React.lazy(() => import('./HowItWorks').then(m => ({ default: m.HowItWorks })));
const ServicesPage = React.lazy(() => import('./ServicesPage').then(m => ({ default: m.ServicesPage })));
const ServiceDetail = React.lazy(() => import('./ServiceDetail').then(m => ({ default: m.ServiceDetail })));
const Portfolio = React.lazy(() => import('./Portfolio').then(m => ({ default: m.Portfolio })));
const Pricing = React.lazy(() => import('./Pricing').then(m => ({ default: m.Pricing })));
const Blog = React.lazy(() => import('./Blog').then(m => ({ default: m.Blog })));
const ContactSection = React.lazy(() => import('./Contact').then(m => ({ default: m.ContactSection })));

const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const ContactPage = () => (
  <div className="pt-32">
    <ContactSection />
  </div>
);

const App = () => {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  return (
    <HashRouter>
      <ScrollToTop />
      <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100vh', zIndex: 0 }}>
        <LiquidEther
            colors={['#fff7ed', '#fed7aa', '#f97316']}
            resolution={isMobile ? 0.3 : 0.5}
            autoIntensity={isMobile ? 1.4 : 2.2}
            cursorSize={isMobile ? 80 : 100}
        />
      </div>
      <div className="relative flex flex-col min-h-screen z-10 bg-transparent">
        <Navbar />
        <Suspense fallback={<div className="pt-32 text-center text-slate-500">Loading...</div>}>
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/how-it-works" element={<HowItWorks />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:id" element={<ServiceDetail />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/caat" element={<CAATPage />} />
            <Route path="*" element={<Home />} />
        </Routes>
        </Suspense>
        <Footer />
      </div>
    </HashRouter>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);