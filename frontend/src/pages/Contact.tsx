import React, { useState } from 'react';
import axios from 'axios';
import { Send, MapPin, Mail, Phone, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import PageHero from '../components/PageHero';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      await axios.post('/api/contact', formData);
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 transition-colors duration-300">

      <PageHero
        label="Reach Out"
        title="Contact Us & Connect"
        description="Have queries regarding our operations, audits, volunteer guidelines, or donations? We are just a message away."
      />

      <section className="py-16 max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-start">

          {/* Details & Location */}
          <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-md border border-slate-100 dark:border-slate-700 space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Registered Address</h2>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-blue-50 dark:bg-brand-blue-950/60 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-brand-blue dark:text-brand-blue-light" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-light">
                      MAA SARDA CHARITABLE TRUST,<br />
                      Maa Sarda Bhawan, Bartand,<br />
                      Dhanbad, Jharkhand - 826001, India.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-blue-50 dark:bg-brand-blue-950/60 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-brand-blue dark:text-brand-blue-light" />
                  </div>
                  <a href="mailto:contact@maasardatrust.org" className="text-sm text-slate-600 dark:text-slate-300 hover:text-brand-blue transition font-light">
                    contact@maasardatrust.org
                  </a>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-blue-50 dark:bg-brand-blue-950/60 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-brand-blue dark:text-brand-blue-light" />
                  </div>
                  <a href="tel:+919431123456" className="text-sm text-slate-600 dark:text-slate-300 hover:text-brand-blue transition font-light">
                    +91 94311 23456
                  </a>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-100 dark:border-slate-700 pt-6">
              <div className="flex items-center gap-3 mb-4">
                <Clock className="w-5 h-5 text-brand-blue dark:text-brand-blue-light" />
                <h3 className="font-bold text-slate-900 dark:text-white text-lg">Work Hours</h3>
              </div>
              <div className="space-y-2 text-sm text-slate-500 dark:text-slate-400 font-light">
                <div className="flex justify-between bg-slate-50 dark:bg-slate-900/50 px-4 py-2.5 rounded-lg">
                  <span>Monday - Saturday</span>
                  <span className="font-semibold text-slate-700 dark:text-slate-300">10:00 AM - 05:00 PM</span>
                </div>
                <div className="flex justify-between bg-slate-50 dark:bg-slate-900/50 px-4 py-2.5 rounded-lg">
                  <span>Sunday</span>
                  <span className="font-semibold text-slate-700 dark:text-slate-300">Closed (Field Only)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-md border border-slate-100 dark:border-slate-700">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Drop Us A Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold mb-2 text-slate-700 dark:text-slate-300">Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue outline-none transition dark:text-white text-sm"
                  placeholder="Your Full Name"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2 text-slate-700 dark:text-slate-300">Email Address</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue outline-none transition dark:text-white text-sm"
                  placeholder="name@domain.com"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2 text-slate-700 dark:text-slate-300">Message</label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 outline-none transition dark:text-white text-sm resize-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>

              {status === 'success' && (
                <div className="flex items-center gap-3 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/50 text-emerald-700 dark:text-emerald-300 text-sm font-semibold">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span>Thank you! Your message has been received. We'll get back shortly.</span>
                </div>
              )}
              {status === 'error' && (
                <div className="flex items-center gap-3 p-4 rounded-xl bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/50 text-rose-700 dark:text-rose-300 text-sm font-semibold">
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  <span>An error occurred. Please try again or email us directly.</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full py-3.5 bg-brand-gradient hover:opacity-90 text-white font-bold rounded-xl shadow-md shadow-brand-blue/15 hover:shadow-brand-blue/25 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
              </button>
            </form>
          </div>

        </div>
      </section>

    </div>
  );
}
