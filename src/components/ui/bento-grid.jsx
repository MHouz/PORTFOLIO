import React, { useRef } from 'react';
import { cn } from '../../lib/utils';

export const BentoGrid = ({ className, children }) => {
  return (
    <div
      className={cn(
        'grid md:auto-rows-[minmax(22rem,auto)] grid-cols-1 md:grid-cols-3 gap-5 mx-auto',
        className
      )}
    >
      {children}
    </div>
  );
};

export const BentoGridItem = ({ className, title, description, header, icon }) => {
  const cardRef = useRef(null);

  const handlePointerMove = (e) => {
    const el = cardRef.current;
    if (!el || e.pointerType === 'touch') return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      style={{ '--spotlight-color': 'rgba(227, 30, 36, 0.14)' }}
      className={cn(
        'spotlight-card relative row-span-1 rounded-2xl group/bento hover:shadow-[0_18px_45px_rgba(0,0,0,0.45)] transition duration-300 bg-secondary p-4 sm:p-5 justify-between flex flex-col gap-4 overflow-hidden border border-white/15 hover:border-primary/50',
        className
      )}
    >
      <span
        className="spotlight-glow pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300"
        aria-hidden="true"
      />
      <div className="relative z-10 w-full h-48 md:h-52 shrink-0 overflow-hidden rounded-xl bg-neutral-200 flex justify-center items-center">
        {header}
      </div>
      <div className="relative z-10 flex flex-col flex-1 group-hover/bento:translate-x-1 transition duration-200">
        {icon}
        <h4 className="font-heading text-dark mb-2 text-lg leading-snug tracking-[0.01em]">
          {title}
        </h4>
        <div className="font-sans font-normal text-neutral-700 text-sm flex-1 flex flex-col">
          {description}
        </div>
      </div>
    </div>
  );
};
