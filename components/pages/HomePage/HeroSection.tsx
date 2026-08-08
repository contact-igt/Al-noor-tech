'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

interface HeroSectionProps {
    setCurrentPage: (page: string) => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ setCurrentPage }) => {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-950">
            <div className="absolute inset-0 z-0">
                <div className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-orange-600/10 rounded-full blur-[140px] animate-pulse"></div>
                <div className="absolute bottom-1/4 -right-20 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[140px]"></div>
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center grayscale opacity-10 blur-[1px]"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/95 to-slate-950"></div>
            </div>

            <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 lg:px-6 py-[190px] md:py-[190px] lg:py-[170px] relative z-10 text-center">
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-white leading-tight tracking-tighter mb-6 sm:mb-8 px-2 sm:px-0"
                >
                    INDEPENDENT <span className="text-orange-500 uppercase italic">NDT & QA/QC</span> <br />
                    INSPECTION SERVICES.
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="max-w-4xl mx-auto text-slate-400 text-base sm:text-lg md:text-xl font-light leading-relaxed mb-8 sm:mb-10 md:mb-12 px-2 sm:px-4 md:px-0"
                >
                    Al Noor Tech Inspection Services (ANT) is a Middle East–based inspection company providing
                    Non-Destructive Testing (NDT), QA/QC inspection, and certified manpower supply services
                    for oil & gas, petrochemical, power, and offshore sectors.
                </motion.p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-10 md:mb-12 max-w-4xl mx-auto px-2 sm:px-0">
                    <div className="flex items-center gap-3 px-4 py-3 bg-white/5 border border-white/10 rounded-xl">
                        <CheckCircle2 className="text-orange-500 w-5 h-5 shrink-0" />
                        <span className="text-[10px] font-bold text-slate-200 uppercase tracking-widest text-left">ASME | API | AWS | ISO | ADNOC</span>
                    </div>
                    <div className="flex items-center gap-3 px-4 py-3 bg-white/5 border border-white/10 rounded-xl">
                        <CheckCircle2 className="text-orange-500 w-5 h-5 shrink-0" />
                        <span className="text-[10px] font-bold text-slate-200 uppercase tracking-widest text-left">Conventional & Advanced NDT</span>
                    </div>
                    <div className="flex items-center gap-3 px-4 py-3 bg-white/5 border border-white/10 rounded-xl">
                        <CheckCircle2 className="text-orange-500 w-5 h-5 shrink-0" />
                        <span className="text-[10px] font-bold text-slate-200 uppercase tracking-widest text-left">Shutdown & Long-Term Support</span>
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-6"
                >
                    <button onClick={() => setCurrentPage('contact')} className="w-full sm:w-auto px-8 sm:px-10 md:px-12 py-4 sm:py-5 bg-orange-600 rounded-2xl font-black text-white uppercase tracking-[0.2em] text-[10px] sm:text-xs hover:bg-orange-700 transition-all shadow-[0_0_50px_rgba(234,88,12,0.4)]">
                        Request Inspection Support
                    </button>
                    <button onClick={() => setCurrentPage('contact')} className="w-full sm:w-auto px-8 sm:px-10 md:px-12 py-4 sm:py-5 border border-white/20 rounded-2xl font-bold text-white uppercase tracking-[0.2em] text-[10px] sm:text-xs hover:bg-white/5 transition-all">
                        Contact Our Team
                    </button>
                </motion.div>
            </div>
        </section>
    );
};

export default HeroSection;
