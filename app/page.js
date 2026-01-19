'use client';

import Header from '../components/Header';
import Hero from '../components/Hero';
import WorkGrid from '../components/WorkGrid';
import About from '../components/About';
import Footer from '../components/Footer';

import Navbar from '../components/Navbar';
import CustomCursor from '../components/CustomCursor';
import GrainOverlay from '../components/GrainOverlay';
import Skills from '../components/Skills';

export default function Home() {
    return (
        <main className="min-h-screen font-sans selection:bg-black selection:text-white">
            <CustomCursor />
            <GrainOverlay />
            <Navbar />

            {/* Content Wrapper - sits on top of footer */}
            <div className="relative z-10 bg-white dark:bg-black text-black dark:text-white pb-12 shadow-2xl transition-colors duration-500">
                <Header />
                <Hero />
                <WorkGrid />
                <Skills />
                <About />
            </div>

            {/* Footer Container */}
            <div className="relative z-0">
                {/* Visual placeholder for footer height in the document flow */}
                {/* This div triggers the footer animation when it comes into view */}
                {/* This div triggers the footer animation when it comes into view */}
                <div className="h-screen w-full pointer-events-none" />

                {/* Fixed Footer */}
                <div className="fixed bottom-0 left-0 w-full h-screen z-0">
                    <Footer />
                </div>
            </div>
        </main>
    );
}
