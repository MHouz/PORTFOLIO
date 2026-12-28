import React, { useRef } from 'react';
import { cn } from '../../lib/utils';

/**
 * Lightweight mouse-tracking spotlight + subtle glassmorphism card.
 * Uses CSS custom properties instead of React state to stay 60fps with zero re-renders.
 */
const SpotlightCard = ({
  children,
  className,
  spotlightColor = 'rgba(227, 30, 36, 0.16)',
  as: Component = 'div',
  style,
  onPointerMove,
  ...props
}) => {
  const cardRef = useRef(null);

  const handlePointerMove = (e) => {
    const el = cardRef.current;
    if (el && e.pointerType !== 'touch') {
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
      el.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
    }
    if (onPointerMove) onPointerMove(e);
  };

  return (
    <Component
      ref={cardRef}
      onPointerMove={handlePointerMove}
      style={{ '--spotlight-color': spotlightColor, ...style }}
      className={cn(
        'spotlight-card relative overflow-hidden bg-white/[0.035] backdrop-blur-md border border-white/10 transition-[border-color,transform,box-shadow] duration-300',
        className
      )}
      {...props}
    >
      <span className="spotlight-glow pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300" aria-hidden="true" />
      <div className="relative z-10 h-full">{children}</div>
    </Component>
  );
};

export default SpotlightCard;
