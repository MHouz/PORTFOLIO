import React from 'react';

const Footer = () => {
  return (
    <footer className="py-12 border-t border-white/5 bg-dark">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center">
          <div className="text-3xl font-black font-heading uppercase tracking-widest text-white mb-6">
            <span className="text-primary">Mohamed</span> Houz
          </div>
          <p className="text-gray-400 mb-8 font-sans uppercase tracking-widest text-xs font-bold">
            Multidisciplinary Developer
          </p>
          <div className="flex justify-center space-x-6 mb-10">
            <a href="https://github.com/MHouz" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary transition-colors">
              <i className="fab fa-github"></i>
            </a>
            <a href="https://www.linkedin.com/in/mohamed-houz-43044033a/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary transition-colors">
              <i className="fab fa-linkedin-in"></i>
            </a>
            <a href="https://www.instagram.com/mohamed_houz/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary transition-colors">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="https://wa.me/212710825506" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary transition-colors">
              <i className="fab fa-whatsapp"></i>
            </a>
          </div>
          <p className="text-gray-600 text-sm">
            &copy; {new Date().getFullYear()} Mohamed Houz. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
