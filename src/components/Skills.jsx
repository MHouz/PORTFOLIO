import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const skills = [
  { name: "HTML", icon: "fab fa-html5", color: "text-orange-500" },
  { name: "CSS", icon: "fab fa-css3-alt", color: "text-blue-500" },
  { name: "Tailwind CSS", svg: <svg viewBox="0 0 24 24" fill="currentColor" width="1em" height="1em"><path d="M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z" /></svg>, color: "text-teal-400" },
  { name: "JavaScript", icon: "fab fa-js", color: "text-yellow-400" },
  { name: "React", icon: "fab fa-react", color: "text-blue-400" },
  { name: "Node.js", icon: "fab fa-node-js", color: "text-green-500" },
  { name: "PHP", icon: "fab fa-php", color: "text-indigo-400" },
  { name: "SQL", icon: "fas fa-database", color: "text-blue-300" },
  { name: "WordPress", icon: "fab fa-wordpress", color: "text-blue-600" },
  { name: "Photoshop", icon: "fas fa-paint-brush", color: "text-pink-500" },
  { name: "Illustrator", icon: "fas fa-pencil-alt", color: "text-orange-400" },
  { name: "Premiere Pro", icon: "fas fa-film", color: "text-red-500" },
  { name: "Git", icon: "fab fa-git-alt", color: "text-orange-400" },
  { name: "GitHub", icon: "fab fa-github", color: "text-gray-300" }
];

const Skills = () => {
  const container = useRef(null);

  useGSAP(() => {
    const sections = gsap.utils.toArray('.skills-reveal');
    
    sections.forEach((section) => {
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

    // Stagger for skill tiles
    gsap.fromTo('.skill-tile', 
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.05,
        ease: "power2.out",
        scrollTrigger: {
          trigger: '.skills-grid',
          start: "top 80%",
          toggleActions: "play none none none"
        }
      }
    );
  }, { scope: container });

  return (
    <section id="skills" className="py-24 bg-dark relative overflow-hidden border-t border-white/5" ref={container}>
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 skills-reveal gap-4">
          <h2 className="text-4xl sm:text-6xl font-heading text-white uppercase tracking-tighter">My Skills</h2>
          <div className="text-primary font-bold text-sm tracking-widest uppercase flex items-center">
            <span className="w-12 h-px bg-primary mr-4 block"></span>
            Toolkit
          </div>
        </div>
        
        <div className="skills-grid grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {skills.map((skill, index) => (
            <div 
              key={index} 
              className="skill-tile bg-dark-lighter border-2 border-white/10 rounded-2xl p-6 flex flex-col items-center justify-center gap-4 hover:border-primary hover:bg-white/5 transition-all group"
            >
              {skill.svg ? (
                <div className={`${skill.color} text-4xl group-hover:scale-110 transition-transform duration-300 flex items-center justify-center`}>
                  {skill.svg}
                </div>
              ) : (
                <i className={`${skill.icon} ${skill.color} text-4xl group-hover:scale-110 transition-transform duration-300`}></i>
              )}
              <span className="text-white font-bold text-sm uppercase tracking-wider text-center">{skill.name}</span>
            </div>
          ))}
        </div>
        
        <div className="mt-16 skills-reveal">
          <h4 className="text-sm font-bold tracking-widest uppercase text-gray-500 mb-6">Additional Skills</h4>
          <div className="flex flex-wrap gap-3">
            {["Responsive Design", "Git & Version Control", "Testing & Debugging", "Using AI tools"].map((skill, idx) => (
              <span key={idx} className="bg-dark-lighter border border-white/10 px-4 py-2 rounded-full text-xs font-bold text-white tracking-widest uppercase hover:border-primary transition-colors">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
      
      {/* Editorial Decorative Elements */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/2 w-64 h-64 bg-primary opacity-5 blur-[100px] rounded-full pointer-events-none"></div>
    </section>
  );
};

export default Skills;
