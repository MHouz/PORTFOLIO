import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BentoGrid, BentoGridItem } from './ui/bento-grid';
import SpotlightCard from './ui/spotlight-card';
import { ExternalLink, PenTool, Code2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
  const container = useRef(null);

  useGSAP(
    () => {
      const sections = gsap.utils.toArray('.projects-reveal');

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

  const designProjects = [
    { id: '237592729', title: 'Brand Identity' },
    { id: '238457527', title: 'Social Media Kit' },
    { id: '229621531', title: 'Packaging Design' },
    { id: '235432111', title: 'Marketing Materials' },
  ];

  const devProjects = [
    {
      title: 'Ring On Scroll Animation',
      description:
        'An interactive scrolling animation project featuring smooth ring animations triggered by scroll events.',
      image: '/dev1.jpeg',
      tags: ['JavaScript', 'CSS3', 'HTML5'],
      github: 'https://github.com/MHouz/RING-ON-SCROLL-ANIMATION',
      live: 'https://mhouz.github.io/RING-ON-SCROLL-ANIMATION/',
    },
    {
      title: 'Jewelry Store',
      description:
        'A modern jewelry e-commerce website showcasing products with an elegant design.',
      image: '/dev2.png',
      tags: ['HTML5', 'CSS3', 'JavaScript'],
      github: 'https://github.com/MHouz/JEWELRYS',
      live: 'https://mhouz.github.io/JEWELRYS/',
    },
    {
      title: 'Movies',
      description:
        'A movies application project built with React. Features dynamic content and interactive UI.',
      image: '/dev3.jpeg',
      tags: ['React', 'JavaScript', 'API'],
      github: 'https://github.com/MHouz/movies',
    },
    {
      title: 'Hy Kech Spa',
      description: 'Elegant website for a premium spa at the heart of Marrakech.',
      image: '/Screenshot_20-7-2026_153749_hykech.com.jpeg',
      tags: ['WordPress', 'Web Design'],
      live: 'https://www.hykech.com',
    },
    {
      title: 'Polyfinance Conseil',
      description: 'Professional website for a financial consulting firm.',
      image: '/Screenshot_20-7-2026_153713_polyfinancesconseil.com.jpeg',
      tags: ['WordPress', 'Finance'],
      live: 'https://polyfinancesconseil.com/',
    },
    {
      title: 'Zakaria Hair Style',
      description: 'Stylish salon website with online booking integration.',
      image: '/Screenshot_20-7-2026_153645_zakariahairstyle.com.jpeg',
      tags: ['WordPress', 'Booking'],
      live: 'https://www.zakariahairstyle.com',
    },
    {
      title: 'Skalaa Hair Style',
      description: 'Elegant web presence for a premium hair salon.',
      image: '/Screenshot_20-7-2026_153835_skalaahairstyle.com.jpeg',
      tags: ['WordPress', 'Salon'],
      live: 'https://www.skalaahairstyle.com',
    },
    {
      title: 'Gala Clean Service',
      description: 'Lead-focused website for a professional cleaning service.',
      image: '/Screenshot_20-7-2026_154055_galacleanservice.com.jpeg',
      tags: ['WordPress', 'Services'],
      live: 'https://www.galacleanservice.com',
    },
    {
      title: 'Luca Center',
      description: 'Full website build for a professional services center.',
      image: '/Screenshot_20-7-2026_153944_luca-center.com.jpeg',
      tags: ['WordPress', 'Corporate'],
      live: 'https://www.luca-center.com',
    },
    {
      title: 'Mohammed El Qadi',
      description: 'A professional blogging website advising and talking about marketing.',
      image: '/Screenshot_20-7-2026_154014_mohammedelqadi.com.jpeg',
      tags: ['WordPress', 'Blog'],
      live: 'https://mohammedelqadi.com/',
    },
    {
      title: 'Click Site Digital',
      description: 'A modern digital marketing and web design agency website.',
      image: '/Screenshot_20-7-2026_153213_clicksitedigital.com.jpeg',
      tags: ['WordPress', 'Web Design'],
      live: 'https://clicksitedigital.com/',
    },
  ];

  return (
    <section
      id="projects"
      className="py-20 sm:py-28 relative bg-dark border-t border-white/5"
      ref={container}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-12 sm:mb-16 projects-reveal gap-4">
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-heading text-white uppercase tracking-[0.015em]">
            My Projects
          </h2>
          <div className="text-primary font-bold text-xs sm:text-sm tracking-widest uppercase flex items-center">
            <span className="w-10 h-px bg-primary mr-3 block"></span>
            Portfolio
          </div>
        </div>

        {/* Graphic Design Projects */}
        <div className="mb-20 sm:mb-24">
          <h3 className="text-xl sm:text-3xl font-heading text-white mb-8 projects-reveal uppercase tracking-[0.015em] flex items-center gap-3">
            <PenTool className="text-primary shrink-0" size={26} />
            Graphic Design
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 projects-reveal">
            {designProjects.map((project, i) => (
              <SpotlightCard
                key={i}
                className="rounded-[1.75rem] p-2 hover:border-primary/45"
              >
                <div className="behance-embed-wrapper h-[320px] sm:h-[380px] rounded-[1.25rem] overflow-hidden bg-dark-lighter">
                  <iframe
                    src={`https://www.behance.net/embed/project/${project.id}?ilo0=1`}
                    title={project.title}
                    height="380"
                    width="100%"
                    allowFullScreen
                    loading="lazy"
                    frameBorder="0"
                    allow="clipboard-write"
                    referrerPolicy="strict-origin-when-cross-origin"
                    className="w-full h-full block border-0"
                  ></iframe>
                </div>
              </SpotlightCard>
            ))}
          </div>

          <div className="mt-10 text-center projects-reveal">
            <a
              href="https://www.behance.net/mohamedouze"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-white/[0.05] backdrop-blur-md border border-primary/70 text-white px-8 py-4 rounded-full font-bold uppercase tracking-wider text-xs sm:text-sm hover:bg-primary hover:border-primary transition-colors"
            >
              <ExternalLink size={17} className="mr-2" /> See More on Behance
            </a>
          </div>
        </div>

        {/* Development Projects */}
        <div>
          <h3 className="text-xl sm:text-3xl font-heading text-white mb-8 projects-reveal uppercase tracking-[0.015em] flex items-center gap-3">
            <Code2 className="text-primary shrink-0" size={26} />
            Development
          </h3>

          <div className="projects-reveal">
            <BentoGrid>
              {devProjects.map((project, i) => (
                <BentoGridItem
                  key={i}
                  title={project.title}
                  description={
                    <div className="flex flex-col h-full justify-between gap-4">
                      <span className="text-sm text-neutral-700 font-normal leading-relaxed">
                        {project.description}
                      </span>
                      <div className="flex flex-col gap-3 mt-auto">
                        <div className="flex flex-wrap gap-2">
                          {project.tags.map((tag, idx) => (
                            <span
                              key={idx}
                              className="bg-dark/[0.07] px-2.5 py-1 rounded-md text-[11px] font-bold text-dark tracking-wider uppercase border border-dark/15"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <div className="flex gap-5 pt-2.5 border-t border-dark/10">
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-dark hover:text-primary transition-colors flex items-center text-xs sm:text-sm font-bold uppercase tracking-wider"
                            >
                              <i className="fab fa-github mr-1.5 text-base"></i> GitHub
                            </a>
                          )}
                          {project.live && (
                            <a
                              href={project.live}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-primary hover:text-dark transition-colors flex items-center text-xs sm:text-sm font-bold uppercase tracking-wider"
                            >
                              <ExternalLink size={15} className="mr-1.5" /> Live
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  }
                  header={
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover/bento:scale-105"
                    />
                  }
                  className={i === 0 || i === 3 || i === 6 ? 'md:col-span-2' : ''}
                />
              ))}
            </BentoGrid>
          </div>

          <div className="mt-12 text-center projects-reveal">
            <a
              href="https://github.com/MHouz"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-white/[0.05] backdrop-blur-md border border-primary/70 text-white px-8 py-4 rounded-full font-bold uppercase tracking-wider text-xs sm:text-sm hover:bg-primary hover:border-primary transition-colors"
            >
              <i className="fab fa-github mr-2 text-lg"></i> View All on GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
