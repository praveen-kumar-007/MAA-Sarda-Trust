import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Shield, FileText } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { BRAND } from '../lib/brand';

export default function Footer() {
  return (
    <footer className="bg-brand-blue-950 border-t border-brand-blue-dark/30 text-slate-400 py-16 mt-20 relative overflow-hidden transition-colors duration-300">
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-blue/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-brand-pink/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-4 relative z-10 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-5">
          <BrandLogo variant="light" size="sm" />
          <p className="text-sm text-slate-400 leading-relaxed">
            A registered charitable trust dedicated to serving underprivileged children, women, and elders in Dhanbad, Jharkhand. Guided by the spirit of selfless service.
          </p>
          <p className="text-xs font-devanagari text-brand-yellow/80 leading-relaxed">
            {BRAND.hindiName}
          </p>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-semibold text-slate-300">
            <Shield className="w-3.5 h-3.5 text-brand-yellow" />
            <span>Reg No: {BRAND.regNo}</span>
          </div>
        </div>

        <div>
          <h4 className="font-bold text-white text-base tracking-wide mb-6 relative after:content-[''] after:absolute after:bottom-[-8px] after:left-0 after:w-8 after:h-0.5 after:bg-brand-yellow">
            Quick Links
          </h4>
          <ul className="space-y-3.5 text-sm">
            <li>
              <Link to="/" className="hover:text-white hover:translate-x-1 inline-block transition duration-200">
                Home Page
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-white hover:translate-x-1 inline-block transition duration-200">
                About Our History
              </Link>
            </li>
            <li>
              <Link to="/projects" className="hover:text-white hover:translate-x-1 inline-block transition duration-200">
                Active Projects
              </Link>
            </li>
            <li>
              <Link to="/gallery" className="hover:text-white hover:translate-x-1 inline-block transition duration-200">
                On-Ground Gallery
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-white text-base tracking-wide mb-6 relative after:content-[''] after:absolute after:bottom-[-8px] after:left-0 after:w-8 after:h-0.5 after:bg-brand-yellow">
            Help & Certifications
          </h4>
          <ul className="space-y-3.5 text-sm">
            <li>
              <Link to="/donate" className="hover:text-white hover:translate-x-1 inline-block transition duration-200">
                Donate / Tax Exemption
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-white hover:translate-x-1 inline-block transition duration-200">
                Volunteer / Connect
              </Link>
            </li>
            <li>
              <a
                href="mailto:audit@maasardatrust.org"
                className="inline-flex items-center gap-1.5 hover:text-white hover:translate-x-1 transition duration-200"
              >
                <FileText className="w-3.5 h-3.5 text-brand-blue-light" />
                <span>Annual Audit Docs</span>
              </a>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="font-bold text-white text-base tracking-wide mb-6 relative after:content-[''] after:absolute after:bottom-[-8px] after:left-0 after:w-8 after:h-0.5 after:bg-brand-yellow">
            Contact Desk
          </h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-brand-blue-light shrink-0 mt-1" />
              <span className="leading-relaxed">Maa Sarda Bhawan, Bartand, Dhanbad, Jharkhand - 826001</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-brand-blue-light shrink-0" />
              <a href="mailto:contact@maasardatrust.org" className="hover:text-white transition">
                contact@maasardatrust.org
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-brand-blue-light shrink-0" />
              <a href="tel:+919431123456" className="hover:text-white transition">
                +91 94311 23456
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 border-t border-white/10 mt-12 pt-8 text-center text-xs text-slate-500 flex flex-col sm:flex-row justify-between items-center gap-4 relative z-10">
        <span>© {new Date().getFullYear()} {BRAND.name.toUpperCase()}. All Rights Reserved.</span>
        <div className="flex gap-4">
          <a href="#" className="hover:text-slate-300 transition">Privacy Policy</a>
          <span>•</span>
          <a href="#" className="hover:text-slate-300 transition">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
