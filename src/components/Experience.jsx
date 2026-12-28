import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SpotlightCard from './ui/spotlight-card';
import {
  Briefcase,
  GraduationCap,
  Award,
  Languages,
  Smartphone,
  MapPin,
  Calendar,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    role: 'WordPress & Multimedia Developer',
    company: 'Click Site Digital',
    location: 'Remote',
    period: 'May 2026 – Present',
    current: true,
    highlights: [
      'Work fully remote as part of a distributed team, managing client projects independently end-to-end.',
      'Design and develop WordPress/Elementor websites across beauty, accounting, wellness, and service sectors.',
      'Handle technical troubleshooting (HTML, CSS, JavaScript) and advanced Elementor customization.',
      'Create graphic materials (flyers, logos, social media visuals) — covering both dev and design on each project.',
      "Led a complete redesign of the agency's own showcase website.",
      'Integrated AI tools and MCP servers into the development workflow to speed up delivery.',
    ],
    tags: ['WordPress', 'Elementor', 'HTML/CSS/JS', 'MCP Servers', 'Graphic Design'],
  },
  {
    role: 'Freelance Developer — Accounting Management App',
    company: 'Remote Client Project',
    location: 'Remote',
    period: '2026',
    current: false,
    highlights: [
      'Delivered a client project fully remotely, from requirements gathering through deployment.',
      'Built an accounting management web application with React and Supabase (secure auth, multi-tenant database).',
      'Developed a cross-platform desktop version with Tauri.',
      'Implemented partial payment tracking and automated PDF receipt generation using jsPDF.',
    ],
    tags: ['React', 'Supabase', 'Tauri', 'jsPDF', 'Multi-Tenant'],
  },
  {
    role: 'Intern',
    company: 'Webcinq',
    location: 'Marrakech',
    period: 'July 2024',
    current: false,
    highlights: [
      'Created social media publications for the Le7rayfi project.',
      'Produced creative content aligned with current digital marketing trends.',
    ],
    tags: ['Social Media', 'Content Creation', 'Digital Marketing'],
  },
];

const education = [
  {
    title: 'Specialized Technician in Multimedia (Bac+2)',
    institution: 'Graduated',
    icon: GraduationCap,
  },
  {
    title: 'English Studies',
    institution: 'Cadi Ayyad University — admission based on English proficiency level',
    icon: GraduationCap,
  },
  {
    title: 'Virtual Exchange Program Certificate',
    institution: 'Stevens Initiative (2023) — communication, leadership, teamwork & citizenship',
    icon: Award,
  },
  {
    title: 'Baccalaureate in Physical Sciences',
    institution: 'Lycée Dar Tounsi',
    icon: GraduationCap,
  },
];

const spokenLanguages = [
  { name: 'Arabic', level: 'Native', width: '100%' },
  { name: 'English', level: 'Advanced', width: '88%' },
  { name: 'French', level: 'Good written comprehension', width: '60%' },
];

