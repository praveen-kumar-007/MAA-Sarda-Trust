import { Link } from 'react-router-dom';
import { useState } from 'react';
import { BookOpen, HeartPulse, Scissors, Wheat, ArrowRight } from 'lucide-react';
import PageHero from '../components/PageHero';
import projectEducation from '../assets/project_education.png';
import projectHealthcare from '../assets/project_healthcare.png';
import projectTailoring from '../assets/project_tailoring.png';
import projectRation from '../assets/project_ration.png';

const projects = [
  {
    id: 1,
    title: "Sarda Shiksha Abhiyan",
    category: "Education",
    description: "Providing quality learning kits, notebooks, school bags, and primary tuition centers for tribal villages in Gobindpur and Tundi blocks of Dhanbad.",
    status: "Active",
    icon: BookOpen,
    color: "sky",
    image: projectEducation,
  },
  {
    id: 2,
    title: "Niramoy Health Camps",
    category: "Healthcare",
    description: "Organizing weekend mobile clinics with free diagnostics, blood checkups, and necessary medicines to low-income settlements.",
    status: "Active",
    icon: HeartPulse,
    color: "emerald",
    image: projectHealthcare,
  },
  {
    id: 3,
    title: "Swabalamban Women's Guild",
    category: "Livelihood",
    description: "Imparting tailoring courses, tailoring machines, and handmade soap creation training to rural women to build independent livelihoods.",
    status: "Ongoing",
    icon: Scissors,
    color: "amber",
    image: projectTailoring,
  },
  {
    id: 4,
    title: "Amrit Aahar Ration Drive",
    category: "Nutrition",
    description: "Distributing balanced weekly dry ration packs (pulses, rice, essential oils, soy chunks) to destitute widows and vulnerable elders.",
    status: "Ongoing",
    icon: Wheat,
    color: "rose",
    image: projectRation,
  }
];

const categories = ['All', ...new Set(projects.map(p => p.category))];

const colorMap: Record<string, { bg: string; text: string; badge: string; iconBg: string }> = {
  sky: { bg: 'bg-brand-blue-50 dark:bg-brand-blue-950/60', text: 'text-brand-blue dark:text-brand-blue-light', badge: 'bg-brand-blue/10 dark:bg-brand-blue/20 text-brand-blue dark:text-brand-blue-light', iconBg: 'bg-brand-blue-50 dark:bg-brand-blue-950/60' },
  emerald: { bg: 'bg-emerald-50 dark:bg-emerald-950/60', text: 'text-emerald-600 dark:text-emerald-400', badge: 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300', iconBg: 'bg-emerald-50 dark:bg-emerald-950/60' },
  amber: { bg: 'bg-amber-50 dark:bg-amber-950/60', text: 'text-amber-600 dark:text-amber-400', badge: 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300', iconBg: 'bg-amber-50 dark:bg-amber-950/60' },
  rose: { bg: 'bg-rose-50 dark:bg-rose-950/60', text: 'text-rose-600 dark:text-rose-400', badge: 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300', iconBg: 'bg-rose-50 dark:bg-rose-950/60' },
};

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const filtered = filter === 'All' ? projects : projects.filter(p => p.category === filter);

  return (
    <div className="bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 transition-colors duration-300">

      <PageHero
        label="Our Initiatives"
        title="Projects & Operations"
        description="Explore our continuous on-ground projects aiming to build equity, access, and self-reliance in Dhanbad's underserved blocks."
      />

      {/* Category Filter */}
      <section className="max-w-6xl mx-auto px-4 -mt-6 relative z-20">
        <div className="flex flex-wrap gap-3 justify-center bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-800">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                filter === cat
                  ? 'bg-brand-blue text-white shadow-md shadow-brand-blue/20'
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8">
          {filtered.map((project) => {
            const Icon = project.icon;
            const colors = colorMap[project.color];
            return (
              <div key={project.id} className="bg-white dark:bg-slate-800 rounded-2xl shadow-md border border-slate-100 dark:border-slate-700 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col">
                {/* Project Image */}
                <div className="aspect-[16/9] overflow-hidden relative">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent"></div>
                  <span className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold ${colors.badge}`}>
                    {project.category}
                  </span>
                </div>

                {/* Project Content */}
                <div className="p-8 flex flex-col flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-10 h-10 rounded-xl ${colors.iconBg} ${colors.text} flex items-center justify-center shadow-sm`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">{project.title}</h3>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-light mb-6 flex-1">
                    {project.description}
                  </p>
                  <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-700 pt-4">
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Status: <strong className="text-emerald-600 dark:text-emerald-400">{project.status}</strong>
                    </span>
                    <Link to="/donate" className="inline-flex items-center gap-1 text-sm font-bold text-brand-blue dark:text-brand-blue-light hover:text-brand-blue-dark transition group/link">
                      <span>Support</span>
                      <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
}
