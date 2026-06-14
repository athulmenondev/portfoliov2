import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';

import Loader from './components/Loader';
import Cursor from './components/Cursor';
import ScrollProgress from './components/ScrollProgress';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Activity from './components/Activity';
import Work from './components/Work';
import Services from './components/Services';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

const MIN_LOAD_TIME = 2200;

function App() {
  const [data, setData] = useState(null);
  const [dataLoaded, setDataLoaded] = useState(false);
  const [minTimeElapsed, setMinTimeElapsed] = useState(false);
  const [fetchError, setFetchError] = useState(false);

  useEffect(() => {
    fetch('/data.json')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch data');
        return res.json();
      })
      .then((json) => {
        setData(json);
        setDataLoaded(true);
      })
      .catch(() => {
        setFetchError(true);
        setDataLoaded(true);
      });
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setMinTimeElapsed(true), MIN_LOAD_TIME);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!data) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
    });

    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, [data]);

  const showLoader = !dataLoaded || !minTimeElapsed;

  return (
    <>
      <ScrollProgress />
      <Cursor />
      <AnimatePresence mode="wait">
        {showLoader && <Loader />}
      </AnimatePresence>
      {data && !showLoader && (
        <>
          <Nav data={data.nav} />
          <Hero data={data.hero} />
          <Marquee data={data.marquee} />
          <Activity data={data.activity} />
          <Work data={data.work} />
          <Services data={data.services} />
          <About data={data.about} />
          <Contact data={data.contact} />
          <Footer data={data.footer} />
        </>
      )}
      {fetchError && !showLoader && !data && (
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          height: '100vh', color: 'var(--ink)', fontFamily: 'var(--mono)',
          textAlign: 'center', padding: '2rem'
        }}>
          <div>
            <p style={{ fontSize: '1.2rem', marginBottom: '1rem', color: 'var(--red)' }}>
              Failed to load content
            </p>
            <p style={{ fontSize: '0.85rem', color: 'var(--ink-muted)' }}>
              Try refreshing the page.
            </p>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
