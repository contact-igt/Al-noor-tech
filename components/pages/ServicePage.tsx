'use client';

import React from 'react';
import PageWrapper from '@/components/layout/PageWrapper';
import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface ServiceItem {
    title?: string;
    list: string[];
}

interface Highlight {
    title: string;
    desc: string;
}

interface ServicePageProps {
    title: string;
    intro: string;
    items: string[] | ServiceItem[];
    highlights: Highlight[];
    icon: LucideIcon;
    isDetailed?: boolean;
}

const ServicePage: React.FC<ServicePageProps> = ({ title, intro, items, highlights, icon: Icon, isDetailed = false }) => {
    return (
        <PageWrapper>
            <div className="flex items-center gap-6 mb-16">
                <div className="w-20 h-20 bg-orange-600 flex items-center justify-center rounded-3xl shadow-2xl shadow-orange-600/20">
                    <Icon className="w-10 h-10 text-white" />
                </div>
                <div>
                    <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter">{title}</h2>
                    <div className="h-1.5 w-32 bg-orange-500 mt-2"></div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-20">
                <div className="lg:col-span-2 space-y-12">
                    <p className="text-2xl text-slate-300 font-light leading-relaxed">{intro}</p>

                    {isDetailed ? (
                        <div className="space-y-10">
                            {(items as ServiceItem[]).map((section, idx) => (
                                <div key={idx} className="space-y-4">
                                    <h4 className="text-orange-500 font-black uppercase text-xs tracking-widest">{section.title}</h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {section.list.map((item, i) => (
                                            <div key={i} className="p-6 bg-slate-900 rounded-2xl border border-white/5 flex items-center gap-4">
                                                <div className="w-2 h-2 rounded-full bg-orange-500 shrink-0"></div>
                                                <span className="text-white font-bold text-sm">{item}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {(items as string[]).map((item, i) => (
                                <motion.div key={i} whileHover={{ x: 10 }} className="p-8 bg-slate-900 rounded-3xl border border-white/5 flex items-center gap-4 group hover:border-orange-500/50 transition-all">
                                    <div className="w-3 h-3 rounded-full bg-orange-500 shrink-0"></div>
                                    <span className="text-white font-black text-sm uppercase tracking-tight">{item}</span>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="bg-slate-900 p-10 rounded-[3.5rem] border border-white/5 shadow-2xl h-fit sticky top-32">
                    <h4 className="text-xs font-black text-orange-500 uppercase tracking-widest mb-10 border-b border-white/5 pb-4">Technical Advantage</h4>
                    <div className="space-y-10">
                        {highlights.map((h, i) => (
                            <div key={i} className="space-y-3">
                                <h5 className="text-white font-black text-sm uppercase">{h.title}</h5>
                                <p className="text-slate-500 text-xs leading-relaxed">{h.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </PageWrapper>
    );
};

export default ServicePage;
