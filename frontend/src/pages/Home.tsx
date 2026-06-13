import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Users, Award, ShieldCheck, CheckCircle2, BookOpen, HeartPulse, Sparkles } from 'lucide-react';
import sardaDeviImg from '../assets/sarda_devi.png';
import BrandLogo from '../components/BrandLogo';
import { BRAND } from '../lib/brand';

export default function Home() {
  return (
    <div className="bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 transition-colors duration-300 overflow-hidden">
      
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 bg-brand-gradient-warm text-white border-b border-brand-blue-dark">
        
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-brand-blue-light/10 rounded-full blur-3xl animate-pulse-slow"></div>
          <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-brand-pink/10 rounded-full blur-3xl animate-pulse-slow-reverse"></div>
        </div>

        <div className="max-w-6xl mx-auto px-4 relative z-10 flex flex-col items-center text-center">
          <div className="mb-8">
            <BrandLogo size="lg" variant="light" showText={false} className="justify-center" />
          </div>

          <span className="px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/10 text-brand-yellow border border-brand-yellow/30 mb-6 inline-flex items-center gap-2 font-devanagari">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-yellow animate-ping"></span>
            {BRAND.hindiName}
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight max-w-4xl leading-[1.15] mb-4 font-sans">
            {BRAND.shortName} CHARITABLE TRUST
          </h1>
          <p className="text-sm sm:text-base font-semibold tracking-widest text-brand-yellow uppercase mb-8">
            Dhanbad, Jharkhand
          </p>
          
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight max-w-3xl leading-snug mb-8">
            Empowering Lives,{' '}
            <span className="text-brand-gradient text-glow-brand">
              Nurturing Hope
            </span>
          </h2>

          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mb-12 leading-relaxed font-light">
            Dedicated to providing transparent healthcare support, qualitative child education, dry nutrition, and sustainable skilling models for rural Jharkhand.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 justify-center w-full sm:w-auto">
            <Link
              to="/donate"
              className="group px-8 py-4 bg-brand-yellow hover:bg-brand-yellow-light text-brand-blue-950 font-bold rounded-xl shadow-lg shadow-brand-yellow/20 hover:shadow-brand-yellow/30 transition-all duration-300 transform hover:-translate-y-0.5 text-center flex items-center justify-center gap-2"
            >
              <Heart className="w-5 h-5 fill-brand-pink/20 group-hover:scale-110 transition" />
              <span>Support Our Cause</span>
            </Link>
            <Link
              to="/projects"
              className="group px-8 py-4 bg-white/10 hover:bg-white/15 text-white font-semibold rounded-xl border border-white/30 hover:border-white/50 transition-all duration-300 transform hover:-translate-y-0.5 text-center flex items-center justify-center gap-2 backdrop-blur-sm"
            >
              <span>Explore Initiatives</span>
              <ArrowRight className="w-4 h-4 text-brand-yellow group-hover:translate-x-1 transition" />
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Stats Counter Card */}
      <section className="-mt-12 max-w-5xl mx-auto px-4 relative z-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 bg-white dark:bg-slate-800/90 dark:backdrop-blur-md p-8 rounded-2xl shadow-xl border border-brand-blue/10 dark:border-slate-800/80">
          <div className="text-center flex flex-col items-center">
            <div className="p-2.5 rounded-xl bg-brand-blue-50 dark:bg-brand-blue-950/50 text-brand-blue dark:text-brand-blue-light mb-3">
              <Users className="w-6 h-6" />
            </div>
            <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-1">10,000+</div>
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Lives Impacted</div>
          </div>
          
          <div className="text-center flex flex-col items-center border-l border-slate-100 dark:border-slate-700/60">
            <div className="p-2.5 rounded-xl bg-brand-yellow/10 dark:bg-brand-yellow/5 text-brand-yellow mb-3">
              <Award className="w-6 h-6" />
            </div>
            <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-1">25+</div>
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Active Projects</div>
          </div>

          <div className="text-center flex flex-col items-center border-l border-slate-100 dark:border-slate-700/60">
            <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 mb-3">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-1">150+</div>
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Volunteers</div>
          </div>

          <div className="text-center flex flex-col items-center border-l border-slate-100 dark:border-slate-700/60">
            <div className="p-2.5 rounded-xl bg-brand-pink/10 dark:bg-brand-pink/5 text-brand-pink mb-3">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-1">100%</div>
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Transparency</div>
          </div>
        </div>
      </section>

      {/* Vision and Origin Section */}
      <section className="py-24 max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
        <div className="space-y-6">
          <span className="text-brand-blue dark:text-brand-blue-light font-bold uppercase tracking-widest text-xs">Who We Are</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Serving Humanity with Motherly Devotion
          </h2>
          <p className="text-slate-650 dark:text-slate-300 leading-relaxed text-base font-light">
            Inspired by the ideals of Holy Mother Sri Sarada Devi, {BRAND.name} was established to carry out selfless service. Operating out of Dhanbad, Jharkhand, we strive to build access to quality resources for remote rural communities.
          </p>
          
          <div className="space-y-5 pt-2">
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-brand-blue-50 dark:bg-brand-blue-950/50 flex items-center justify-center text-brand-blue dark:text-brand-blue-light shrink-0 mt-0.5 font-bold">✓</div>
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white text-base">Dedicated Mission</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mt-1">
                  Empowering low-income groups through focused health clinics, academic support initiatives, and micro-skilling loops.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-brand-yellow/10 dark:bg-brand-yellow/5 flex items-center justify-center text-brand-yellow shrink-0 mt-0.5 font-bold">✓</div>
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white text-base">Long-Term Vision</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mt-1">
                  Building a self-reliant society where basic rights to health, dignity, and learning are guaranteed to all.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-800 bg-slate-100 dark:bg-slate-800 relative group">
            <img
              src={sardaDeviImg}
              alt="Maa Sarda Trust Devotional Art representation"
              className="w-full h-full object-cover group-hover:scale-103 transition duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-blue-950/70 via-transparent to-transparent"></div>
            <span className="absolute bottom-4 left-4 text-xs font-semibold text-white/90 uppercase tracking-widest bg-brand-blue-950/60 backdrop-blur-md px-3 py-1 rounded-full">
              Inspiration & Roots
            </span>
          </div>
          
          <div className="absolute -bottom-6 -left-6 bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-xl border border-brand-blue/10 dark:border-slate-700 hidden sm:flex items-center gap-4">
            <img src={BRAND.logo} alt="" className="h-14 w-14 object-contain rounded-full" aria-hidden="true" />
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Registered Entity No.</p>
              <p className="text-xl font-black text-slate-900 dark:text-white mt-1">{BRAND.regNo}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars of Impact Section */}
      <section className="py-24 bg-slate-100/60 dark:bg-slate-850/40 border-y border-slate-150 dark:border-slate-800/30">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <span className="text-brand-pink font-bold uppercase tracking-widest text-xs">Pillars of Support</span>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white mt-2">
              Our Core Impact Sectors
            </h2>
            <p className="text-slate-500 dark:text-slate-400 mt-4 leading-relaxed font-light">
              We design continuous, target-driven programs to resolve core issues at the grassroot level.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-md border border-slate-100 dark:border-slate-750 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
              <div className="w-12 h-12 rounded-xl bg-brand-blue-50 dark:bg-brand-blue-950/60 text-brand-blue dark:text-brand-blue-light flex items-center justify-center mb-8 shadow-sm group-hover:scale-105 transition">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-slate-900 dark:text-white">Education For All</h3>
              <p className="text-slate-655 dark:text-slate-350 text-sm leading-relaxed font-light">
                Providing local children with textbooks, writing supplies, evening tuition support, and study rooms to reduce dropouts in tribal pockets.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-md border border-slate-100 dark:border-slate-750 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-8 shadow-sm group-hover:scale-105 transition">
                <HeartPulse className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-slate-900 dark:text-white">Healthcare & Nutrition</h3>
              <p className="text-slate-655 dark:text-slate-350 text-sm leading-relaxed font-light">
                Conducting health screening clinics, supplying free basic medicines, and running weekly balanced food support drives for elderly widows.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-md border border-slate-100 dark:border-slate-750 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
              <div className="w-12 h-12 rounded-xl bg-brand-yellow/10 dark:bg-brand-yellow/5 text-brand-yellow flex items-center justify-center mb-8 shadow-sm group-hover:scale-105 transition">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-slate-900 dark:text-white">Women Empowerment</h3>
              <p className="text-slate-655 dark:text-slate-350 text-sm leading-relaxed font-light">
                Enabling self-reliance for village women by setting up vocational modules in tailoring, fabric arts, and general computing skill courses.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call To Action Section */}
      <section className="py-24 bg-brand-gradient-warm text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-yellow/10 rounded-full blur-3xl animate-pulse-slow"></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-8">
          <img src={BRAND.logo} alt="" className="h-20 w-20 mx-auto object-contain rounded-full ring-4 ring-white/20 shadow-xl" aria-hidden="true" />
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Let's Shape a Dignified Future Together
          </h2>
          <p className="text-slate-300 max-w-xl mx-auto leading-relaxed font-light text-base sm:text-lg">
            Whether through donation, direct volunteering, or sharing our programs, every single support builds a path of hope.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link
              to="/donate"
              className="px-8 py-3.5 bg-brand-yellow text-brand-blue-950 font-bold rounded-xl shadow-lg hover:bg-brand-yellow-light transition duration-300"
            >
              Donate Today
            </Link>
            <Link
              to="/contact"
              className="px-8 py-3.5 bg-transparent border border-white/40 hover:border-white text-white font-bold rounded-xl hover:bg-white/10 transition duration-300"
            >
              Become a Volunteer
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
