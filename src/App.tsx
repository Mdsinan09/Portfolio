import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Projects } from "./components/Projects";
import { TechStack } from "./components/TechStack";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { AnimeQuote } from "./components/AnimeQuote";
import { Footer } from "./components/Footer";

import { Credentials } from "./components/Credentials";
import { Activity } from "./components/Activity";
import type { Page } from "./data/pages";
export { pages } from "./data/pages";
export const App = ({ page }: { page: Page }) => {
  return (
    <div id="top">
      {/* Sticky Navigation */}
      <Navbar />

      {/* Main Content Sections */}
      <main id="main">
        <div className="wrap">
          {page === "projects" ? (
            <Projects archive />
          ) : page === "credentials" ? (
            <Credentials archive />
          ) : page === "missing" ? (
            <section className="catalog">
              <small>404</small>
              <h1>Page not found</h1>
              <a className="pill gold" href="/">
                Return home
              </a>
            </section>
          ) : (
            <>
              <Hero />
              <Projects />
              <TechStack />
              <About />
              <Credentials />
              <Activity />
              <Contact />
              <AnimeQuote />
            </>
          )}
        </div>
      </main>

      {/* Understated Minimalist Footer */}
      <Footer />
    </div>
  );
};

export default App;
