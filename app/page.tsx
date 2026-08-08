'use client';

import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/pages/HomePage/HeroSection';
import CompanyIntro from '@/components/pages/HomePage/CompanyIntro';
import ServicesOverview from '@/components/pages/HomePage/ServicesOverview';
import IndustriesServed from '@/components/pages/HomePage/IndustriesServed';
import WhyChooseANT from '@/components/pages/HomePage/WhyChooseANT';
import CTASection from '@/components/pages/HomePage/CTASection';
import AboutPage from '@/components/pages/AboutPage';
import ServicePage from '@/components/pages/ServicePage';
import ManpowerPage from '@/components/pages/ManpowerPage';
import ContactPage from '@/components/pages/ContactPage';
import { ShieldCheck, Layers, PaintBucket, FlaskConical } from 'lucide-react';

export default function App() {
    const [currentPage, setCurrentPage] = useState('home');

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [currentPage]);

    const HomePage = () => (
        <>
            <HeroSection setCurrentPage={setCurrentPage} />
            <CompanyIntro />
            <ServicesOverview setCurrentPage={setCurrentPage} />
            <IndustriesServed />
            <WhyChooseANT />
            <CTASection setCurrentPage={setCurrentPage} />
        </>
    );

    const renderContent = () => {
        switch (currentPage) {
            case 'home':
                return <HomePage />;

            case 'about':
                return <AboutPage />;

            case 'ndt':
                return (
                    <ServicePage
                        title="NDT Inspection"
                        icon={ShieldCheck}
                        intro="ANT provides conventional and advanced Non-Destructive Testing services to evaluate material integrity without causing damage. Our methods detect defects early and reduce downtime."
                        items={["Visual Testing (VT)", "Magnetic Particle (MT)", "Liquid Penetrant (PT)", "Ultrasonic Testing (UT)", "Radiographic (RT - Gamma/X-Ray)", "Phased Array (PAUT)", "Time of Flight Diffraction (TOFD)", "Eddy Current (ECT)", "Thickness Measurement (UTM)", "Hardness Testing", "PMI - XRF / OES", "Leak & Holiday Testing"]}
                        highlights={[
                            { title: "Early Detection", desc: "Identification of defects before they lead to structural failure." },
                            { title: "Safety Assurance", desc: "Evaluation of critical assets under load without damage." },
                            { title: "Code Excellence", desc: "Adherence to ASME, API, and ADNOC project specs." }
                        ]}
                    />
                );

            case 'mechanical':
                return (
                    <ServicePage
                        title="Mechanical Testing"
                        icon={FlaskConical}
                        isDetailed={true}
                        intro="Assess material strength, ductility, toughness, and corrosion resistance through our lab and site testing services."
                        items={[
                            { title: "Mechanical Services", list: ["Tensile Test", "Bend Test", "Charpy V-Notch", "IZOD", "Fracture & Fatigue", "Hydrostatic Pressure", "Hardness Exam", "Macro & Micro Exam", "Nick Break / Fillet Break", "Ferrite Testing"] },
                            { title: "Corrosion Testing", list: ["Intergranular Corrosion", "Pitting Corrosion", "SSC / HIC Tests"] }
                        ]}
                        highlights={[
                            { title: "Material Validation", desc: "Verify toughness and strength for high-pressure environments." },
                            { title: "Failure Forensics", desc: "Analyzing material fatigue for root cause investigations." },
                            { title: "Quality Benchmarking", desc: "Ensuring fabrications meet design ductility standards." }
                        ]}
                    />
                );

            case 'qaqc':
                return (
                    <ServicePage
                        title="QA/QC & Fabrication"
                        icon={Layers}
                        isDetailed={true}
                        intro="Comprehensive inspection services ensuring welding, fabrication, and mechanical works meet international codes and client specifications."
                        items={[
                            { title: "Scope of Services", list: ["Welding Inspection", "WPS / PQR / WPQ", "TPI", "Vendor Inspection", "MRI", "Dimensional Inspection", "Witness & Surveillance", "PWHT Monitoring", "Weld Repair Inspection", "QA/QC Documentation"] },
                            { title: "Equipment Inspected", list: ["Pipelines", "Pressure Vessels", "Storage Tanks (API 650/653)", "Heat Exchangers", "Valves", "Mechanical Equipment", "Shutdown Facilities"] }
                        ]}
                        highlights={[
                            { title: "Vendor Compliance", desc: "Surveillance at manufacturing sites for equipment integrity." },
                            { title: "Project Traceability", desc: "Rigorous documentation management for handover readiness." },
                            { title: "Integrity Witness", desc: "Independent surveillance during critical hydrotests." }
                        ]}
                    />
                );

            case 'coating':
                return (
                    <ServicePage
                        title="Coating & Painting"
                        icon={PaintBucket}
                        intro="Protect your assets from corrosion by ensuring coating and painting systems meet surface preparation and application requirements."
                        items={["Surface Preparation Control", "Blasting & Galvanizing", "DFT / WFT Measurement", "Environmental Monitoring", "Coating Application Audit", "Holiday Detection", "3LPE / HSS Inspection", "FBE Coating Inspection", "Repair & Touch-up", "Final Inspection"]}
                        highlights={[
                            { title: "Corrosion Shield", desc: "Validate application for long-term protection in harsh regions." },
                            { title: "System Adhesion", desc: "Ensure coating systems bond correctly to substrate materials." },
                            { title: "Thickness Control", desc: "Strict DFT measurement to prevent premature system failure." }
                        ]}
                    />
                );

            case 'manpower':
                return <ManpowerPage />;

            case 'contact':
                return <ContactPage />;

            default:
                return <HomePage />;
        }
    };

    return (
        <div className="bg-slate-950 text-slate-200 min-h-screen selection:bg-orange-500 selection:text-white font-sans overflow-x-hidden">
            <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />

            <AnimatePresence mode="wait">
                <motion.div key={currentPage}>
                    {renderContent()}
                </motion.div>
            </AnimatePresence>

            <Footer setCurrentPage={setCurrentPage} />
        </div>
    );
}
