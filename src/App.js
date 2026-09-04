import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import LenisProvider from './components/shared/LenisProvider';
import Nav from './components/layout/Nav';
import PageTransition from './components/layout/PageTransition';
import HeroLanding from './pages/HeroLanding';
import WorkIndex from './pages/WorkIndex';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

import portfolio from './data/portfolio.json';

function Layout({ children }) {
  return (
    <>
      <Nav
        name={portfolio.nav.name}
        links={portfolio.nav.links}
        hireMe={portfolio.nav.hireMe}
      />
      <main>{children}</main>
    </>
  );
}

export default function App() {
  return (
    <Router>
      <LenisProvider>
        <PageTransition>
          <Routes>
            <Route
              path="/"
              element={
                <Layout>
                  <HeroLanding data={portfolio.hero} />
                </Layout>
              }
            />
            <Route
              path="/work"
              element={
                <Layout>
                  <WorkIndex data={portfolio.work} />
                </Layout>
              }
            />
            <Route
              path="/about"
              element={
                <Layout>
                  <AboutPage data={portfolio.about} />
                </Layout>
              }
            />
            <Route
              path="/contact"
              element={
                <Layout>
                  <ContactPage data={portfolio.contact} />
                </Layout>
              }
            />
          </Routes>
        </PageTransition>
      </LenisProvider>
    </Router>
  );
}
