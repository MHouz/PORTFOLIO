import React, { useEffect, useRef, useState } from 'react';
import { Download, ChevronDown, ChevronUp, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';

const CV_OPTIONS = [
  {
    code: 'FR',
    label: 'Français',
    subtitle: 'Version française (PDF)',
    href: '/assets/aistudio/CV_Mohamed_Houz_FR__1__8842c5fd.pdf',
    filename: 'CV_Mohamed_Houz_FR.pdf',
  },
  {
    code: 'EN',
    label: 'English',
    subtitle: 'English version (PDF)',
    href: '/assets/aistudio/Mohamed_Houz_CV__2__d3a64464.pdf',
    filename: 'Mohamed_Houz_CV_EN.pdf',
  },
];

const DownloadCVButton = ({
  compact = false,
  floating = false,
  align = 'left',
  direction = 'down',
}) => {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    if (open) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const effectiveDirection = floating ? 'up' : direction;
  const effectiveAlign = floating ? 'right' : align;

  const menuPositionClass = `${
    effectiveDirection === 'up' ? 'bottom-full mb-3' : 'top-full mt-3'
  } ${effectiveAlign === 'right' ? 'right-0' : 'left-0'}`;

  const ChevronIcon = effectiveDirection === 'up' ? ChevronUp : ChevronDown;

  const triggerClassName = floating
    ? 'rounded-full border border-white/25 bg-primary/90 backdrop-blur-xl text-white hover:bg-primary px-5 h-12 font-bold uppercase tracking-wider text-xs cursor-pointer shadow-[0_12px_36px_rgba(227,30,36,0.45)] active:scale-95'
    : compact
    ? 'rounded-full border border-white/15 bg-white/[0.06] backdrop-blur-md text-white hover:bg-primary hover:border-primary hover:text-white px-4 h-9 font-bold uppercase tracking-wider text-[11px] cursor-pointer'
    : 'rounded-full border border-white/20 bg-white/[0.08] backdrop-blur-md text-white hover:bg-primary hover:border-primary hover:text-white px-7 py-4 h-auto font-bold uppercase tracking-wider text-sm cursor-pointer shadow-lg';

  return (
    <div
      ref={wrapperRef}
      className={
        floating
          ? 'fixed bottom-5 right-5 z-40 md:hidden'
          : 'relative inline-block'
      }
    >
      <Button
        type="button"
        variant="default"
        size={floating ? 'lg' : compact ? 'sm' : 'lg'}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Download CV (choose French or English)"
        onClick={() => setOpen((prev) => !prev)}
        className={triggerClassName}
      >
        <Download className="size-4" />
        <span>{floating ? 'CV' : 'Download CV'}</span>
        <ChevronIcon
          className={`size-4 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </Button>

      {open && (
        <div
          role="menu"
          aria-label="Choose CV language"
          className={`absolute ${menuPositionClass} w-64 rounded-2xl bg-dark/90 backdrop-blur-xl border border-white/15 shadow-[0_18px_48px_rgba(0,0,0,0.65)] p-2 z-50`}
        >
          <div className="px-3 py-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">
            Select CV Language
          </div>
          {CV_OPTIONS.map((option) => (
            <a
              key={option.code}
              href={option.href}
              download={option.filename}
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-left hover:bg-primary/20 transition-colors group"
            >
              <span className="w-9 h-9 rounded-lg bg-white/10 border border-white/15 group-hover:bg-primary group-hover:border-primary flex items-center justify-center text-xs font-heading text-white transition-colors shrink-0">
                {option.code}
              </span>
              <span className="flex flex-col min-w-0 flex-1 gap-0.5">
                <span className="text-sm font-bold text-white group-hover:text-primary transition-colors leading-tight">
                  {option.label}
                </span>
                <span className="text-xs text-gray-400 truncate leading-tight">
                  {option.subtitle}
                </span>
              </span>
              <FileText className="size-4 text-gray-400 group-hover:text-primary transition-colors shrink-0" />
            </a>
          ))}
        </div>
      )}
    </div>
  );
};

export default DownloadCVButton;
