import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { BorderBeam } from './ui/border-beam';
import { SplitText } from './ui/split-text';
import MagicRings from './ui/MagicRings';
import StarBorder from './ui/StarBorder';
import FluidCursorEffect from './ui/FluidCursorEffect';

const Hero = () => {
  const container = useRef(null);
  const [enableCursorFX, setEnableCursorFX] = useState(false);

  // Only load the WebGL 3D cursor lens on desktop fine-pointer devices to keep mobile light
  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine) and (min-width: 1024px)');
    const update = () => setEnableCursorFX(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useGSAP(
    () => {
      gsap.fromTo(
        '.split-char',
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.025, ease: 'power3.out', delay: 1.25 }
      );

      gsap.fromTo(
        '.hero-fade',
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.12, ease: 'power3.out', delay: 1.55 }
      );
    },
    { scope: container }
  );

  return (
    <section
      id="home"
      className="min-h-[100svh] flex items-center justify-center relative pt-24 sm:pt-24 lg:pt-20 pb-10 sm:pb-12 lg:pb-6 overflow-hidden bg-dark"
      ref={container}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid md:grid-cols-2 gap-8 lg:gap-12 items-center w-full z-10">
        <div className="order-2 md:order-1 flex flex-col justify-center">
          <h1 className="text-[clamp(2.4rem,min(6vw,10.5vh),5.4rem)] font-heading leading-[0.98] tracking-[0.015em] text-white mb-4 sm:mb-5 uppercase flex flex-col gap-0.5">
            <SplitText text="Hello, I'm" />
            <SplitText text="Mohamed" className="text-primary" />
            <SplitText text="Houz" className="text-primary" />
          </h1>

          <h2 className="text-sm sm:text-base lg:text-lg font-sans font-semibold mb-2.5 sm:mb-3 text-gray-200 uppercase tracking-wide leading-snug hero-fade">
            Multimedia Developer — Frontend, WordPress &amp; Design
          </h2>

          <p className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-primary mb-4 sm:mb-5 hero-fade leading-snug">
            <span className="w-2 h-2 rounded-full bg-primary shrink-0 animate-pulse"></span>
            <span>Marrakech (GMT+1) · Open to Remote · Available Now</span>
          </p>

          <p className="text-sm sm:text-base text-gray-300 mb-6 sm:mb-7 max-w-lg font-sans font-normal hero-fade leading-[1.65]">
            From Figma to a live site — blending frontend code, WordPress/Elementor, and graphic
            design with AI/automation workflows (MCP, n8n).
          </p>

          <div className="flex flex-wrap items-center gap-3.5 sm:gap-4 hero-fade">
            <StarBorder
              as="a"
              href="#projects"
              className="block"
              color="#E31E24"
              speed="4s"
              innerClassName="bg-primary text-white px-6 sm:px-8 py-3 sm:py-3.5 font-bold uppercase tracking-wider text-xs sm:text-sm text-center transition-colors hover:bg-white hover:text-primary"
            >
              View Projects
            </StarBorder>

            <StarBorder
              as="a"
              href="#contact"
              className="block"
              color="#ffffff"
              speed="4s"
              thickness={2}
              innerClassName="bg-white/[0.06] backdrop-blur-md text-white px-6 sm:px-8 py-3 sm:py-3.5 font-bold uppercase tracking-wider text-xs sm:text-sm text-center transition-colors hover:bg-white hover:text-black"
            >
              Contact Me
            </StarBorder>
          </div>
        </div>

        <div className="flex justify-center order-1 md:order-2 hero-fade relative z-10 py-3 sm:py-4">
          {/* Lightweight CSS radial glow replacing extra ShapeBlur WebGL context */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[125%] h-[125%] rounded-full pointer-events-none z-[-1] opacity-55"
            style={{
              background:
                'radial-gradient(circle, rgba(227,30,36,0.28) 0%, rgba(227,30,36,0.06) 45%, transparent 72%)',
            }}
          />

          <div className="relative p-2 sm:p-2.5 rounded-3xl bg-white/[0.04] backdrop-blur-xl border border-white/15 shadow-[0_20px_60px_rgba(0,0,0,0.6)] group">
            <div className="w-56 sm:w-64 md:w-72 lg:w-[clamp(16rem,50vh,22rem)] rounded-2xl overflow-hidden relative z-10 bg-dark-lighter">
              <img
                src="/Group 1.png"
                alt="Mohamed Houz"
                className="w-full h-auto max-h-[58vh] object-cover block filter grayscale group-hover:grayscale-0 transition-all duration-700"
                loading="eager"
              />
            </div>

            <BorderBeam size={250} duration={12} colorFrom="#E31E24" colorTo="#ffffff" />

            <div className="absolute -bottom-3.5 -left-3 sm:-bottom-4 sm:-left-5 bg-secondary text-dark px-4 py-1.5 sm:px-5 sm:py-2 rounded-full font-heading uppercase text-[11px] sm:text-xs tracking-wider shadow-xl z-20 border-2 border-dark">
              Developer
            </div>
            <div className="absolute -top-3.5 -right-3 sm:-top-4 sm:-right-5 bg-primary text-white px-4 py-1.5 sm:px-5 sm:py-2 rounded-full font-heading uppercase text-[11px] sm:text-xs tracking-wider shadow-xl z-20 border-2 border-dark">
              Designer
            </div>
          </div>
        </div>
      </div>

      {/* Magic Rings ambient background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden flex items-center justify-center z-0 opacity-35">
        <div className="w-full h-full absolute top-0 left-0">
          <MagicRings
            color="#E31E24"
            colorTwo="#5A0C0E"
            ringCount={5}
            speed={0.7}
            attenuation={10}
            lineThickness={3}
            baseRadius={0.4}
            radiusStep={0.15}
            scaleRate={0.15}
            opacity={0.75}
            blur={2}
            noiseAmount={0.04}
            rotation={15}
            ringGap={1.4}
            fadeIn={0.7}
            fadeOut={0.5}
            followMouse={false}
            clickBurst={false}
          />
        </div>
      </div>

      {/* Fluid 3D Cursor Lens — desktop only for performance */}
      {enableCursorFX && (
        <FluidCursorEffect
          containerRef={container}
          lensProps={{
            scale: 0.1,
            ior: 1.15,
            thickness: 5,
            chromaticAberration: 0.1,
            anisotropy: 0.01,
          }}
        />
      )}

      {/* Subtle typographic background texture */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none opacity-[0.025] flex items-center justify-center z-0">
        <span
          aria-hidden="true"
          className="font-heading text-[30vw] whitespace-nowrap text-white leading-none rotate-[-5deg]"
        >
          HOUZ
        </span>
      </div>
    </section>
  );
};

export default Hero;