const Experience = () => {
  const container = useRef(null);

  useGSAP(
    () => {
      const sections = gsap.utils.toArray('.exp-reveal');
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
    },
    { scope: container }
  );

  return (
    <section
      id="experience"
      className="py-20 sm:py-28 bg-dark relative overflow-hidden border-t border-white/5"
      ref={container}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-12 sm:mb-16 exp-reveal gap-4">
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-heading text-white uppercase tracking-[0.015em]">
            Experience
          </h2>
          <div className="text-primary font-bold text-xs sm:text-sm tracking-widest uppercase flex items-center">
            <span className="w-10 h-px bg-primary mr-3 block"></span>
            Background
          </div>
        </div>

        {/* Work Experience Timeline */}
        <div className="space-y-6 sm:space-y-8 mb-16 sm:mb-20">
          {experiences.map((exp, idx) => (
            <SpotlightCard
              key={idx}
              className="exp-reveal rounded-[2rem] p-6 sm:p-9 lg:p-10 hover:border-primary/45"
            >
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-6">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-primary/15 border border-primary/25 text-primary flex items-center justify-center shrink-0 mt-0.5">
                    <Briefcase size={19} />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-lg sm:text-2xl font-heading text-white uppercase tracking-[0.015em] leading-snug">
                      {exp.role}
                    </h3>
                    <p className="text-primary font-bold text-xs sm:text-sm uppercase tracking-wider">
                      {exp.company}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-gray-200 pl-15 lg:pl-0">
                  <span className="inline-flex items-center gap-1.5 bg-white/[0.06] border border-white/10 px-3.5 py-1.5 rounded-full whitespace-nowrap">
                    <MapPin size={13} className="text-primary shrink-0" />
                    {exp.location}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border whitespace-nowrap ${
                      exp.current
                        ? 'bg-primary/15 border-primary/40 text-white'
                        : 'bg-white/[0.06] border-white/10 text-gray-200'
                    }`}
                  >
                    <Calendar size={13} className="text-primary shrink-0" />
                    {exp.period}
                  </span>
                </div>
              </div>

              <ul className="space-y-3 mb-7 text-gray-300 font-sans text-sm sm:text-base leading-[1.75]">
                {exp.highlights.map((item, hIdx) => (
                  <li key={hIdx} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2.5 shrink-0"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2.5">
                {exp.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="bg-dark/80 border border-white/10 text-gray-200 px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold uppercase tracking-wider"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          ))}
        </div>

        {/* Final Year Project Highlight */}
        <div className="exp-reveal bg-secondary text-dark rounded-[2rem] p-6 sm:p-10 mb-16 sm:mb-20 border-b-4 border-primary shadow-xl">
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <div className="w-14 h-14 rounded-2xl bg-primary text-white flex items-center justify-center shrink-0 shadow-md">
              <Smartphone size={26} />
            </div>
            <div className="flex-1">
              <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">
                Final Year Project
              </p>
              <h3 className="text-xl sm:text-3xl font-heading uppercase tracking-[0.015em] leading-snug mb-3 text-dark">
                Customer &amp; Supplier Credit Management App
              </h3>
              <p className="text-neutral-700 font-sans text-sm sm:text-base leading-[1.75] mb-5">
                Designed an application enabling small merchants to track debts and payments with
                their customers and suppliers, replacing the traditional account book. Built
                independently in native HTML, CSS, and JavaScript, then converted into an Android
                application (APK) using Capacitor.
              </p>
              <div className="flex flex-wrap gap-2.5">
                {['HTML5', 'CSS3', 'JavaScript', 'Capacitor', 'Android APK'].map((tech, idx) => (
                  <span
                    key={idx}
                    className="bg-dark text-white px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold uppercase tracking-wider"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Education & Languages */}
        <div className="grid md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">
          <SpotlightCard className="exp-reveal rounded-[2rem] p-6 sm:p-9 lg:p-10 hover:border-primary/40">
            <div className="flex items-center gap-3 mb-8">
              <GraduationCap className="text-primary shrink-0" size={24} />
              <h3 className="text-lg sm:text-2xl font-heading text-white uppercase tracking-[0.015em] leading-snug">
                Education &amp; Certifications
              </h3>
            </div>
            <ul className="space-y-6">
              {education.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <li key={idx} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/[0.06] border border-white/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                      <Icon size={18} />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-bold text-white text-sm sm:text-base leading-snug">
                        {item.title}
                      </h4>
                      <p className="text-sm text-gray-300 leading-relaxed">
                        {item.institution}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </SpotlightCard>

          <SpotlightCard className="exp-reveal rounded-[2rem] p-6 sm:p-9 lg:p-10 hover:border-primary/40">
            <div className="flex flex-col h-full justify-between">
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <Languages className="text-primary shrink-0" size={24} />
                  <h3 className="text-lg sm:text-2xl font-heading text-white uppercase tracking-[0.015em] leading-snug">
                    Languages
                  </h3>
                </div>

                <div className="space-y-7">
                  {spokenLanguages.map((lang, idx) => (
                    <div key={idx}>
                      {/* Stack cleanly on small phones to avoid label collisions */}
                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4 mb-2.5">
                        <span className="font-bold text-white uppercase tracking-wider text-sm shrink-0">
                          {lang.name}
                        </span>
                        <span className="text-xs font-medium uppercase tracking-wider text-gray-300 sm:text-right leading-snug">
                          {lang.level}
                        </span>
                      </div>
                      <div className="h-2.5 w-full rounded-full bg-white/10 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-primary to-red-400 transition-all duration-700"
                          style={{ width: lang.width }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 bg-primary/15 border border-primary/40 text-white px-4 py-2 rounded-full text-[11px] sm:text-xs font-semibold uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-primary shrink-0"></span>
                  Available Immediately
                </span>
                <span className="inline-flex items-center gap-2 bg-white/[0.06] border border-white/10 text-gray-200 px-4 py-2 rounded-full text-[11px] sm:text-xs font-semibold uppercase tracking-wider">
                  Open to Remote Roles (GMT+1)
                </span>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
};

export default Experience;
