import React from 'react';
import { useParams, useLocation } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import Breadcrumbs from '../components/common/Breadcrumbs';
import Sidebar from '../components/common/Sidebar';
import { motion } from 'motion/react';
import { Info, AlertTriangle, FileCheck } from 'lucide-react';

const ContentPage: React.FC = () => {
  const { category, subcategory } = useParams();
  const location = useLocation();
  
  const title = subcategory 
    ? subcategory.charAt(0).toUpperCase() + subcategory.slice(1).replace(/-/g, ' ')
    : category 
      ? category.charAt(0).toUpperCase() + category.slice(1).replace(/-/g, ' ')
      : 'Content Page';

  return (
    <Layout>
      <Breadcrumbs />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar */}
          <Sidebar />

          {/* Main Content Area */}
          <motion.div 
            key={location.pathname}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="flex-grow"
          >
            <h1 className="text-4xl font-bold text-trust-blue mb-8 border-b border-slate-100 pb-6">{title}</h1>
            
            <div className="prose prose-slate max-w-none">
              <section className="mb-10">
                <h2 className="text-2xl font-bold text-trust-blue mb-4">Introduction</h2>
                <p className="text-slate-600 leading-relaxed mb-4">
                  Welcome to the {title} section. This page provides official guidance and application procedures for your specific situation. 
                  Please read the following requirements carefully before starting your application process.
                </p>
                <div className="bg-sky-blue/5 border-l-4 border-sky-blue p-6 my-8 rounded-r-lg">
                  <div className="flex gap-4">
                    <Info className="text-sky-blue flex-shrink-0" size={24} />
                    <div>
                      <h4 className="font-bold text-trust-blue text-sm uppercase tracking-wide mb-1">New Policy Update</h4>
                      <p className="text-sm text-slate-600">As of October 2025, processing fees have been adjusted for all applications in this category. Refer to the fee schedule below.</p>
                    </div>
                  </div>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-trust-blue mb-4">Core Requirements</h2>
                <p className="text-slate-600 leading-relaxed mb-6"> To qualify for an extension or a new permit under this category, you must fulfill the following criteria:</p>
                
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 list-none p-0">
                  <li className="flex items-start gap-3 bg-white border border-slate-100 p-4 rounded-lg shadow-sm">
                    <FileCheck className="text-green-500 flex-shrink-0 mt-0.5" size={18} />
                    <span className="text-sm text-slate-700 font-medium whitespace-pre-wrap">Valid identity documents (passport or ID card)</span>
                  </li>
                  <li className="flex items-start gap-3 bg-white border border-slate-100 p-4 rounded-lg shadow-sm">
                    <FileCheck className="text-green-500 flex-shrink-0 mt-0.5" size={18} />
                    <span className="text-sm text-slate-700 font-medium whitespace-pre-wrap">Proof of financial self-sufficiency</span>
                  </li>
                  <li className="flex items-start gap-3 bg-white border border-slate-100 p-4 rounded-lg shadow-sm">
                    <FileCheck className="text-green-500 flex-shrink-0 mt-0.5" size={18} />
                    <span className="text-sm text-slate-700 font-medium whitespace-pre-wrap">Clean criminal record certificate</span>
                  </li>
                  <li className="flex items-start gap-3 bg-white border border-slate-100 p-4 rounded-lg shadow-sm">
                    <FileCheck className="text-green-500 flex-shrink-0 mt-0.5" size={18} />
                    <span className="text-sm text-slate-700 font-medium whitespace-pre-wrap">Formal application fee payment</span>
                  </li>
                </ul>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-trust-blue mb-4">Processing Steps</h2>
                <div className="space-y-6 relative before:absolute before:left-[17px] before:top-2 before:bottom-2 before:w-px before:bg-slate-200">
                  {[
                    { step: '01', title: 'Preparation', desc: 'Gather all required documents in digital format (PDF).' },
                    { step: '02', title: 'Fee Payment', desc: 'Pay the non-refundable processing fee via the secure payment gateway.' },
                    { step: '03', title: 'Submission', desc: 'Complete the online application form and upload your attachments.' },
                    { step: '04', title: 'Biometrics', desc: 'Book an appointment to record your biometric data if required.' },
                  ].map((item) => (
                    <div key={item.step} className="flex gap-6 relative">
                      <div className="w-9 h-9 rounded-full bg-white border-2 border-trust-blue flex items-center justify-center text-xs font-bold text-trust-blue z-10">
                        {item.step}
                      </div>
                      <div>
                        <h4 className="font-bold text-trust-blue mb-1">{item.title}</h4>
                        <p className="text-sm text-slate-500">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="bg-urgent-red/5 border-2 border-urgent-red/20 p-8 rounded-xl">
                <div className="flex gap-5">
                  <AlertTriangle className="text-urgent-red flex-shrink-0" size={32} />
                  <div>
                    <h3 className="text-xl font-bold text-urgent-red mb-2">Important Warning</h3>
                    <p className="text-sm text-slate-700 leading-relaxed mb-4">
                      Submitting false information or fraudulent documents will result in an immediate rejection and a potential ban from entering the territory for up to 5 years.
                    </p>
                    <button className="bg-urgent-red text-white px-6 py-2 rounded font-bold text-sm hover:bg-opacity-90 transition-all">
                      Report Fraud
                    </button>
                  </div>
                </div>
              </section>
            </div>

            {/* CTA section */}
            <div className="mt-16 pt-10 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-8">
              <div>
                <h4 className="text-lg font-bold text-trust-blue">Ready to begin?</h4>
                <p className="text-slate-500 text-sm">Estimated time to complete: 35 minutes.</p>
              </div>
              <button className="bg-trust-blue text-white px-10 py-4 rounded-md font-bold hover:bg-opacity-90 shadow-lg transition-all flex items-center gap-2">
                Start Online Application
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default ContentPage;
