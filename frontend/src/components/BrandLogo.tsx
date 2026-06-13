import { Link } from 'react-router-dom';
import { BRAND } from '../lib/brand';

type BrandLogoProps = {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  variant?: 'default' | 'light';
  asLink?: boolean;
  className?: string;
};

const sizeMap = {
  sm: { img: 'h-9 w-9', title: 'text-sm', subtitle: 'text-[9px]', hindi: 'text-[8px]' },
  md: { img: 'h-11 w-11', title: 'text-base', subtitle: 'text-[10px]', hindi: 'text-[9px]' },
  lg: { img: 'h-20 w-20 sm:h-24 sm:w-24', title: 'text-xl sm:text-2xl', subtitle: 'text-xs', hindi: 'text-[10px] sm:text-xs' },
};

export default function BrandLogo({
  size = 'md',
  showText = true,
  variant = 'default',
  asLink = false,
  className = '',
}: BrandLogoProps) {
  const s = sizeMap[size];
  const isLight = variant === 'light';

  const content = (
    <div className={`flex items-center gap-3 group ${className}`}>
      <img
        src={BRAND.logo}
        alt={`${BRAND.name} logo`}
        className={`${s.img} object-contain rounded-full ring-2 ring-brand-blue/20 shadow-md shadow-brand-blue/10 group-hover:scale-105 transition duration-300 shrink-0`}
      />
      {showText && (
        <div className="flex flex-col min-w-0">
          <span
            className={`${s.title} font-extrabold tracking-wider leading-tight ${
              isLight
                ? 'text-white group-hover:text-brand-yellow transition'
                : 'bg-clip-text text-transparent bg-gradient-to-r from-brand-blue to-brand-blue-dark dark:from-brand-blue-light dark:to-brand-blue'
            }`}
          >
            {BRAND.shortName}
          </span>
          <span
            className={`${s.subtitle} font-bold tracking-widest uppercase ${
              isLight ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'
            } -mt-0.5`}
          >
            Charitable Trust · Dhanbad
          </span>
          {size === 'lg' && (
            <span
              className={`${s.hindi} font-medium mt-1 ${
                isLight ? 'text-brand-yellow/90' : 'text-brand-blue dark:text-brand-blue-light'
              }`}
            >
              {BRAND.hindiName}
            </span>
          )}
        </div>
      )}
    </div>
  );

  if (asLink) {
    return (
      <Link to="/" className="w-fit">
        {content}
      </Link>
    );
  }

  return content;
}
