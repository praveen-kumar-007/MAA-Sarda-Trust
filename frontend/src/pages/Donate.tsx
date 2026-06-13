import { useState } from 'react';
import { Copy, Check, Shield, FileCheck, Receipt, CreditCard, IndianRupee, Building2 } from 'lucide-react';
import PageHero from '../components/PageHero';

export default function Donate() {
  const [copied, setCopied] = useState(false);

  const bankDetails = {
    bankName: "State Bank of India",
    accountName: "MAA SARDA CHARITABLE TRUST",
    accountNumber: "40123456789",
    ifscCode: "SBIN0001234",
    branch: "Dhanbad Main Branch"
  };

  const handleCopy = () => {
    const text = `Account Name: ${bankDetails.accountName}\nAccount Number: ${bankDetails.accountNumber}\nIFSC Code: ${bankDetails.ifscCode}\nBank: ${bankDetails.bankName}\nBranch: ${bankDetails.branch}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 transition-colors duration-300">

      <PageHero
        label="Empower Our Work"
        title="Support Our Mission"
        description="Your generous contribution flows directly into procuring textbooks, medicine batches, ration packs, and machinery for our skill programs."
      />

      <section className="py-16 max-w-5xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 items-start">

          {/* Trust Certifications */}
          <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-md border border-slate-100 dark:border-slate-700 space-y-6">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Tax Exemptions & Trust Info</h2>

            <div className="space-y-4">
              <div className="flex gap-4 p-5 rounded-xl bg-brand-blue-50 dark:bg-brand-blue-950/30 border border-brand-blue/10 dark:border-brand-blue/20 group hover:shadow-md transition">
                <div className="w-10 h-10 rounded-xl bg-brand-blue/10 dark:bg-brand-blue/20 flex items-center justify-center shrink-0">
                  <Shield className="w-5 h-5 text-brand-blue dark:text-brand-blue-light" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm">Section 80G Compliant</h4>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-light">
                    All financial donations qualify for deductions under Section 80G of the Income Tax Act.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-5 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-900/50 group hover:shadow-md transition">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center shrink-0">
                  <FileCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm">12A Registration Active</h4>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-light">
                    Formally registered as a tax-exempt charitable trust entity by the Income Tax Department.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-5 rounded-xl bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800 group hover:shadow-md transition">
                <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0">
                  <Receipt className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm">Receipt Policy</h4>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-light">
                    Receipts are dispatched via email or WhatsApp within 48 hours of bank clearance.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bank Transfer Details */}
          <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-md border border-slate-100 dark:border-slate-700">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-gradient flex items-center justify-center text-white shadow-md shadow-brand-blue/15">
                  <CreditCard className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Direct Bank Transfer</h2>
              </div>
              <button
                onClick={handleCopy}
                className={`inline-flex items-center gap-1.5 text-xs px-4 py-2 rounded-xl font-semibold transition-all duration-300 ${
                  copied
                    ? 'bg-emerald-100 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300'
                    : 'bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300'
                }`}
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? "Copied!" : "Copy All"}</span>
              </button>
            </div>

            <div className="space-y-5 border-t border-slate-100 dark:border-slate-700 pt-6">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-slate-50 dark:bg-slate-700 flex items-center justify-center">
                  <Building2 className="w-4 h-4 text-slate-500" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block uppercase tracking-wider font-semibold">Account Name</span>
                  <span className="font-bold text-slate-900 dark:text-white text-sm">{bankDetails.accountName}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-slate-50 dark:bg-slate-700 flex items-center justify-center">
                  <IndianRupee className="w-4 h-4 text-slate-500" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block uppercase tracking-wider font-semibold">Account Number</span>
                  <span className="font-mono font-bold text-slate-900 dark:text-white text-sm tracking-wider">{bankDetails.accountNumber}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-slate-50 dark:bg-slate-700 flex items-center justify-center text-xs font-bold text-slate-500">
                  IF
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block uppercase tracking-wider font-semibold">IFSC Code</span>
                  <span className="font-mono font-bold text-slate-900 dark:text-white text-sm tracking-widest">{bankDetails.ifscCode}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-slate-50 dark:bg-slate-700 flex items-center justify-center">
                  <Building2 className="w-4 h-4 text-slate-500" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block uppercase tracking-wider font-semibold">Bank / Branch</span>
                  <span className="font-semibold text-slate-900 dark:text-white text-sm">{bankDetails.bankName} — {bankDetails.branch}</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
