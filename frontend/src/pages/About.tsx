import { Heart, Shield, Users, Award } from 'lucide-react';
import sardaDeviImg from '../assets/sarda_devi.png';
import PageHero from '../components/PageHero';

export default function About() {
  return (
    <div className="bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 transition-colors duration-300">

      <PageHero
        label="Our Roots & Inspiration"
        title={<>About MAA SARDA<br />Charitable Trust</>}
      />

      {/* Story Section */}
      <section className="py-20 max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
        <div className="space-y-6">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Spiritual Foundation & Inspiration
          </h2>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed font-light">
            MAA SARDA Charitable Trust, Dhanbad is inspired by Sri Sarada Devi (the Holy Mother), who epitomizes unconditional motherhood, compassion, and silent service. We believe in practical spirituality—serving humanity directly is the highest form of worship.
          </p>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed font-light">
            Established in Dhanbad, Jharkhand, the trust started as a small cohort of dedicated volunteers assisting remote rural and tribal clusters with clean clothing, warm winter blankets, and primary first-aid support. Over time, recognizing structural deficits, we expanded our mandate to regular health initiatives, long-term educational access, and vocational training centers.
          </p>
        </div>

        <div className="relative">
          <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-800 group">
            <img
              src={sardaDeviImg}
              alt="Maa Sarda Trust Devotional Art"
              className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent"></div>
          </div>
        </div>
      </section>

      {/* Trust Principles Cards */}
      <section className="py-20 bg-slate-100/60 dark:bg-slate-800/30 border-y border-slate-150 dark:border-slate-800/30">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-brand-pink font-bold uppercase tracking-widest text-xs">Why Trust Us</span>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white mt-2">
              Our Founding Principles
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-md border border-slate-100 dark:border-slate-700 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
              <div className="w-12 h-12 rounded-xl bg-brand-blue-50 dark:bg-brand-blue-950/60 text-brand-blue dark:text-brand-blue-light flex items-center justify-center mb-6 shadow-sm group-hover:scale-105 transition">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg mb-2 text-slate-900 dark:text-white">Trust Credibility</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-light">
                Registered under the Indian Trusts Act, 1882. We maintain annual audits and issue formal receipts for all public donations, reflecting absolute transparency and responsibility.
              </p>
            </div>
            <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-md border border-slate-100 dark:border-slate-700 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-6 shadow-sm group-hover:scale-105 transition">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg mb-2 text-slate-900 dark:text-white">100% Direct Impact</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-light">
                Our board covers administrative overheads internally. This ensures that every single rupee you contribute goes directly toward program supplies, educational kits, or clinical checkups.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Board of Trustees */}
      <section className="py-20 max-w-6xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-brand-blue dark:text-brand-blue-light font-bold uppercase tracking-widest text-xs">Leadership</span>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white mt-2">
            Our Board of Trustees
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {/* Board Member 1 */}
          <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-md border border-slate-100 dark:border-slate-700 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center group">
            <div className="w-20 h-20 rounded-full bg-brand-gradient flex items-center justify-center text-white text-xl font-extrabold mb-5 shadow-md shadow-brand-blue/20 group-hover:scale-105 transition duration-300">
              <Users className="w-8 h-8" />
            </div>
            <h4 className="font-bold text-lg text-slate-900 dark:text-white">Dr. K. N. Banerjee</h4>
            <p className="text-xs text-brand-blue dark:text-brand-blue-light font-semibold uppercase tracking-wider mt-1">
              President & Managing Trustee
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-4 leading-relaxed font-light">
              A lifelong social worker and educator committed to uplifting rural communities.
            </p>
          </div>

          {/* Board Member 2 */}
          <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-md border border-slate-100 dark:border-slate-700 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center group">
            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-brand-yellow to-brand-pink flex items-center justify-center text-white text-xl font-extrabold mb-5 shadow-md shadow-brand-yellow/20 group-hover:scale-105 transition duration-300">
              <Award className="w-8 h-8" />
            </div>
            <h4 className="font-bold text-lg text-slate-900 dark:text-white">Smt. Rita Sen</h4>
            <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold uppercase tracking-wider mt-1">
              Secretary & Director (Operations)
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-4 leading-relaxed font-light">
              Guiding field operations and ensuring seamless coordination between all project verticals.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}
