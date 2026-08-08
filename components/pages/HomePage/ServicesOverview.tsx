'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
    ShieldCheck,
    Layers,
    PaintBucket,
    Users,
    ArrowRight,
    FlaskConical
} from 'lucide-react';

interface ServicesOverviewProps {
    setCurrentPage: (page: string) => void;
}

const ServicesOverview: React.FC<ServicesOverviewProps> = ({ setCurrentPage }) => {
    const services = [
        { id: 'ndt', title: "NDT Inspection Services", icon: ShieldCheck, desc: "Conventional and advanced non-destructive testing to detect defects and ensure structural integrity." },
        { id: 'mechanical', title: "Mechanical & Destructive", icon: FlaskConical, desc: "Material and mechanical testing to verify strength, ductility, toughness, and performance." },
        { id: 'qaqc', title: "QA/QC Welding & Fabrication", icon: Layers, desc: "End-to-end inspection ensuring welding, fabrication, and mechanical compliance." },
        { id: 'coating', title: "Coating & Painting", icon: PaintBucket, desc: "Inspection of surface preparation, application, and corrosion protection systems." },
        { id: 'manpower', title: "Certified Manpower Supply", icon: Users, desc: "Qualified inspection and mechanical manpower for shutdowns and project-based jobs." }
    ];

    return (
        <section className="py-32 bg-slate-900 overflow-hidden relative">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-24">
                    <h2 className="text-sm font-black text-orange-500 uppercase tracking-[0.4em] mb-4">Core Portfolio</h2>
                    <h3 className="text-5xl font-bold text-white mb-6">Our Core Services</h3>
                    <div className="h-1 w-20 bg-orange-600 mx-auto"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((s, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ y: -10 }}
                            onClick={() => setCurrentPage(s.id)}
                            className="group bg-slate-950/60 p-10 rounded-[2.5rem] border border-white/5 hover:border-orange-500/50 transition-all cursor-pointer relative"
                        >
                            <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center mb-8 border border-white/10 group-hover:border-orange-500 group-hover:bg-orange-600/10 transition-all">
                                <s.icon className="w-8 h-8 text-orange-500" />
                            </div>
                            <h4 className="text-xl font-bold text-white mb-4">{s.title}</h4>
                            <p className="text-slate-500 text-sm leading-relaxed mb-8">{s.desc}</p>
                            <div className="flex items-center gap-2 text-[10px] font-black uppercase text-orange-500">
                                View Division <ArrowRight className="w-3 h-3" />
                            </div>
                        </motion.div>
                    ))}
                    <div className="hidden lg:flex p-10 border-2 border-dashed border-white/5 rounded-[2.5rem] items-center justify-center text-center">
                        <p className="text-slate-600 font-bold uppercase tracking-widest text-xs">More Technical <br />Solutions Coming Soon</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ServicesOverview;
