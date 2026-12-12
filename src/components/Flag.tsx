import type { Lang } from '../i18n';

// Bandeiras desenhadas em SVG (emoji de bandeira não aparece no Windows)
const Flag = ({ lang, className = 'w-5 h-3.5' }: { lang: Lang; className?: string }) => {
  const common = { className: `${className} rounded-[3px] shrink-0 ring-1 ring-black/10`, 'aria-hidden': true } as const;
  switch (lang) {
    case 'pt':
      return (
        <svg viewBox="0 0 28 20" {...common}>
          <rect width="28" height="20" fill="#009C3B" />
          <path d="M14 2.5 25.5 10 14 17.5 2.5 10z" fill="#FFDF00" />
          <circle cx="14" cy="10" r="4.6" fill="#002776" />
          <path d="M9.6 9.2c3-.9 6.1-.5 8.8 1" stroke="#fff" strokeWidth="1" fill="none" />
        </svg>
      );
    case 'en':
      return (
        <svg viewBox="0 0 60 40" {...common}>
          <rect width="60" height="40" fill="#012169" />
          <path d="M0 0l60 40M60 0 0 40" stroke="#fff" strokeWidth="8" />
          <path d="M0 0l60 40M60 0 0 40" stroke="#C8102E" strokeWidth="3" />
          <path d="M30 0v40M0 20h60" stroke="#fff" strokeWidth="12" />
          <path d="M30 0v40M0 20h60" stroke="#C8102E" strokeWidth="7" />
        </svg>
      );
    case 'es':
      return (
        <svg viewBox="0 0 30 20" {...common}>
          <rect width="30" height="20" fill="#AA151B" />
          <rect y="5" width="30" height="10" fill="#F1BF00" />
        </svg>
      );
    case 'fr':
      return (
        <svg viewBox="0 0 30 20" {...common}>
          <rect width="10" height="20" fill="#002395" />
          <rect x="10" width="10" height="20" fill="#fff" />
          <rect x="20" width="10" height="20" fill="#ED2939" />
        </svg>
      );
  }
};

export default Flag;
