'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import HeroScene from './HeroScene';

export default function Hero() {
    return (
        <section className="w-full px-6 py-12 md:px-32 grid grid-cols-1 md:grid-cols-12 gap-36 items-start text-black dark:text-white transition-colors duration-500 relative overflow-hidden">
            <HeroScene />

            {/* Left Column: Contact Link */}
            <div className="md:col-span-4">
                <motion.a
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    href="mailto:gouravmaurya351@gmail.com"
                    className="group flex items-center gap-1 text-lg  font-medium hover:opacity-70 transition-opacity"
                >
                    gouravmaurya351@gmail.com
                    <ArrowUpRight size={14} className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                </motion.a>
            </div>

            {/* Right Column: Bio */}
            <div className="md:col-span-8 md:pl-24">
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="text-xl md:text-3xl font-medium leading-tight max-w-2xl"
                >
                    Hello, I'm a freelancer specializing in minimal design with 10 years of expertise — based in Tokyo, working remote. Let's create!
                </motion.p>
            </div>

        </section>
    );
}
