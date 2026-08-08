'use client';

import React from 'react';
import PageWrapper from '@/components/layout/PageWrapper';
import { Mail, Phone, MapPin } from 'lucide-react';

const ContactPage: React.FC = () => {
    return (
        <PageWrapper>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
                <div>
                    <h2 className="text-7xl font-black text-white mb-8 uppercase tracking-tighter leading-none">CONTACT <span className="text-orange-500">US.</span></h2>
                    <p className="text-slate-400 mb-16 text-xl font-light">Let's discuss your inspection, QA/QC, or manpower requirements. Our Middle East technical desk is standing by.</p>

                    <div className="space-y-12">
                        <div className="flex items-center gap-8">
                            <div className="w-16 h-16 bg-slate-900 border border-white/10 rounded-3xl flex items-center justify-center shadow-xl">
                                <MapPin className="text-orange-500 w-6 h-6" />
                            </div>
                            <div>
                                <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-1">Middle East Headquarters</p>
                                <p className="text-white font-black text-lg">Abu Dhabi, United Arab Emirates</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-8">
                            <div className="w-16 h-16 bg-slate-900 border border-white/10 rounded-3xl flex items-center justify-center shadow-xl">
                                <Mail className="text-orange-500 w-6 h-6" />
                            </div>
                            <div>
                                <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-1">Official Inquiry</p>
                                <p className="text-white font-black text-lg underline">info@alnoortechie.com</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-8">
                            <div className="w-16 h-16 bg-slate-900 border border-white/10 rounded-3xl flex items-center justify-center shadow-xl">
                                <Phone className="text-orange-500 w-6 h-6" />
                            </div>
                            <div>
                                <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-1">Support Line</p>
                                <p className="text-white font-black text-lg">+971-XXXXXXXX</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-slate-900/50 p-16 rounded-[4rem] border border-white/5 shadow-2xl backdrop-blur-3xl">
                    <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <div className="space-y-3">
                                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Full Name</label>
                                <input required className="w-full bg-transparent border-b-2 border-white/10 py-3 text-white focus:border-orange-500 focus:outline-none transition-all placeholder:text-slate-700 font-bold" placeholder="Your Name" />
                            </div>
                            <div className="space-y-3">
                                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Corporate Email</label>
                                <input required type="email" className="w-full bg-transparent border-b-2 border-white/10 py-3 text-white focus:border-orange-500 focus:outline-none transition-all placeholder:text-slate-700 font-bold" placeholder="email@company.com" />
                            </div>
                        </div>
                        <div className="space-y-3">
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Service Category</label>
                            <select className="w-full bg-transparent border-b-2 border-white/10 py-3 text-white focus:border-orange-500 focus:outline-none transition-all font-bold appearance-none">
                                <option className="bg-slate-900">Request a Quote</option>
                                <option className="bg-slate-900">Technical Inquiry</option>
                                <option className="bg-slate-900">Manpower Supply</option>
                                <option className="bg-slate-900">Lab Support</option>
                            </select>
                        </div>
                        <div className="space-y-3">
                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Message Brief</label>
                            <textarea rows={4} className="w-full bg-transparent border-b-2 border-white/10 py-3 text-white focus:border-orange-500 focus:outline-none transition-all resize-none font-bold" placeholder="Scope details..."></textarea>
                        </div>
                        <button className="w-full py-6 bg-orange-600 text-white font-black uppercase tracking-[0.3em] text-xs rounded-2xl shadow-xl shadow-orange-600/20 hover:bg-orange-700 transition-all">
                            Submit Consultation Request
                        </button>
                    </form>
                </div>
            </div>
        </PageWrapper>
    );
};

export default ContactPage;
