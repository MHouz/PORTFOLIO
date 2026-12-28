import React from 'react';

const CURRENT_YEAR = new Date().getFullYear();

const SOCIAL_LINKS = [
  { icon: 'fab fa-github', url: 'https://github.com/MHouz', label: 'GitHub' },
  {
    icon: 'fab fa-linkedin-in',
    url: 'https://www.linkedin.com/in/mohamed-houz-43044033a/',
    label: 'LinkedIn',
  },
  { icon: 'fab fa-behance', url: 'https://www.behance.net/mohamedouze', label: 'Behance' },
  { icon: 'fab fa-instagram', url: 'https://www.instagram.com/mohamed_houz/', label: 'Instagram' },
  { icon: 'fab fa-whatsapp', url: 'https://wa.me/212710825506', label: 'WhatsApp' },
];

const Footer = () => {
  return (
    <footer className="py-12 pb-24 md:pb-12 border-t border-white/10 bg-dark">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center">
          <div className="text-2xl sm:text-3xl font-heading uppercase tracking-wider text-white mb-4">
            <span className="text-primary">Mohamed</span> Houz
          </div>
          <p className="text-gray-300 mb-8 font-sans uppercase tracking-wider text-xs font-semibold leading-relaxed">
            Multimedia Developer — Frontend, WordPress &amp; Graphic Design
          </p>
          <div className="flex justify-center flex-wrap gap-5 mb-9">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="w-10 h-10 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:bg-primary hover:border-primary transition-all"
              >
                <i className={social.icon}></i>
              </a>
            ))}
          </div>
          <p className="text-gray-400 text-sm">
            &copy; {CURRENT_YEAR} Mohamed Houz. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
