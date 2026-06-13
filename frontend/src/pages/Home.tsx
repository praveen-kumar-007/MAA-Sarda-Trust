import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Users, Award, ShieldCheck, CheckCircle2, BookOpen, HeartPulse, Sparkles } from 'lucide-react';
import sardaDeviImg from '../assets/sarda_devi.png';
import BrandLogo from '../components/BrandLogo';
import { BRAND } from '../lib/brand';

export default function Home() {
  return (
    <div className="bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-500 overflow-hidden font-sans">

      {/* ============================================================================
          DYNAMIC ENTERPRISE HERO SECTION
         ============================================================================ */}
      <section className="relative py-24 lg:py-36 bg-slate-950 text-white border-b border-slate-900 overflow-hidden">

        {/* Advanced Engineering Background Layout Mesh */}
        <div className="absolute inset-0 pointer-events-none z-0">
          {/* Subtle Technical Canvas Grid */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_40%,transparent_100%)] opacity-25" />

          {/* Chromatic Ambient Atmospheric Orbs */}
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[140px] animate-pulse-slow"></div>
          <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-orange-500/10 rounded-full blur-[160px] animate-pulse-slow-reverse"></div>
        </div>

        <div className="max-w-6xl mx-auto px-4 relative z-10 flex flex-col items-center text-center">

          {/* Hover-Resilient Brand Mark Bracket */}
          <div className="mb-8 transform hover:scale-105 transition-transform duration-500 ease-out animate-[float_4s_ease-in-out_infinite]">
            <BrandLogo size="lg" variant="light" showText={false} className="justify-center" />
          </div>

          {/* Hindi Identity Kicker Pill */}
          <span className="px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest bg-slate-900/80 text-amber-400 border border-amber-500/30 mb-6 inline-flex items-center gap-2 shadow-xl backdrop-blur-md select-none animate-[float_5s_ease-in-out_infinite_0.5s]">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping"></span>
            {BRAND.hindiName}
          </span>

          {/* Main Typography Complex Statement */}
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black tracking-tight max-w-5xl leading-[1.1] mb-3 text-white">
            MAA SARDA SEVA <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-purple-400 to-orange-400">CHARITABLE TRUST</span>
          </h1>

          <p className="text-xs sm:text-sm font-black tracking-[0.3em] text-blue-400 uppercase mb-8 select-none">
            Dhanbad, Jharkhand
          </p>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight max-w-3xl leading-snug mb-8 text-slate-200">
            Empowering Lives,{' '}
            <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-400 to-orange-500 font-black">
              Nurturing Hope
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-orange-500 to-amber-400 rounded-full blur-[1px]" />
            </span>
          </h2>

          <p className="text-base sm:text-xl text-slate-400 max-w-3xl mb-12 leading-relaxed font-normal tracking-wide">
            Dedicated to providing transparent healthcare support, qualitative child education, dry nutrition, and sustainable skilling models for rural Jharkhand.
          </p>

          {/* Core Call to Action Layout Matrix */}
          <div className="flex flex-col sm:flex-row gap-5 justify-center w-full sm:w-auto px-4">
            <Link
              to="/donate"
              className="group px-8 py-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-orange-500 text-white font-black text-sm tracking-wider uppercase rounded-xl shadow-xl hover:shadow-orange-500/20 hover:-translate-y-1 transition-all duration-300 text-center flex items-center justify-center gap-2 relative overflow-hidden"
            >
              <Heart className="w-4 h-4 fill-white/10 group-hover:scale-110 transition-transform duration-300 text-amber-300" />
              <span>Support Our Cause</span>
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite]" />
            </Link>

            <Link
              to="/projects"
              className="group px-8 py-4 bg-slate-900/60 hover:bg-slate-900 text-white font-bold text-sm tracking-wider uppercase rounded-xl border border-slate-800 hover:border-slate-700 transition-all duration-300 transform hover:-translate-y-1 text-center flex items-center justify-center gap-2 backdrop-blur-md shadow-lg"
            >
              <span>Explore Initiatives</span>
              <ArrowRight className="w-4 h-4 text-blue-400 group-hover:translate-x-1.5 transition-transform duration-300" />
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================================================
          METRIC DATA OVERLAY LAYER CARD
         ============================================================================ */}
      <section className="-mt-14 max-w-6xl mx-auto px-4 relative z-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 bg-white dark:bg-slate-900/90 dark:backdrop-blur-xl p-6 sm:p-8 rounded-3xl shadow-2xl border border-slate-200/80 dark:border-slate-800/80">

          <div className="text-center flex flex-col items-center group">
            <div className="p-3.5 rounded-2xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 mb-3 group-hover:scale-110 transition-transform duration-300 border border-blue-100/50 dark:border-blue-900/40">
              <Users className="w-6 h-6" />
            </div>
            <div className="text-2xl sm:text-4xl font-black text-slate-950 dark:text-white tracking-tight mb-1">10,000+</div>
            <div className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-widest">Lives Impacted</div>
          </div>

          <div className="text-center flex flex-col items-center border-l border-slate-100 dark:border-slate-800/80 group">
            <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 text-amber-500 mb-3 group-hover:scale-110 transition-transform duration-300 border border-amber-100/50 dark:border-amber-900/40">
              <Award className="w-6 h-6" />
            </div>
            <div className="text-2xl sm:text-4xl font-black text-slate-950 dark:text-white tracking-tight mb-1">25+</div>
            <div className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-widest">Active Projects</div>
          </div>

          <div className="text-center flex flex-col items-center border-l border-slate-100 dark:border-slate-800/80 group">
            <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 mb-3 group-hover:scale-110 transition-transform duration-300 border border-emerald-100/50 dark:border-emerald-900/40">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div className="text-2xl sm:text-4xl font-black text-slate-950 dark:text-white tracking-tight mb-1">150+</div>
            <div className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-widest">Volunteers</div>
          </div>

          <div className="text-center flex flex-col items-center border-l border-slate-100 dark:border-slate-800/80 group">
            <div className="p-3.5 rounded-2xl bg-purple-50 dark:bg-purple-950/50 text-purple-600 dark:text-purple-400 mb-3 group-hover:scale-110 transition-transform duration-300 border border-purple-100/50 dark:border-purple-900/40">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div className="text-2xl sm:text-4xl font-black text-slate-950 dark:text-white tracking-tight mb-1">100%</div>
            <div className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-widest">Transparency</div>
          </div>

        </div>
      </section>

      {/* ============================================================================
          IDENTITY ROOT / SPIRITUAL INSPIRATION MODULE
         ============================================================================ */}
      <section className="py-28 max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
        <div className="space-y-6">
          <span className="text-blue-600 dark:text-blue-400 font-extrabold uppercase tracking-[0.2em] text-xs">Who We Are</span>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-950 dark:text-white leading-tight">
            Serving Humanity with Motherly Devotion
          </h2>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-base font-normal">
            Inspired by the ideals of Holy Mother Sri Sarada Devi, {BRAND.name} was established to carry out selfless service. Operating out of Dhanbad, Jharkhand, we strive to build access to quality resources for remote rural communities.
          </p>

          <div className="space-y-5 pt-4">
            <div className="flex gap-4 group">
              <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/50 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0 font-black border border-blue-100 dark:border-blue-900/40 shadow-sm select-none">✓</div>
              <div>
                <h4 className="font-extrabold text-slate-950 dark:text-white text-base transition-colors group-hover:text-blue-600 dark:group-hover:text-blue-400">Dedicated Mission</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mt-1">
                  Empowering low-income groups through focused health clinics, academic support initiatives, and micro-skilling loops.
                </p>
              </div>
            </div>

            <div className="flex gap-4 group">
              <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/50 flex items-center justify-center text-amber-500 shrink-0 font-black border border-amber-100 dark:border-amber-900/40 shadow-sm select-none">✓</div>
              <div>
                <h4 className="font-extrabold text-slate-950 dark:text-white text-base transition-colors group-hover:text-amber-500">Long-Term Vision</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mt-1">
                  Building a self-reliant society where basic rights to health, dignity, and learning are guaranteed to all.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Visual Media Framing Stack Layout */}
        <div className="relative">
          {/* Main Visual Frame Background Block */}
          <div className="absolute -inset-2 bg-gradient-to-r from-blue-600 via-purple-600 to-orange-500 rounded-3xl blur-xl opacity-20 dark:opacity-35" />

          <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-900 bg-slate-100 dark:bg-slate-800 relative group z-10">
            <img
              src={sardaDeviImg}
              alt="Maa Sarda Trust Devotional Art representation"
              className="w-full h-full object-cover group-hover:scale-105 transition duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-80" />
            <span className="absolute bottom-5 left-5 text-[10px] font-black text-white uppercase tracking-[0.2em] bg-slate-950/60 backdrop-blur-md px-4 py-1.5 rounded-xl border border-white/10 select-none">
              Inspiration & Roots
            </span>
          </div>

          {/* Floating Verification Badge Element */}
          <div className="absolute -bottom-6 -left-6 bg-white dark:bg-slate-900 p-5 rounded-2xl shadow-2xl border border-slate-150 dark:border-slate-800/80 hidden sm:flex items-center gap-4 z-20 transform hover:scale-102 transition-transform duration-300">
            <div className="w-12 h-12 rounded-xl bg-slate-50 dark:bg-slate-950 p-1 border border-slate-100 dark:border-slate-800 flex items-center justify-center">
              <img src={BRAND.logo} alt="" className="w-full h-full object-contain rounded-lg" aria-hidden="true" />
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Registered Trust No.</p>
              <p className="text-lg font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 mt-1.5 leading-none">{BRAND.regNo}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================================
          THREE-PILLAR PILLARS OF IMPACT AREA
         ============================================================================ */}
      <section className="py-28 bg-slate-100/70 dark:bg-slate-900/40 border-y border-slate-200/60 dark:border-slate-900/60 relative">
        {/* Subtle Decorative Background Blob Accent */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/5 dark:bg-indigo-500/[0.02] rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 font-extrabold uppercase tracking-[0.2em] text-xs">Pillars of Support</span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-950 dark:text-white mt-2">
              Our Core Impact Sectors
            </h2>
            <p className="text-slate-500 dark:text-slate-400 mt-4 leading-relaxed font-normal text-base sm:text-lg">
              We design continuous, target-driven programs to resolve core issues at the grassroot level.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">

            {/* Sector Pillar 1: Education */}
            <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-lg hover:shadow-2xl border border-slate-200/50 dark:border-slate-800/50 hover:-translate-y-1.5 transition-all duration-300 group relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-blue-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-8 shadow-inner border border-blue-100/50 dark:border-blue-900/30 group-hover:scale-105 transition-transform duration-300">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-extrabold mb-4 text-slate-950 dark:text-white">Education For All</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed font-normal">
                Providing local children with textbooks, writing supplies, evening tuition support, and study rooms to reduce dropouts in tribal pockets.
              </p>
            </div>

            {/* Sector Pillar 2: Healthcare */}
            <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-lg hover:shadow-2xl border border-slate-200/50 dark:border-slate-800/50 hover:-translate-y-1.5 transition-all duration-300 group relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-emerald-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-8 shadow-inner border border-emerald-100/50 dark:border-emerald-900/30 group-hover:scale-105 transition-transform duration-300">
                <HeartPulse className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-extrabold mb-4 text-slate-950 dark:text-white">Healthcare & Nutrition</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed font-normal">
                Conducting health screening clinics, supplying free basic medicines, and running weekly balanced food support drives for elderly widows.
              </p>
            </div>

            {/* Sector Pillar 3: Women Empowerment */}
            <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-lg hover:shadow-2xl border border-slate-200/50 dark:border-slate-800/50 hover:-translate-y-1.5 transition-all duration-300 group relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-amber-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              <div className="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-500 flex items-center justify-center mb-8 shadow-inner border border-amber-100/50 dark:border-amber-900/30 group-hover:scale-105 transition-transform duration-300">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-extrabold mb-4 text-slate-950 dark:text-white">Women Empowerment</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed font-normal">
                Enabling self-reliance for village women by setting up vocational modules in tailoring, fabric arts, and general computing skill courses.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ============================================================================
          BOTTOM HIGH-IMPACT CALL TO ACTION HERO SECTION
         ============================================================================ */}
      <section className="py-24 bg-slate-950 text-white text-center relative overflow-hidden border-t border-slate-900">

        {/* Tech Canvas Backdrop Overlay Grid */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-15" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-500/[0.06] rounded-full blur-[140px] animate-pulse-slow"></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-8 animate-[fadeInUp_1s_ease-out]">

          <div className="relative inline-block group">
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600 to-orange-500 blur-md opacity-40 group-hover:opacity-75 transition-opacity duration-300" />
            <div className="relative bg-slate-900 border border-white/10 p-2.5 rounded-full shadow-2xl">
              <img src={BRAND.logo} alt="" className="h-16 w-16 object-contain rounded-full" aria-hidden="true" />
            </div>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight max-w-3xl mx-auto leading-tight">
            Let's Shape a Dignified Future Together
          </h2>

          <p className="text-slate-400 max-w-2xl mx-auto leading-relaxed font-normal text-base sm:text-lg">
            Whether through donation, direct volunteering, or sharing our programs, every single support builds a path of hope.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6 px-4">
            <Link
              to="/donate"
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white font-black text-xs tracking-widest uppercase rounded-xl shadow-xl transition duration-300 relative overflow-hidden group"
            >
              <span className="relative z-10">Donate Today</span>
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite]" />
            </Link>

            <Link
              to="/contact"
              className="px-8 py-4 bg-slate-900 text-white font-bold text-xs tracking-widest uppercase rounded-xl border border-slate-800 hover:border-slate-700 hover:bg-slate-800 transition duration-300 shadow-md"
            >
              Become a Volunteer
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}