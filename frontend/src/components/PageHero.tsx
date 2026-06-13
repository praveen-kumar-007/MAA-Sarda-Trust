import type { ReactNode } from 'react';
import { BRAND } from '../lib/brand';

type PageHeroProps = {
  label: string;
  title: ReactNode;
  description?: string;
};

export default function PageHero({ label, title, description }: PageHeroProps) {
  return (
    <section className="relative min-h-[50vh] flex items-center justify-center py-24 sm:py-32 bg-slate-950 text-white overflow-hidden select-none">

      {/* ============================================================================
          DYNAMIC BACKGROUND LAYER DECK (Pure CSS Grids & Auras)
         ============================================================================ */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {/* 1. Deep Base Ambient Linear Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 opacity-40" />

        {/* 2. Premium Technical Grid Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_40%,transparent_100%)] opacity-20" />

        {/* 3. Evolved Organic Atmospheric Orbs */}
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] max-w-[600px] bg-gradient-to-tr from-blue-600/10 to-indigo-600/10 rounded-full blur-[120px] animate-[pulse_8s_infinite_alternate]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[45vw] h-[45vw] max-w-[500px] bg-gradient-to-br from-orange-500/10 to-amber-500/10 rounded-full blur-[100px] animate-[pulse_10s_infinite_alternate_2s]" />

        {/* 4. Fine Particle Sheen Layer */}
        <div className="absolute top-1/4 left-1/3 w-2 h-2 bg-amber-400 rounded-full blur-[1px] opacity-40 animate-ping [animation-duration:4s]" />
        <div className="absolute bottom-1/3 right-1/4 w-1.5 h-1.5 bg-blue-400 rounded-full blur-[1px] opacity-30 animate-ping [animation-duration:6s]" />
      </div>

      {/* ============================================================================
          MAIN CONTENT CARD ASSEMBLAGE
         ============================================================================ */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">

        {/* Animated Brand Identity Emblem Housing */}
        <div className="relative inline-block mb-8 group">
          {/* External pulsating light ring aura */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-600 via-purple-600 to-orange-500 blur-md opacity-40 group-hover:opacity-80 group-hover:scale-110 transition-all duration-700 ease-out" />

          <div className="relative bg-slate-900/90 dark:bg-black/80 p-2 rounded-3xl border border-white/10 backdrop-blur-md shadow-2xl group-hover:border-blue-500/40 transition-all duration-500">
            <img
              src={BRAND.logo}
              alt=""
              className="h-20 w-20 sm:h-24 sm:w-24 object-contain rounded-2xl group-hover:scale-105 transition-transform duration-500 ease-out"
              aria-hidden="true"
              onError={(e) => {
                // Prevent layout breakages if local path binding is absent
                e.currentTarget.style.display = 'none';
              }}
            />
          </div>
        </div>

        {/* Section Label / Category Kicker Tag */}
        <div className="flex items-center justify-center gap-2 mb-4 animate-[fadeIn_1s_ease-out]">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400 font-black uppercase tracking-widest text-xs sm:text-sm">
            {label}
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
        </div>

        {/* Hero Main Header Heading Title */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white leading-[1.1] font-sans drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)] animate-[fadeInUp_0.8s_ease-out_none]">
          {title}
        </h1>

        {/* Multi-Stop Structural Premium Accent Bridge Line */}
        <div className="relative w-24 h-[4px] mx-auto mt-8 mb-6 overflow-hidden rounded-full bg-slate-800">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 via-orange-500 to-amber-500 animate-[shimmer_2.5s_infinite]" />
        </div>

        {/* Dynamic Optional Editorial Context Paragraph */}
        {description && (
          <p className="text-slate-300 dark:text-slate-400 mt-6 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed font-normal tracking-wide drop-shadow-sm animate-[fadeInUp_1s_ease-out_0.2s_both]">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}