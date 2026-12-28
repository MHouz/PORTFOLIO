import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Marquee from './ui/marquee';
import SpotlightCard from './ui/spotlight-card';

gsap.registerPlugin(ScrollTrigger);

const skills = [
  { name: 'HTML', icon: 'fab fa-html5', color: 'text-orange-500' },
  { name: 'CSS', icon: 'fab fa-css3-alt', color: 'text-blue-500' },
  {
    name: 'Tailwind CSS',
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="1em" height="1em">
        <path d="M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z" />
      </svg>
    ),
    color: 'text-teal-400',
  },
  { name: 'JavaScript', icon: 'fab fa-js', color: 'text-yellow-400' },
  { name: 'React', icon: 'fab fa-react', color: 'text-blue-400' },
  { name: 'WordPress', icon: 'fab fa-wordpress', color: 'text-blue-500' },
  { name: 'Elementor', icon: 'fab fa-elementor', color: 'text-pink-400' },
  { name: 'Supabase', icon: 'fas fa-bolt', color: 'text-emerald-400' },
  { name: 'Tauri', icon: 'fas fa-desktop', color: 'text-cyan-400' },
  { name: 'Capacitor', icon: 'fas fa-mobile-alt', color: 'text-sky-400' },
  { name: 'Node.js', icon: 'fab fa-node-js', color: 'text-green-500' },
  { name: 'PHP', icon: 'fab fa-php', color: 'text-indigo-400' },
  { name: 'SQL', icon: 'fas fa-database', color: 'text-blue-300' },
  { name: 'Figma', icon: 'fab fa-figma', color: 'text-purple-400' },
  { name: 'Photoshop', icon: 'fas fa-paint-brush', color: 'text-pink-500' },
  { name: 'Illustrator', icon: 'fas fa-pencil-alt', color: 'text-orange-400' },
  { name: 'Premiere Pro', icon: 'fas fa-film', color: 'text-red-400' },
  { name: 'After Effects', icon: 'fas fa-magic', color: 'text-indigo-300' },
  { name: 'Git', icon: 'fab fa-git-alt', color: 'text-orange-400' },
  { name: 'GitHub', icon: 'fab fa-github', color: 'text-gray-200' },
];

const marqueeItems = [
  'MCP Servers',
  'Claude',
  'n8n Automation',
  'Ideogram',
  'Nano Banana Pro',
  'Rank Math SEO',
  'Ubersuggest',
  'jsPDF',
  'Async Remote Work',
  'Custom WordPress Widgets',
];

const additionalSkills = [
  'Responsive Design',
  'Self-Directed Delivery',
  'Testing & Debugging',
  'AI-Assisted Dev',
  'Brand & Social Design',
  'Async Communication',
];

const Skills = () => {
  const container = useRef(null);

  useGSAP(
    () => {
      const sections = gsap.utils.toArray('.skills-reveal');

      sections.forEach((section) => {
        gsap.fromTo(
          section,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      gsap.fromTo(
        '.skill-tile',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.035,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.skills-grid',
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      );
    },
    { scope: container }
  );

  return (
    <section
      id="skills"
      className="py-20 sm:py-28 bg-dark relative overflow-hidden border-t border-white/5"
      ref={container}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-12 sm:mb-16 skills-reveal gap-4">
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-heading text-white uppercase tracking-[0.015em]">
            My Skills
          </h2>
          <div className="text-primary font-bold text-xs sm:text-sm tracking-widest uppercase flex items-center">
            <span className="w-10 h-px bg-primary mr-3 block"></span>
            Toolkit
          </div>
        </div>

        <div className="skills-grid grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
          {skills.map((skill, index) => (
            <SpotlightCard
              key={index}
              spotlightColor="rgba(227, 30, 36, 0.22)"
              className="skill-tile rounded-2xl p-5 sm:p-6 hover:border-primary/50 hover:-translate-y-1 group"
            >
              <div className="flex flex-col items-center justify-center gap-3.5 h-full">
                {skill.svg ? (
                  <div
                    className={`${skill.color} text-3xl sm:text-4xl group-hover:scale-110 transition-transform duration-300 flex items-center justify-center`}
                  >
                    {skill.svg}
                  </div>
                ) : (
                  <i
                    className={`${skill.icon} ${skill.color} text-3xl sm:text-4xl group-hover:scale-110 transition-transform duration-300`}
                  ></i>
                )}
                <span className="text-white font-semibold text-xs sm:text-sm uppercase tracking-wider text-center leading-snug">
                  {skill.name}
                </span>
              </div>
            </SpotlightCard>
          ))}
        </div>

        <SpotlightCard className="mt-16 sm:mt-20 skills-reveal rounded-[2rem] p-6 sm:p-8 lg:p-10 hover:border-primary/35">
          <div className="space-y-9">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="w-2 h-2 rounded-full bg-primary shrink-0"></span>
                <h4 className="text-xs font-bold tracking-widest uppercase text-gray-300 leading-relaxed">
                  AI, Automation, SEO &amp; Remote Workflow
                </h4>
              </div>
              <div className="marquee-fade">
                <Marquee pauseOnHover repeat={4} className="[--duration:30s] [--gap:0.875rem] py-1.5">
                  {marqueeItems.map((item, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-2.5 bg-white/[0.045] backdrop-blur-md border border-white/10 px-5 py-2.5 rounded-full text-xs font-semibold text-gray-100 tracking-wider uppercase hover:border-primary/70 hover:bg-primary/15 hover:text-white transition-all whitespace-nowrap"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary/80 shrink-0"></span>
                      {item}
                    </span>
                  ))}
                </Marquee>
              </div>
            </div>

            <div className="border-t border-white/10 pt-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-2 h-2 rounded-full bg-secondary/80 shrink-0"></span>
                <h4 className="text-xs font-bold tracking-widest uppercase text-gray-300 leading-relaxed">
                  Additional Skills
                </h4>
              </div>
              <div className="marquee-fade">
                <Marquee
                  reverse
                  pauseOnHover
                  repeat={4}
                  className="[--duration:26s] [--gap:0.875rem] py-1.5"
                >
                  {additionalSkills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-2.5 bg-dark/60 backdrop-blur-md border border-white/15 px-5 py-2.5 rounded-full text-xs font-semibold text-white tracking-wider uppercase hover:border-primary/70 hover:bg-primary/15 transition-all whitespace-nowrap"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-white/50 shrink-0"></span>
                      {skill}
                    </span>
                  ))}
                </Marquee>
              </div>
            </div>
          </div>
        </SpotlightCard>
      </div>

      {/* Subtle ambient red glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/2 w-72 h-72 bg-primary opacity-[0.06] blur-[110px] rounded-full pointer-events-none"></div>
    </section>
  );
};

export default Skills;
