'use client';

import React from 'react';
import { Droplet } from '@/components/icons/CustomIcons';
import {
    Factory,
    Zap,
    Anchor,
    HardHat,
    Building2
} from 'lucide-react';

interface FooterProps {
    setCurrentPage: (page: string) => void;
}

const Footer: React.FC<FooterProps> = ({ setCurrentPage }) => {
    return (
        <footer className="bg-slate-950 pt-32 pb-12 border-t border-white/5 relative overflow-hidden">
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-orange-600/5 rounded-full blur-[120px]"></div>
            <div className="max-w-7xl mx-auto px-6 relative z-10 text-center md:text-left">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
                    <div className="col-span-1 md:col-span-1 space-y-8">
                        <div className="flex items-center space-x-2 justify-center md:justify-start">
                            <div className="w-8 h-8 bg-orange-600 flex items-center justify-center rounded shadow-lg">
                                <span className="font-black italic text-white">A</span>
                            </div>
                            <span className="font-bold tracking-tighter text-white uppercase">Al Noor Tech</span>
                        </div>
                        <p className="text-slate-500 text-xs leading-relaxed uppercase tracking-[0.2em] font-bold">
                            Technical integrity verified.<br />Bridging international standards and regional field excellence.
                        </p>
                    </div>
                    <div>
                        <h5 className="text-white font-black text-xs uppercase tracking-[0.4em] mb-8">Service Units</h5>
                        <ul className="space-y-4 text-xs text-slate-500 font-bold uppercase tracking-widest">
                            <li onClick={() => setCurrentPage('ndt')} className="hover:text-orange-500 cursor-pointer transition">NDT Division</li>
                            <li onClick={() => setCurrentPage('mechanical')} className="hover:text-orange-500 cursor-pointer transition">Mechanical Lab</li>
                            <li onClick={() => setCurrentPage('qaqc')} className="hover:text-orange-500 cursor-pointer transition">QA/QC Ops</li>
                            <li onClick={() => setCurrentPage('manpower')} className="hover:text-orange-500 cursor-pointer transition">Manpower Hub</li>
                        </ul>
                    </div>
                    <div>
                        <h5 className="text-white font-black text-xs uppercase tracking-[0.4em] mb-8">Standards</h5>
                        <ul className="space-y-4 text-[10px] text-slate-500 font-black uppercase tracking-widest">
                            <li>ASME Section V & VIII</li>
                            <li>API 650/653/570</li>
                            <li>AWS D1.1 Structural</li>
                            <li>ISO 17025 Compliant</li>
                        </ul>
                    </div>
                    <div>
                        <h5 className="text-white font-black text-xs uppercase tracking-[0.4em] mb-8">Middle East HQ</h5>
                        <p className="text-xs text-slate-500 uppercase font-black leading-relaxed">
                            Abu Dhabi, United Arab Emirates<br />
                            Business Bay District<br />
                            info@alnoortechie.com
                        </p>
                    </div>
                </div>
                <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] text-slate-600 uppercase tracking-[0.4em] gap-6 font-black">
                    <p>© 2026 AL NOOR TECH INSPECTION SERVICES (ANT). ALL RIGHTS SECURED.</p>
                    <div className="flex gap-8">
                        <span className="hover:text-white cursor-pointer transition">Privacy Policy</span>
                        <span className="hover:text-white cursor-pointer transition">Client Portal</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
