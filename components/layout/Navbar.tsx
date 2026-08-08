'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ShieldCheck,
    Layers,
    PaintBucket,
    Menu,
    X,
    ChevronDown,
    FlaskConical
} from 'lucide-react';

interface NavbarProps {
    currentPage: string;
    setCurrentPage: (page: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, setCurrentPage }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [servicesOpen, setServicesOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const serviceLinks = [
        { id: 'ndt', label: 'NDT Inspection', icon: ShieldCheck },
        { id: 'mechanical', label: 'Mechanical & Destructive', icon: FlaskConical },
        { id: 'qaqc', label: 'QA/QC Welding', icon: Layers },
        { id: 'coating', label: 'Coating & Painting', icon: PaintBucket },
    ];

    const mainLinks = [
        { id: 'home', label: 'Home' },
        { id: 'about', label: 'About Us' },
        { id: 'manpower', label: 'Manpower Supply' },
        { id: 'contact', label: 'Contact' }
    ];

    return (
        <nav className={`fixed w-full z-[100] transition-all duration-700 ${isScrolled
            ? 'py-3 bg-slate-950/95 border-b border-white/10 shadow-2xl'
            : 'py-6 bg-slate-950/60'
            } backdrop-blur-2xl`}>
            {/* Blurred Tinted Background Image for Header */}
            <div className="absolute inset-0 z-[-1] opacity-60">
                <div className="absolute inset-0 bg-slate-950/80 mix-blend-multiply"></div>
                <img
                    src="https://images.unsplash.com/photo-1518152006812-edab29b069ac?auto=format&fit=crop&q=80&w=1600"
                    alt="Industrial Header"
                    className="w-full h-full object-cover grayscale brightness-50"
                />
            </div>

            <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
                <div className="flex items-center space-x-3 cursor-pointer group" onClick={() => setCurrentPage('home')}>
                    <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-700 flex items-center justify-center rounded-lg shadow-[0_0_20px_rgba(249,115,22,0.4)] transition-transform group-hover:scale-110">
                        <span className="text-white font-black text-xl italic">A</span>
                    </div>
                    <div>
                        <span className="text-xl font-bold text-white tracking-tighter uppercase">AL NOOR TECH</span>
                        <p className="text-[9px] uppercase tracking-[0.3em] font-medium text-orange-500">Inspection Services</p>
                    </div>
                </div>

                {/* Desktop Links */}
                <div className="hidden lg:flex items-center space-x-8">
                    {mainLinks.slice(0, 2).map((link) => (
                        <button
                            key={link.id}
                            onClick={() => setCurrentPage(link.id)}
                            className={`text-[10px] font-bold uppercase tracking-[0.2em] transition-all ${currentPage === link.id ? 'text-orange-500' : 'text-slate-400 hover:text-white'}`}
                        >
                            {link.label}
                        </button>
                    ))}

                    {/* Services Dropdown */}
                    <div className="relative group" onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
                        <button className={`flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.2em] transition-all ${['ndt', 'mechanical', 'qaqc', 'coating'].includes(currentPage) ? 'text-orange-500' : 'text-slate-400 hover:text-white'}`}>
                            Services <ChevronDown className={`w-3 h-3 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
                        </button>

                        <AnimatePresence>
                            {servicesOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 10 }}
                                    className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-72 bg-slate-900/95 border border-white/10 rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-3xl"
                                >
                                    <div className="p-3 grid gap-1">
                                        {serviceLinks.map((item) => (
                                            <button
                                                key={item.id}
                                                onClick={() => { setCurrentPage(item.id); setServicesOpen(false); }}
                                                className={`w-full flex items-center gap-3 p-4 text-left rounded-xl transition-all ${currentPage === item.id ? 'bg-orange-600 text-white' : 'text-slate-300 hover:bg-white/5 hover:text-white'}`}
                                            >
                                                <item.icon className={`w-5 h-5 ${currentPage === item.id ? 'text-white' : 'text-orange-500'}`} />
                                                <span className="text-xs font-bold uppercase tracking-widest">{item.label}</span>
                                            </button>
                                        ))}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    <button
                        onClick={() => setCurrentPage('manpower')}
                        className={`text-[10px] font-bold uppercase tracking-[0.2em] transition-all ${currentPage === 'manpower' ? 'text-orange-500' : 'text-slate-400 hover:text-white'}`}
                    >
                        Manpower
                    </button>

                    <button
                        onClick={() => setCurrentPage('contact')}
                        className="bg-white text-slate-950 px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-orange-600 hover:text-white transition-all shadow-xl"
                    >
                        Request Quote
                    </button>
                </div>

                <button className="lg:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                    {mobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 50 }}
                        className="fixed top-[70px] left-0 right-0 h-[calc(100vh-70px)] bg-[#050505] z-[200] p-8 flex flex-col space-y-4 lg:hidden border-t border-orange-500/30 shadow-2xl overflow-y-auto"
                    >
                        {mainLinks.map((item) => (
                            <button key={item.id} onClick={() => { setCurrentPage(item.id); setMobileMenuOpen(false); }} className={`text-xl font-bold text-left ${currentPage === item.id ? 'text-orange-500' : 'text-white'}`}>
                                {item.label}
                            </button>
                        ))}
                        <div className="pt-4 border-t border-white/5 space-y-4">
                            {serviceLinks.map((item) => (
                                <button key={item.id} onClick={() => { setCurrentPage(item.id); setMobileMenuOpen(false); }} className="text-lg font-medium text-slate-400 text-left flex items-center gap-2">
                                    <item.icon className="w-5 h-5 text-orange-500" /> {item.label}
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
