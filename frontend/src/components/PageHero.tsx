import type { ReactNode } from 'react';
import { BRAND } from '../lib/brand';

type PageHeroProps = {
  label: string;
  title: ReactNode;
  description?: string;
};

export default function PageHero({ label, title, description }: PageHeroProps) {
  return (
    <section className="relative py-20 bg-brand-gradient-warm text-white overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-brand-blue-light/10 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-0 left-1/4 w-[300px] h-[300px] bg-brand-pink/10 rounded-full blur-3xl animate-pulse-slow-reverse"></div>
      </div>
      <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
        <img
          src={BRAND.logo}
          alt=""
          className="h-16 w-16 mx-auto object-contain rounded-full ring-2 ring-white/20 shadow-lg mb-6"
          aria-hidden="true"
        />
        <span className="text-brand-yellow font-bold uppercase tracking-widest text-xs">{label}</span>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mt-3 leading-tight">
          {title}
        </h1>
        <div className="h-1 w-16 bg-gradient-to-r from-brand-yellow to-brand-pink mx-auto mt-6 rounded-full"></div>
        {description && (
          <p className="text-slate-300 mt-6 max-w-xl mx-auto leading-relaxed font-light">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
