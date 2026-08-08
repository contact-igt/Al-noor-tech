'use client';

import React from 'react';
import PageWrapper from '@/components/layout/PageWrapper';
import { ChevronRight } from 'lucide-react';

const AboutPage: React.FC = () => {
    return (
        <PageWrapper>
            {/* DIV 1 – ABOUT INTRO */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-32 items-center">
                <div>
                    <h2 className="text-5xl md:text-7xl font-black text-white mb-8 uppercase tracking-tighter leading-none">ABOUT <span className="text-orange-500">ANT.</span></h2>
                    <p className="text-slate-300 text-xl font-light leading-relaxed mb-8">
                        Al Noor Tech Inspection Services (ANT) is a Middle East–based Non-Destructive Testing (NDT) and QA/QC inspection company providing independent inspection, testing, and manpower services.
                    </p>
                </div>
                <div className="bg-slate-900 p-10 rounded-[3rem] border border-white/5">
                    <p className="text-slate-400 font-light leading-relaxed italic">
                        "We specialized in serving the oil & gas, petrochemical, power, offshore, and industrial sectors with precision and technical authority."
                    </p>
                </div>
            </div>

            {/* DIV 2 & 3 – WHAT WE DO & EXPERTISE */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-32">
                <div className="p-12 bg-slate-900 rounded-[3rem] border border-white/5">
                    <h3 className="text-2xl font-bold text-white mb-8 uppercase tracking-widest border-b border-white/5 pb-4">What We Do</h3>
                    <p className="text-slate-400 mb-8 font-light leading-relaxed">We provide comprehensive quality assurance services covering all phases of a project lifecycle—from fabrication to maintenance.</p>
                    <div className="flex flex-wrap gap-2">
                        {['Fabrication', 'Construction', 'Commissioning', 'Shutdowns', 'Maintenance'].map(tag => (
                            <span key={tag} className="px-4 py-2 bg-white/5 text-[10px] font-bold uppercase tracking-widest text-slate-300 rounded-full border border-white/5">{tag}</span>
                        ))}
                    </div>
                </div>
                <div className="p-12 bg-slate-900 rounded-[3rem] border border-white/5">
                    <h3 className="text-2xl font-bold text-white mb-8 uppercase tracking-widest border-b border-white/5 pb-4">Our Expertise</h3>
                    <ul className="grid grid-cols-1 gap-3">
                        {[
                            "Conventional & Advanced NDT",
                            "QA/QC Welding & Fabrication",
                            "Coating & Painting Inspection",
                            "Mechanical & Destructive Testing",
                            "Third-Party Inspection (TPI)",
                            "QA/QC Documentation Support",
                            "Leak Testing & Hydro witnessing"
                        ].map(item => (
                            <li key={item} className="text-slate-400 text-sm flex gap-3"><ChevronRight className="text-orange-500 w-4 h-4 shrink-0" /> {item}</li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* DIV 4 & 5 – MANPOWER & COMPLIANCE */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-32">
                <div className="space-y-6">
                    <h3 className="text-4xl font-black text-white uppercase tracking-tighter">Manpower <br />Support</h3>
                    <p className="text-slate-400 leading-relaxed font-light">
                        ANT provides qualified and experienced QC and NDT manpower to support EPC contractors, fabrication yards, and maintenance projects. Available for daily basis, short-term, and long-term requirements.
                    </p>
                </div>
                <div className="p-12 bg-orange-600 rounded-[3rem] text-white">
                    <h3 className="text-2xl font-black mb-6 uppercase tracking-widest">Compliance Standards</h3>
                    <p className="mb-8 opacity-90 text-sm">We operate in full compliance with internationally recognized standards and client specifications.</p>
                    <div className="flex flex-wrap gap-4">
                        {['ASME', 'API', 'AWS', 'ISO', 'ADNOC'].map(item => (
                            <div key={item} className="px-4 py-2 bg-black/10 rounded border border-white/20 font-black text-lg">{item}</div>
                        ))}
                    </div>
                </div>
            </div>

            {/* DIV 7 – VISION & MISSION */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="p-12 border-l-8 border-orange-600 bg-slate-900 rounded-r-[3rem]">
                    <h4 className="text-white font-black uppercase text-xs tracking-widest mb-4">Our Vision</h4>
                    <p className="text-slate-400 italic">"To be a trusted inspection and quality assurance partner across the Middle East."</p>
                </div>
                <div className="p-12 border-l-8 border-slate-700 bg-slate-900 rounded-r-[3rem]">
                    <h4 className="text-white font-black uppercase text-xs tracking-widest mb-4">Our Mission</h4>
                    <p className="text-slate-400 italic">"To deliver reliable inspection and manpower solutions that enhance safety, compliance, and asset integrity."</p>
                </div>
            </div>
        </PageWrapper>
    );
};

export default AboutPage;
