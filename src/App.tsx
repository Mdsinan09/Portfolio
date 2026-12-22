import React from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Projects } from "./components/Projects";
import { TechStack } from "./components/TechStack";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { AnimeQuote } from "./components/AnimeQuote";
import { Footer } from "./components/Footer";

export const App: React.FC = () => {
  return (
    <div id="top">
      {/* Sticky Navigation */}
      <Navbar />

      {/* Main Content Sections */}
      <main id="main">
        <div className="wrap">
          <Hero />
          <Projects />
          <TechStack />
          <About />
          <Contact />
          <AnimeQuote />
        </div>
      </main>

      {/* Understated Minimalist Footer */}
      <Footer />
    </div>
  );
};

export default App;
