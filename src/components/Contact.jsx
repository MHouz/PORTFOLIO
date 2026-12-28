import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import SpotlightCard from './ui/spotlight-card';

gsap.registerPlugin(ScrollTrigger);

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

const Contact = () => {
  const container = useRef(null);

  useGSAP(
    () => {
      const sections = gsap.utils.toArray('.contact-reveal');

      sections.forEach((section) => {
        gsap.fromTo(
          section,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        );
      });
    },
    { scope: container }
  );

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 bg-dark relative border-t border-white/5"
      ref={container}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-12 sm:mb-16 contact-reveal gap-4">
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-heading text-white uppercase tracking-[0.015em]">
            Get In Touch
          </h2>
          <div className="text-primary font-bold text-xs sm:text-sm tracking-widest uppercase flex items-center">
            <span className="w-10 h-px bg-primary mr-3 block"></span>
            Contact
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-start">
          <SpotlightCard className="contact-reveal rounded-[2rem] p-6 sm:p-9 hover:border-primary/40">
            <h3 className="text-xl sm:text-2xl font-heading mb-5 text-white uppercase tracking-[0.015em]">
              Let&apos;s Connect
            </h3>
            <p className="text-gray-300 mb-9 text-base sm:text-lg leading-[1.75] font-sans">
              I&apos;m currently available for freelance work and open to remote opportunities.
              Whether you have a project to discuss or just want to say hello, I&apos;d love to hear
              from you.
            </p>

            <div className="space-y-7">
              <div className="flex items-start group">
                <div className="w-12 h-12 rounded-full bg-white/[0.05] border border-primary/35 flex items-center justify-center mr-5 group-hover:bg-primary group-hover:border-primary transition-colors text-primary group-hover:text-white flex-shrink-0">
                  <Mail size={20} />
                </div>
                <div className="min-w-0">
                  <h4 className="font-bold text-[11px] uppercase tracking-widest text-gray-400 mb-1">
                    Email
                  </h4>
                  <a
                    href="mailto:mohamedouze43@gmail.com"
                    className="text-white hover:text-primary transition-colors font-medium text-base sm:text-lg break-all"
                  >
                    mohamedouze43@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start group">
                <div className="w-12 h-12 rounded-full bg-white/[0.05] border border-primary/35 flex items-center justify-center mr-5 group-hover:bg-primary group-hover:border-primary transition-colors text-primary group-hover:text-white flex-shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-[11px] uppercase tracking-widest text-gray-400 mb-1">
                    Location &amp; Availability
                  </h4>
                  <p className="text-white font-medium text-base sm:text-lg leading-snug">
                    Marrakech, Morocco (GMT+1)
                  </p>
                  <p className="text-primary text-xs font-bold uppercase tracking-wider mt-1.5 leading-snug">
                    Open to Remote Roles · Available Immediately
                  </p>
                </div>
              </div>

              <div className="flex items-start group">
                <div className="w-12 h-12 rounded-full bg-white/[0.05] border border-primary/35 flex items-center justify-center mr-5 group-hover:bg-primary group-hover:border-primary transition-colors text-primary group-hover:text-white flex-shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-[11px] uppercase tracking-widest text-gray-400 mb-1">
                    Phone
                  </h4>
                  <a
                    href="tel:+212710825506"
                    className="text-white hover:text-primary transition-colors font-medium text-base sm:text-lg"
                  >
                    +212 710 825 506
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-white/10">
              <h4 className="text-xs font-bold mb-5 tracking-widest uppercase text-gray-400">
                Follow Me
              </h4>
              <div className="flex flex-wrap gap-3">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-11 h-11 rounded-full bg-white/[0.05] border border-white/10 flex items-center justify-center text-white hover:bg-primary hover:border-primary transition-all transform hover:-translate-y-1"
                  >
                    <i className={social.icon}></i>
                  </a>
                ))}
              </div>
            </div>
          </SpotlightCard>

          <div className="contact-reveal">
            <form
              id="contact-form"
              className="bg-secondary p-6 sm:p-10 rounded-[2rem] border border-white/15 focus-within:border-primary/40 shadow-2xl transition-colors"
            >
              <h3 className="text-xl sm:text-2xl font-heading mb-7 text-dark uppercase tracking-[0.015em]">
                Send a Message
              </h3>

              <div className="space-y-5">
                <div>
                  <label
                    className="block text-dark font-bold text-xs uppercase tracking-wider mb-2"
                    htmlFor="name"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="w-full bg-white text-dark placeholder:text-neutral-400 border-2 border-neutral-200 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-sans"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label
                    className="block text-dark font-bold text-xs uppercase tracking-wider mb-2"
                    htmlFor="email"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="w-full bg-white text-dark placeholder:text-neutral-400 border-2 border-neutral-200 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-sans"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label
                    className="block text-dark font-bold text-xs uppercase tracking-wider mb-2"
                    htmlFor="subject"
                  >
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    className="w-full bg-white text-dark placeholder:text-neutral-400 border-2 border-neutral-200 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-sans"
                    placeholder="What's this about?"
                  />
                </div>

                <div>
                  <label
                    className="block text-dark font-bold text-xs uppercase tracking-wider mb-2"
                    htmlFor="message"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    className="w-full bg-white text-dark placeholder:text-neutral-400 border-2 border-neutral-200 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-sans resize-none"
                    placeholder="Your message here..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary text-white py-4 rounded-xl font-bold uppercase tracking-wider text-sm hover:bg-dark transition-colors flex items-center justify-center group mt-2 cursor-pointer"
                >
                  Send Message
                  <Send
                    size={16}
                    className="ml-2 transform group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform"
                  />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
