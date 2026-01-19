'use client';

import { motion } from 'framer-motion';
import MagneticButton from './MagneticButton';

export default function Footer({ isInView = true }) {
    return (
        <footer id="contact" className="w-full h-screen px-6 py-12 md:px-20 bg-black text-white flex flex-col justify-between transition-colors duration-500 overflow-hidden relative">

            {/* Top Row */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex justify-end pt-8"
            >
                <div className="flex gap-8 text-sm font-medium opacity-70">
                    <a href="#" className="hover:opacity-100 hover:text-white transition-all">LinkedIn</a>
                    <a href="#" className="hover:opacity-100 hover:text-white transition-all">Twitter</a>
                    <a href="#" className="hover:opacity-100 hover:text-white transition-all">Behance</a>
                </div>
            </motion.div>

            {/* Center Content */}
            <div className="flex flex-col items-start gap-12 w-full max-w-7xl">
                <div className="flex flex-col gap-2">
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="text-3xl md:text-5xl font-medium tracking-tight bg-gradient-to-r from-white via-white/80 to-white/20 bg-clip-text text-transparent"
                    >
                        Curious about what we can create together?
                    </motion.h2>
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-3xl md:text-5xl font-medium tracking-tight bg-gradient-to-r from-white via-white/80 to-white/20 bg-clip-text text-transparent"
                    >
                        Let's bring something extraordinary to life!
                    </motion.h2>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="flex items-center gap-8"
                >
                    <MagneticButton>
                        <button className="bg-white text-black px-8 py-4 text-sm font-bold tracking-wide rounded-sm hover:scale-105 transition-transform duration-300">
                            Get in Touch
                        </button>
                    </MagneticButton>

                    <div className="flex items-center gap-3 px-6 py-3 rounded-full border border-white/10 bg-white/5">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                        </span>
                        <span className="text-sm font-medium opacity-80">Available For Work</span>
                    </div>
                </motion.div>
            </div>

            {/* Bottom Row */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 0.5, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-12 text-sm pt-12 border-t border-white/10"
            >
                <div className="flex flex-col gap-1">
                    <p className="font-semibold text-white mb-2">+91 98765 43210</p>
                    <p>hello@yuya.com</p>
                </div>

                <div className="flex flex-col gap-1">
                    <p>Designed & Developed</p>
                    <p className="text-white">by Gourav Maurya</p>
                </div>

                <div className="flex flex-col gap-1 md:text-right">
                    <p>All rights reserved,</p>
                    <p className="text-white">YUYA ©2024</p>
                </div>
            </motion.div>

        </footer>
    );
}

