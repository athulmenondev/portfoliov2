import React from 'react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import AboutSection from './sections/AboutSection';
import SkillsSection from './sections/SkillsSection';

function App() {
  return (
    <div className="min-h-screen bg-monochrome-1000 text-monochrome-0 selection:bg-monochrome-400 selection:text-monochrome-1000 font-space-mono">
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <SkillsSection />
        {/* Other sections will be added here */}
      </main>
      <footer className="py-10 text-center text-monochrome-600 text-sm border-t border-monochrome-900">
        © {new Date().getFullYear()} Athul S Menon. Built with Precision.
      </footer>
    </div>
  );
}

export default App;