import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import DownloadCVButton from './components/DownloadCVButton';

function App() {
  return (
    <div className="bg-dark text-light min-h-screen overflow-x-clip">
      <div className="intro-screen" aria-hidden="true">
        <div className="intro-logo">HOUZ</div>
      </div>

      <div className="main-content">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Experience />
          <Skills />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>

      {/* Floating glassmorphism CV button on mobile */}
      <DownloadCVButton floating />
    </div>
  );
}

export default App;
