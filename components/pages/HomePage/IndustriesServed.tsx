'use client';

import React from 'react';
import { Droplet } from '@/components/icons/CustomIcons';
import {
    Factory,
    Zap,
    Anchor,
    HardHat,
    Building2,
    MapPin
} from 'lucide-react';

const IndustriesServed: React.FC = () => {
    const industries = [
        { icon: Droplet, label: "Oil & Gas" },
        { icon: Factory, label: "Petrochemical" },
        { icon: Zap, label: "Power Plants" },
        {icon: MapPin, label: "Onshore"},
        { icon: Anchor, label: "Offshore" },
        { icon: HardHat, label: "EPC Projects" },
        { icon: Building2, label: "Fabrication Yards" },
        { icon: Factory, label: "Industrial Facilities" }
    ];

    return (
        <section className="py-24 bg-slate-950 border-y border-white/5">
            <div className="max-w-7xl mx-auto px-6">
                <h3 className="text-center text-sm font-black text-slate-500 uppercase tracking-[0.5em] mb-16">Industries We Serve</h3>
                <div className="flex flex-wrap justify-center gap-10 md:gap-20">
                    {industries.map((ind, i) => (
                        <div key={i} className="flex flex-col items-center group">
                            <ind.icon className="w-8 h-8 text-slate-600 group-hover:text-orange-500 transition-colors mb-4" />
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{ind.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default IndustriesServed;
