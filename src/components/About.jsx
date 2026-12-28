import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import NumberTicker from './ui/number-ticker';
import SpotlightCard from './ui/spotlight-card';
import { Check } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const container = useRef(null);

  useGSAP(
    () => {
      const sections = gsap.utils.toArray('.about-reveal');

      sections.forEach((section) => {
        gsap.fromTo(
          section,
          { y: 45, opacity: 0 },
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
    <section id="about" className="py-20 sm:py-28 relative bg-dark border-t border-white/5" ref={container}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-12 sm:mb-16 about-reveal gap-4">
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-heading text-white uppercase tracking-[0.015em]">
            About Me
          </h2>
          <div className="text-primary font-bold text-xs sm:text-sm tracking-widest uppercase flex items-center">
            <span className="w-10 h-px bg-primary mr-3 block"></span>
            Overview
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div className="about-reveal">
            <h3 className="text-xs font-bold tracking-widest uppercase text-white mb-6 bg-white/[0.08] border border-white/10 backdrop-blur-md inline-block px-4 py-2 rounded-full">
              My Journey
            </h3>
            <p className="text-base sm:text-lg text-gray-300 mb-6 font-sans leading-[1.8]">
              I am a versatile multimedia developer covering frontend development, WordPress/Elementor,
              and graphic design — able to take a project from a Figma file to a live, working site
              without handing off to another specialist.
            </p>
            <p className="text-base sm:text-lg text-gray-300 mb-10 font-sans leading-[1.8]">
              I have hands-on experience working independently within distributed remote teams, using
              Git-based workflows and AI/automation tools (MCP servers, n8n) to ship fast and communicate
              clearly across time zones. Based in Marrakech, Morocco (GMT+1) and available immediately.
            </p>

            <div className="grid grid-cols-3 gap-3 sm:gap-5 border-t border-white/10 pt-8">
              <div className="bg-secondary rounded-2xl p-4 sm:p-6 text-center border-b-4 border-primary shadow-lg">
                <div className="text-3xl sm:text-4xl lg:text-5xl font-heading text-primary mb-2 flex justify-center items-center leading-none">
                  <NumberTicker value={2} />
                </div>
                <div className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-neutral-700 leading-tight">
                  Years Exp
                </div>
              </div>
              <div className="bg-secondary rounded-2xl p-4 sm:p-6 text-center border-b-4 border-primary/50 shadow-lg">
                <div className="text-3xl sm:text-4xl lg:text-5xl font-heading text-primary mb-2 flex justify-center items-center leading-none">
                  <NumberTicker value={50} />+
                </div>
                <div className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-neutral-700 leading-tight">
                  Projects
                </div>
              </div>
              <div className="bg-secondary rounded-2xl p-4 sm:p-6 text-center border-b-4 border-primary shadow-lg">
                <div className="text-3xl sm:text-4xl lg:text-5xl font-heading text-primary mb-2 flex justify-center items-center leading-none">
                  <NumberTicker value={20} />+
                </div>
                <div className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-neutral-700 leading-tight">
                  Clients
                </div>
              </div>
            </div>
          </div>

          <div className="about-reveal mt-4 md:mt-0">
            <SpotlightCard className="p-7 sm:p-10 lg:p-12 rounded-[2rem] hover:border-primary/40">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary rounded-bl-[100%] opacity-10 pointer-events-none"></div>

              <h3 className="text-xs font-bold tracking-widest uppercase text-primary mb-8 inline-block">
                My Approach
              </h3>

              <ul className="space-y-5 sm:space-y-6">
                {[
                  'User-centered design philosophy',
                  'Performance-first development',
                  'Cross-platform compatibility',
                  'Continuous learning and adaptation',
                  'Collaborative remote workflow',
                ].map((item, index) => (
                  <li key={index} className="flex items-start group">
                    <div className="w-8 h-8 rounded-full bg-white/[0.06] border border-white/10 group-hover:bg-primary group-hover:border-primary text-primary group-hover:text-white flex items-center justify-center flex-shrink-0 mr-4 transition-colors">
                      <Check size={16} strokeWidth={3} />
                    </div>
                    <span className="text-base text-gray-200 font-medium pt-1 leading-relaxed group-hover:text-white transition-colors">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
