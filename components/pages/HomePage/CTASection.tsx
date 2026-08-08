'use client';

import React from 'react';

interface CTASectionProps {
    setCurrentPage: (page: string) => void;
}

const CTASection: React.FC<CTASectionProps> = ({ setCurrentPage }) => {
    return (
        <section className="py-32 bg-slate-950">
            <div className="max-w-7xl mx-auto px-6">
                <div className="bg-gradient-to-br from-slate-900 to-slate-950 p-16 md:p-24 rounded-[4rem] border border-white/5 text-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-orange-600/5 blur-[120px] pointer-events-none"></div>
                    <h3 className="text-4xl md:text-6xl font-black text-white mb-8">Need Reliable <br /><span className="text-orange-500 italic">Inspection Support?</span></h3>
                    <p className="text-slate-400 max-w-2xl mx-auto text-lg mb-12 font-light leading-relaxed">
                        Partner with Al Noor Tech Inspection Services (ANT) for dependable inspection
                        and QA/QC solutions across the Middle East.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-6 justify-center">
                        <button onClick={() => setCurrentPage('contact')} className="px-16 py-6 bg-white text-slate-950 rounded-2xl font-black uppercase tracking-[0.2em] text-xs hover:bg-orange-600 hover:text-white transition-all shadow-2xl">
                            Get In Touch
                        </button>
                        <button onClick={() => setCurrentPage('contact')} className="px-16 py-6 border border-white/10 rounded-2xl font-black uppercase tracking-[0.2em] text-xs hover:bg-white/5 transition-all">
                            Request a Quote
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CTASection;
