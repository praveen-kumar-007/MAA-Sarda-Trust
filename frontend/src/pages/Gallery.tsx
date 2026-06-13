import { useState } from 'react';
import { X } from 'lucide-react';
import PageHero from '../components/PageHero';
import projectEducation from '../assets/project_education.png';
import projectHealthcare from '../assets/project_healthcare.png';
import projectTailoring from '../assets/project_tailoring.png';
import projectRation from '../assets/project_ration.png';
import sardaDeviImg from '../assets/sarda_devi.png';

const images = [
  { id: 1, title: "Ration Distribution Drive", description: "Serving underprivileged elders in Gobindpur block.", src: projectRation },
  { id: 2, title: "Free Diagnostic Camp", description: "Providing consultations and primary diagnostics.", src: projectHealthcare },
  { id: 3, title: "Sarda Shiksha Remedial Center", description: "Evening coaching program for school-going kids.", src: projectEducation },
  { id: 4, title: "Tailoring Skilling Center", description: "Empowering rural girls with vocational design modules.", src: projectTailoring },
  { id: 5, title: "Devotion & Purpose", description: "Our spiritual foundation guiding compassionate outreach.", src: sardaDeviImg },
  { id: 6, title: "Community Food Drive", description: "Balanced nutrition distributed weekly to vulnerable families.", src: projectRation },
];

export default function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const currentImage = lightbox !== null ? images.find(img => img.id === lightbox) : null;

  return (
    <div className="bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 transition-colors duration-300">

      <PageHero
        label="Visual Updates"
        title="On-Ground Gallery"
        description="A window into our on-field service. Transparency is our commitment to our community and sponsors."
      />

      {/* Gallery Grid */}
      <section className="py-16 max-w-6xl mx-auto px-4">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((image) => (
            <div
              key={image.id}
              className="group overflow-hidden bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
              onClick={() => setLightbox(image.id)}
            >
              <div className="aspect-[4/3] w-full overflow-hidden relative">
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/40 transition-all duration-300 flex items-center justify-center">
                  <span className="text-white font-bold text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                    View Image
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-1">{image.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-light">{image.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {currentImage && (
        <div
          className="fixed inset-0 z-[100] bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-6 right-6 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full p-2 transition z-50"
            onClick={() => setLightbox(null)}
            aria-label="Close lightbox"
          >
            <X className="w-6 h-6" />
          </button>
          <div
            className="max-w-4xl w-full rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={currentImage.src}
              alt={currentImage.title}
              className="w-full max-h-[80vh] object-contain bg-slate-900"
            />
            <div className="bg-slate-900 px-6 py-4 border-t border-slate-800">
              <h3 className="text-white font-bold text-lg">{currentImage.title}</h3>
              <p className="text-slate-400 text-sm font-light mt-1">{currentImage.description}</p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
