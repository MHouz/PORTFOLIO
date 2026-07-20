import React, { useState } from 'react';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed w-full py-6 px-8 z-50 backdrop-blur-md bg-dark/95 border-b border-white/5">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="text-2xl font-black font-heading uppercase tracking-widest text-white">
          <span className="text-primary">Mohamed</span> Houz
        </div>
        <div className="hidden md:flex space-x-8">
          <a href="#home" className="nav-link font-bold text-xs uppercase tracking-widest text-gray-400 hover:text-primary transition-colors">Home</a>
          <a href="#about" className="nav-link font-bold text-xs uppercase tracking-widest text-gray-400 hover:text-primary transition-colors">About</a>
          <a href="#skills" className="nav-link font-bold text-xs uppercase tracking-widest text-gray-400 hover:text-primary transition-colors">Skills</a>
          <a href="#projects" className="nav-link font-bold text-xs uppercase tracking-widest text-gray-400 hover:text-primary transition-colors">Projects</a>
          <a href="#contact" className="nav-link font-bold text-xs uppercase tracking-widest text-gray-400 hover:text-primary transition-colors">Contact</a>
        </div>
        <button 
          className="md:hidden text-xl text-primary hover:text-white transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <i className="fas fa-bars"></i>
        </button>
      </div>
      
      {/* Mobile Menu */}
      <div className={`${isMobileMenuOpen ? 'flex' : 'hidden'} md:hidden flex-col space-y-4 mt-6 bg-dark p-6 rounded-lg border border-white/10 shadow-2xl`}>
        <a href="#home" className="nav-link block text-white hover:text-primary font-bold text-sm uppercase tracking-widest" onClick={() => setIsMobileMenuOpen(false)}>Home</a>
        <a href="#about" className="nav-link block text-white hover:text-primary font-bold text-sm uppercase tracking-widest" onClick={() => setIsMobileMenuOpen(false)}>About</a>
        <a href="#skills" className="nav-link block text-white hover:text-primary font-bold text-sm uppercase tracking-widest" onClick={() => setIsMobileMenuOpen(false)}>Skills</a>
        <a href="#projects" className="nav-link block text-white hover:text-primary font-bold text-sm uppercase tracking-widest" onClick={() => setIsMobileMenuOpen(false)}>Projects</a>
        <a href="#contact" className="nav-link block text-white hover:text-primary font-bold text-sm uppercase tracking-widest" onClick={() => setIsMobileMenuOpen(false)}>Contact</a>
      </div>
    </nav>
  );
};

export default Navbar;
