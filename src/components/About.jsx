import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import NumberTicker from './ui/number-ticker';
import { Check } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const container = useRef(null);

  useGSAP(() => {
    const sections = gsap.utils.toArray('.about-reveal');
    
    sections.forEach((section, i) => {
      gsap.fromTo(section,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            toggleActions: "play none none none"
          }
        }
      );
    });
  }, { scope: container });

  return (
    <section id="about" className="py-24 relative bg-dark border-t border-white/5" ref={container}>
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 about-reveal gap-4">
          <h2 className="text-4xl sm:text-6xl font-heading text-white uppercase tracking-tighter">About Me</h2>
          <div className="text-primary font-bold text-sm tracking-widest uppercase flex items-center">
            <span className="w-12 h-px bg-primary mr-4 block"></span>
            Overview
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-start">
          <div className="about-reveal">
            <h3 className="text-sm font-bold tracking-widest uppercase text-white mb-6 bg-white/10 inline-block px-4 py-2 rounded-full">My Journey</h3>
            <p className="text-lg text-gray-300 mb-6 font-sans leading-relaxed">
              As a multidisciplinary developer, I bridge the gap between design and technology. 
              With expertise spanning front-end and back-end development, UI/UX design, and creative coding, 
              I bring ideas to life through elegant solutions.
            </p>
            <p className="text-lg text-gray-300 mb-12 font-sans leading-relaxed">
              My passion lies in creating digital experiences that are not only functional but also 
              visually stunning and emotionally engaging. I believe in the power of clean code and 
              thoughtful design to solve complex problems.
            </p>
            
            <div className="grid grid-cols-3 gap-4 sm:gap-6 border-t border-white/10 pt-8">
              <div className="bg-secondary rounded-2xl p-4 sm:p-6 text-center border-b-4 border-primary">
                <div className="text-4xl sm:text-5xl font-heading text-primary mb-2 flex justify-center items-center">
                  <NumberTicker value={2} />
                </div>
                <div className="text-xs font-bold uppercase tracking-widest text-gray-500">Years Exp</div>
              </div>
              <div className="bg-secondary rounded-2xl p-4 sm:p-6 text-center border-b-4 border-dark">
                <div className="text-4xl sm:text-5xl font-heading text-primary mb-2 flex justify-center items-center">
                  <NumberTicker value={50} />+
                </div>
                <div className="text-xs font-bold uppercase tracking-widest text-gray-500">Projects</div>
              </div>
              <div className="bg-secondary rounded-2xl p-4 sm:p-6 text-center border-b-4 border-primary">
                <div className="text-4xl sm:text-5xl font-heading text-primary mb-2 flex justify-center items-center">
                  <NumberTicker value={20} />+
                </div>
                <div className="text-xs font-bold uppercase tracking-widest text-gray-500">Clients</div>
              </div>
            </div>
          </div>
          
          <div className="about-reveal mt-8 md:mt-0">
            <div className="bg-dark-lighter p-8 sm:p-12 rounded-[2rem] border border-white/5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary rounded-bl-[100%] opacity-10 pointer-events-none"></div>
              
              <h3 className="text-sm font-bold tracking-widest uppercase text-white mb-8 inline-block">My Approach</h3>
              
              <ul className="space-y-6">
                {[
                  "User-centered design philosophy",
                  "Performance-first development",
                  "Cross-platform compatibility",
                  "Continuous learning and adaptation",
                  "Collaborative workflow"
                ].map((item, index) => (
                  <li key={index} className="flex items-start group">
                    <div className="w-8 h-8 rounded-full bg-white/5 group-hover:bg-primary text-primary group-hover:text-white flex items-center justify-center flex-shrink-0 mr-4 transition-colors">
                      <Check size={16} strokeWidth={3} />
                    </div>
                    <span className="text-base text-gray-300 font-medium pt-1 group-hover:text-white transition-colors">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
