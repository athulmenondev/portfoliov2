import { useEffect, useState } from 'react';
import Lenis from 'lenis';

import Nav from './components/Nav';
import Hero from './components/Hero';
import Work from './components/Work';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { SpringCursor } from './hooks/useCustomCursor';

function App() {
  const [data, setData] = useState(null);
  const [fetchError, setFetchError] = useState(false);

  useEffect(() => {
    fetch('/data.json')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch data');
        return res.json();
      })
      .then((json) => setData(json))
      .catch(() => setFetchError(true));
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

  if (fetchError && !data) {
    return (
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        height: '100vh', color: 'var(--text-muted)',
        fontFamily: 'var(--font-mono)', textAlign: 'center', padding: '2rem'
      }}>
        <div>
          <p style={{ fontSize: '1rem', marginBottom: '0.5rem', color: 'var(--accent)' }}>
            Failed to load content
          </p>
          <p style={{ fontSize: '0.8125rem' }}>
            Try refreshing the page.
          </p>
        </div>
      </div>
    );
  }

  if (!data) return null;

  return (
    <SpringCursor>
      <Nav data={data.nav} />
      <Hero data={data.hero} />
      <hr className="section-divider" />
      <Work data={data.work} />
      <hr className="section-divider" />
      <About data={data.about} />
      <hr className="section-divider" />
      <Contact data={data.contact} />
      <Footer data={data.footer} />
    </SpringCursor>
  );
}

export default App;
