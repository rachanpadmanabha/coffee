/*
 * COORG COFFEE - "From Mist to Cup"
 *
 * ASSET INVENTORY:
 * ─────────────────────────────────────────────────
 * IMAGES (PNG):
 *   coffe1.png        → Roasted beans texture         → Gallery, Stats bg
 *   coffee2.png       → Coffee cherries (dark bg)      → Gallery
 *   coffee3.png       → Misty mountain sunrise         → Hero (main)
 *   coffee4.png       → Aerial estate house            → Story, Sustainability
 *   coffee5.png       → Roasting machine               → Gallery
 *   coffee6.png       → Sun-drying beds                → Journey (Stage 5)
 *   coffee7.png       → Beans in water                 → Journey (Stage 4)
 *   coffee8.png       → Hands picking cherries         → Journey (Stage 3), Gallery
 *   coffee178o.png    → Cherries on branch             → Journey (Stage 2), Story
 *   erg.png           → Grinder/roaster machine        → Journey (Stage 6)
 *   ergf.png          → Parchment beans pile           → Gallery
 *   fawef.png         → Brass scoop with beans         → Gallery
 *   fwefwrf.png       → Steaming espresso cup          → Journey (Stage 7)
 *   hwlrkhgl.png      → Green unprocessed cherries     → Journey (Stage 1)
 *   ljhbwlrgfb.png    → Red cherries close-up          → Gallery
 *   ljknr.png         → Ground coffee + steam          → Gallery
 *   offwe84.png       → Hands sorting cherries         → Gallery
 *   stehes.png        → Basket of harvested cherries   → Gallery
 *   uhluhwrg.png      → Shade plantation sunlight      → Terroir, Story
 *   weth.png          → Hands holding basket           → Story, Gallery
 *   3h2rbfkhjb.png    → Barista latte art              → Brew section
 *
 * GIFS:
 *   giphy.gif                                      → unused (ambient)
 *   original-74dc23e7da871c6e78433408b10edd2a.gif  → unused (ambient)
 *
 * LOTTIE:
 *   Recreating Shingo Suzuki's Coffee Loader.lottie → Loader
 *   Coffee Beans.lottie                             → (available)
 *   Coffee love.lottie                              → Footer
 *   Morning Coffee.lottie                           → (available)
 *   coffee_break.lottie                             → Stats section
 * ─────────────────────────────────────────────────
 */

import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Story from './components/Story';
import Journey from './components/Journey';
import Terroir from './components/Terroir';
import Gallery from './components/Gallery';
import Process from './components/Process';
import Stats from './components/Stats';
import Sustainability from './components/Sustainability';
import Brew from './components/Brew';
import Footer from './components/Footer';
import OrderPage from './pages/OrderPage';

gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ ease: 'power3.out', duration: 0.9 });

const hasVisitedBefore = typeof window !== 'undefined' && localStorage.getItem('coorg-visited') === 'true';

function HomePage() {
  const [loaded, setLoaded] = useState(hasVisitedBefore);
  const [showLoader, setShowLoader] = useState(!hasVisitedBefore);

  const handleLoaderComplete = () => {
    setShowLoader(false);
    setLoaded(true);
  };

  return (
    <>
      {showLoader && <Loader onComplete={handleLoaderComplete} />}

      {loaded && (
        <>
          <Navbar />
          <main>
            <Hero />
            <Story />
            <Journey />
            <Terroir />
            <Gallery />
            <Process />
            <Stats />
            <Sustainability />
            <Brew />
          </main>
          <Footer />
          <div className="grain-overlay" aria-hidden="true" />
        </>
      )}
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/order" element={<OrderPage />} />
    </Routes>
  );
}
