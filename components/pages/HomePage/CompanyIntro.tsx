'use client';

import React from 'react';
import { motion } from 'framer-motion';

const CompanyIntro: React.FC = () => {
    return (
        <section className="py-32 bg-slate-950 border-t border-white/5">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                        <h2 className="text-sm font-black text-orange-500 uppercase tracking-[0.4em] mb-4">Verification Partners</h2>
                        <h3 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-8">Trusted Inspection & <br />Quality Assurance Partner.</h3>
                        <p className="text-slate-400 text-lg mb-8 leading-relaxed font-light">
                            ANT delivers independent inspection and quality assurance services that enhance asset integrity, operational safety, and regulatory compliance.
                        </p>
                        <p className="text-slate-400 text-lg mb-10 leading-relaxed font-light">
                            Backed by experienced and certified inspectors, we support projects from fabrication and construction to commissioning, shutdowns, and maintenance activities, serving as a pillar of reliability for EPC contractors across the Middle East.
                        </p>
                        <div className="flex gap-10">
                            <div className="text-center">
                                <p className="text-4xl font-black text-white italic mb-1">100%</p>
                                <p className="text-[10px] font-bold text-orange-500 uppercase tracking-widest">Compliant</p>
                            </div>
                            <div className="text-center">
                                <p className="text-4xl font-black text-white italic mb-1">ASNT</p>
                                <p className="text-[10px] font-bold text-orange-500 uppercase tracking-widest">Level III</p>
                            </div>
                        </div>
                    </motion.div>
                    <div className="relative group">
                        <div className="absolute inset-0 bg-orange-600/20 blur-3xl group-hover:bg-orange-600/30 transition-all"></div>
                        <img src="https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&q=80&w=1200" className="rounded-[3rem] relative z-10 border border-white/10 grayscale contrast-125" alt="Industrial" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CompanyIntro;
