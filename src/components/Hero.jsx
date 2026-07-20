import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { BorderBeam } from './ui/border-beam';
import { SplitText } from './ui/split-text';
import MagicRings from './ui/MagicRings';
import ShapeBlur from './ui/ShapeBlur';
import StarBorder from './ui/StarBorder';
import FluidCursorEffect from './ui/FluidCursorEffect';

const Hero = () => {
  const container = useRef(null);

  useGSAP(() => {

    // Text reveal
    gsap.fromTo('.split-char', 
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.03, ease: "power3.out", delay: 0.2 }
    );

    gsap.fromTo('.hero-fade',
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: "power3.out", delay: 1 }
    );
  }, { scope: container });

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative pt-24 pb-12 overflow-hidden bg-dark" ref={container}>
      <div className="max-w-7xl mx-auto px-4 sm:px-8 grid md:grid-cols-2 gap-12 items-center w-full z-10">
        <div className="order-2 md:order-1 flex flex-col justify-center">
          <h1 className="text-[clamp(3rem,8vw,7rem)] font-heading leading-[0.9] tracking-tighter text-white mb-6 uppercase flex flex-col">
            <SplitText text="Hello, I'm" />
            <SplitText text="Mohamed" className="text-primary" />
            <SplitText text="Houz" className="text-primary" />
          </h1>
          
          <h2 className="text-xl sm:text-2xl font-sans font-medium mb-6 text-gray-300 uppercase tracking-wider hero-fade">
            Multimedia Developer
          </h2>
          
          <p className="text-base sm:text-lg text-gray-400 mb-10 max-w-lg font-sans font-normal hero-fade leading-relaxed">
            I create immersive digital experiences through code and design. 
            Specializing in full-stack development, UI/UX, and creative problem solving.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 hero-fade">
            <div className="magnetic-btn-wrapper relative cursor-pointer">
              <StarBorder 
                as="a" 
                href="#projects" 
                className="magnetic-btn block w-full" 
                color="#E31E24" 
                speed="4s"
                innerClassName="bg-primary text-white px-8 py-4 font-bold uppercase tracking-widest text-sm text-center transition-colors hover:bg-white hover:text-primary"
              >
                View Projects
              </StarBorder>
            </div>
            
            <div className="magnetic-btn-wrapper relative cursor-pointer">
              <StarBorder 
                as="a" 
                href="#contact" 
                className="magnetic-btn block w-full" 
                color="#ffffff" 
                speed="4s"
                thickness={2}
                innerClassName="bg-dark text-white px-8 py-4 font-bold uppercase tracking-widest text-sm text-center transition-colors hover:bg-white hover:text-black"
              >
                Contact Me
              </StarBorder>
            </div>
          </div>
        </div>
        
        <div className="flex justify-center order-1 md:order-2 hero-fade relative z-10">
          {/* Shape Blur behind the image card */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] z-[-1] opacity-50 blur-[20px] mix-blend-screen pointer-events-none">
            <ShapeBlur
              variation={0}
              pixelRatioProp={window.devicePixelRatio || 1}
              shapeSize={0.5}
              roundness={0.5}
              borderSize={0.05}
              circleSize={0.5}
              circleEdge={1}
            />
          </div>

          <div className="relative p-2 rounded-3xl bg-dark-lighter border border-white/10 shadow-2xl group">
            <div className="w-64 sm:w-80 md:w-96 rounded-2xl overflow-hidden relative z-10 bg-dark">
              <img src="/Group 1.png" alt="Mohamed Houz" className="w-full h-auto object-cover block filter grayscale group-hover:grayscale-0 transition-all duration-700" loading="lazy" />
            </div>
            
            {/* Border Beam Effect from Magic UI */}
            <BorderBeam size={250} duration={12} colorFrom="#E31E24" colorTo="#ffffff" />
            
            {/* Stat tags */}
            <div className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 bg-white text-black px-4 py-2 sm:px-6 sm:py-3 rounded-full font-heading uppercase text-xs sm:text-sm tracking-wider shadow-lg z-20 border-2 border-dark">
              Developer
            </div>
            <div className="absolute -top-4 -right-4 sm:-top-6 sm:-right-6 bg-primary text-white px-4 py-2 sm:px-6 sm:py-3 rounded-full font-heading uppercase text-xs sm:text-sm tracking-wider shadow-lg z-20 border-2 border-dark">
              Designer
            </div>
          </div>
        </div>
      </div>
      
      {/* Magic Rings Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden flex items-center justify-center z-0 opacity-40">
        <div style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }}>
          <MagicRings
            color="#E31E24"
            colorTwo="#5A0C0E"
            ringCount={5}
            speed={0.8}
            attenuation={10}
            lineThickness={3}
            baseRadius={0.4}
            radiusStep={0.15}
            scaleRate={0.15}
            opacity={0.8}
            blur={2}
            noiseAmount={0.05}
            rotation={15}
            ringGap={1.4}
            fadeIn={0.7}
            fadeOut={0.5}
            followMouse={true}
            mouseInfluence={0.1}
            hoverScale={1.1}
            parallax={0.02}
            clickBurst={false}
          />
        </div>
      </div>
      
      {/* Fluid Cursor Effect Overlay */}
      <FluidCursorEffect 
        containerRef={container}
        lensProps={{
          scale: 0.1,
          ior: 1.15,
          thickness: 5,
          chromaticAberration: 0.1,
          anisotropy: 0.01  
        }} 
      />
      
      {/* Background typographic noise */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none opacity-[0.03] flex items-center justify-center z-0">
        <h1 className="font-heading text-[30vw] whitespace-nowrap text-white leading-none rotate-[-5deg]">HOUZ</h1>
      </div>
    </section>
  );
};

export default Hero;

