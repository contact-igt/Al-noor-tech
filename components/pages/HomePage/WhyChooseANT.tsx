'use client';

import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const WhyChooseANT: React.FC = () => {
    const benefits = [
        { title: "Certified Professionals", desc: "Inspectors hold valid ASNT, PCN, and CSWIP credentials." },
        { title: "Global Compliance", desc: "Rigid adherence to international codes and ADNOC standards." },
        { title: "Fast Mobilization", desc: "Regional readiness for 24-48 hour team deployment." },
        { title: "Clear Documentation", desc: "Digital reporting for immediate verification and archival." },
        { title: "Flexible Manpower", desc: "Scale resources up or down based on shutdown intensity." },
        { title: "Safety Focused", desc: "Zero-compromise approach to site integrity and safety." }
    ];

    return (
        <section className="py-32 bg-slate-950">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
                    <div>
                        <h2 className="text-sm font-black text-orange-500 uppercase tracking-[0.4em] mb-4">The Advantage</h2>
                        <h3 className="text-4xl md:text-5xl font-bold text-white mb-10 leading-tight">Why Al Noor Tech <br />Inspection Services?</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {benefits.map((item, i) => (
                                <div key={i} className="space-y-2">
                                    <h4 className="text-white font-bold flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-orange-500" /> {item.title}</h4>
                                    <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="relative p-12 bg-slate-900 rounded-[3rem] border border-white/5">
                        <h4 className="text-2xl font-bold text-white mb-6 uppercase tracking-tight italic">Technical Benchmark</h4>
                        <p className="text-slate-400 font-light italic text-lg leading-relaxed">
                            "Quality, safety, and integrity are the foundation of our operations. We focus on timely inspections and practical recommendations that help clients minimize risk and maintain long-term reliability."
                        </p>
                        <div className="mt-8 pt-8 border-t border-white/10 flex justify-between">
                            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-orange-500">Abu Dhabi HQ</span>
                            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-orange-500">Since 2026</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseANT;
