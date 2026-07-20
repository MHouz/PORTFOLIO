import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, MapPin, Phone, Send } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const container = useRef(null);

  useGSAP(() => {
    const sections = gsap.utils.toArray('.contact-reveal');
    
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
  }, { scope: container });

  return (
    <section id="contact" className="py-24 bg-dark relative border-t border-white/5" ref={container}>
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 contact-reveal gap-4">
          <h2 className="text-4xl sm:text-6xl font-heading text-white uppercase tracking-tighter">Get In Touch</h2>
          <div className="text-primary font-bold text-sm tracking-widest uppercase flex items-center">
            <span className="w-12 h-px bg-primary mr-4 block"></span>
            Contact
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24">
          <div className="contact-reveal">
            <h3 className="text-2xl font-bold mb-6 text-white uppercase tracking-wider font-heading">Let's Connect</h3>
            <p className="text-gray-300 mb-10 text-lg leading-relaxed font-sans">
              I'm currently available for freelance work and open to new opportunities. 
              Whether you have a project to discuss or just want to say hello, I'd love to hear from you.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start group">
                <div className="w-12 h-12 rounded-full border-2 border-primary/30 flex items-center justify-center mr-6 group-hover:bg-primary transition-colors text-primary group-hover:text-white flex-shrink-0 mt-1">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-xs uppercase tracking-widest text-gray-500 mb-1">Email</h4>
                  <p className="text-white font-medium text-lg">mohamedouze43@gmail.com</p>
                </div>
              </div>
              
              <div className="flex items-start group">
                <div className="w-12 h-12 rounded-full border-2 border-primary/30 flex items-center justify-center mr-6 group-hover:bg-primary transition-colors text-primary group-hover:text-white flex-shrink-0 mt-1">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-xs uppercase tracking-widest text-gray-500 mb-1">Location</h4>
                  <p className="text-white font-medium text-lg">MARRAKECH</p>
                </div>
              </div>
              
              <div className="flex items-start group">
                <div className="w-12 h-12 rounded-full border-2 border-primary/30 flex items-center justify-center mr-6 group-hover:bg-primary transition-colors text-primary group-hover:text-white flex-shrink-0 mt-1">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-xs uppercase tracking-widest text-gray-500 mb-1">Phone</h4>
                  <p className="text-white font-medium text-lg">+212 710 825 506</p>
                </div>
              </div>
            </div>
            
            <div className="mt-12 pt-12 border-t border-white/10">
              <h4 className="text-sm font-bold mb-6 tracking-widest uppercase text-gray-400">Follow Me</h4>
              <div className="flex space-x-4">
                {[
                  { icon: "fab fa-github", url: "https://github.com/MHouz" },
                  { icon: "fab fa-linkedin-in", url: "https://www.linkedin.com/in/mohamed-houz-43044033a/" },
                  { icon: "fab fa-instagram", url: "https://www.instagram.com/mohamed_houz/" },
                  { icon: "fab fa-whatsapp", url: "https://wa.me/212710825506" }
                ].map((social, i) => (
                  <a key={i} href={social.url} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-dark-lighter border-2 border-transparent flex items-center justify-center text-white hover:bg-primary hover:border-primary hover:text-white transition-all transform hover:-translate-y-1">
                    <i className={social.icon}></i>
                  </a>
                ))}
              </div>
            </div>
          </div>
          
          <div className="contact-reveal">
            <form id="contact-form" className="bg-secondary p-8 sm:p-10 rounded-3xl border border-transparent focus-within:border-primary/30 transition-colors">
              <h3 className="text-2xl font-heading font-black mb-8 text-dark uppercase tracking-wide">Send a Message</h3>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-dark font-bold text-xs uppercase tracking-widest mb-2" htmlFor="name">Name</label>
                  <input type="text" id="name" className="w-full bg-white text-dark placeholder:text-gray-400 border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-sans" placeholder="Your name" />
                </div>
                
                <div>
                  <label className="block text-dark font-bold text-xs uppercase tracking-widest mb-2" htmlFor="email">Email</label>
                  <input type="email" id="email" className="w-full bg-white text-dark placeholder:text-gray-400 border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-sans" placeholder="your.email@example.com" />
                </div>
                
                <div>
                  <label className="block text-dark font-bold text-xs uppercase tracking-widest mb-2" htmlFor="subject">Subject</label>
                  <input type="text" id="subject" className="w-full bg-white text-dark placeholder:text-gray-400 border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-sans" placeholder="What's this about?" />
                </div>
                
                <div>
                  <label className="block text-dark font-bold text-xs uppercase tracking-widest mb-2" htmlFor="message">Message</label>
                  <textarea id="message" rows="4" className="w-full bg-white text-dark placeholder:text-gray-400 border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-sans resize-none" placeholder="Your message here..."></textarea>
                </div>
                
                <button type="submit" className="w-full bg-primary text-white py-4 rounded-xl font-bold uppercase tracking-widest text-sm hover:bg-dark transition-colors flex items-center justify-center group mt-2">
                  Send Message
                  <Send size={16} className="ml-2 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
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
