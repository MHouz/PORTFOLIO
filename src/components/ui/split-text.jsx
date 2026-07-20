import React, { forwardRef } from 'react';

export const SplitText = forwardRef(({ text, className, wordClassName, charClassName }, ref) => {
  const words = text.split(' ');
  return (
    <span ref={ref} className={className} style={{ display: 'inline-block' }}>
      {words.map((word, wordIndex) => (
        <span key={wordIndex} className={wordClassName} style={{ display: 'inline-block', whiteSpace: 'pre' }}>
          {word.split('').map((char, charIndex) => (
            <span key={charIndex} className={`split-char ${charClassName || ''}`} style={{ display: 'inline-block' }}>
              {char}
            </span>
          ))}
          {wordIndex !== words.length - 1 && <span>&nbsp;</span>}
        </span>
      ))}
    </span>
  );
});

SplitText.displayName = 'SplitText';
