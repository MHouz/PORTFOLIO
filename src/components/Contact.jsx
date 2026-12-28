import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, MapPin, Phone, Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import SpotlightCard from './ui/spotlight-card';

gsap.registerPlugin(ScrollTrigger);

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'default_service';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_kdp8e4l';
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'QlZOZrwyFuJ6OTK_Q';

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
  const formRef = useRef(null);
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'success' | 'error'
  const [feedback, setFeedback] = useState('');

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;

    const formData = new FormData(form);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const subject = String(formData.get('subject') || '').trim();
    const message = String(formData.get('message') || '').trim();

    if (!name || !email || !subject || !message) {
      setStatus('error');
      setFeedback('Please fill in all fields before sending your message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }

    setStatus('sending');
    setFeedback('');

    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form, {
        publicKey: EMAILJS_PUBLIC_KEY,
      });
      setStatus('success');
      setFeedback('Message sent successfully! I will get back to you soon.');
      form.reset();
    } catch (err) {
      console.error('EmailJS send failed:', err);
      setStatus('error');
      setFeedback(
        'Could not send your message right now. Please try again or email mohamedouze43@gmail.com directly.'
      );
    }
  };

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
              ref={formRef}
              id="contact-form"
              onSubmit={handleSubmit}
              noValidate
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
                    required
                    disabled={status === 'sending'}
                    className="w-full bg-white text-dark placeholder:text-neutral-400 border-2 border-neutral-200 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-sans disabled:opacity-60"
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
                    required
                    disabled={status === 'sending'}
                    className="w-full bg-white text-dark placeholder:text-neutral-400 border-2 border-neutral-200 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-sans disabled:opacity-60"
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
                    required
                    disabled={status === 'sending'}
                    className="w-full bg-white text-dark placeholder:text-neutral-400 border-2 border-neutral-200 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-sans disabled:opacity-60"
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
                    required
                    disabled={status === 'sending'}
                    className="w-full bg-white text-dark placeholder:text-neutral-400 border-2 border-neutral-200 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all font-sans resize-none disabled:opacity-60"
                    placeholder="Your message here..."
                  ></textarea>
                </div>

                {status === 'success' && (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm font-medium text-emerald-800"
                  >
                    <CheckCircle2 size={18} className="shrink-0 mt-0.5 text-emerald-600" />
                    <span>{feedback}</span>
                  </div>
                )}

                {status === 'error' && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm font-medium text-red-800"
                  >
                    <AlertCircle size={18} className="shrink-0 mt-0.5 text-red-600" />
                    <span>{feedback}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full bg-primary text-white py-4 rounded-xl font-bold uppercase tracking-wider text-sm hover:bg-dark transition-colors flex items-center justify-center group mt-2 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {status === 'sending' ? (
                    <>
                      <Loader2 size={16} className="mr-2 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send
                        size={16}
                        className="ml-2 transform group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform"
                      />
                    </>
                  )}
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
