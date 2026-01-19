'use client';

import { motion } from 'framer-motion';
import ScrollTextReveal from './ScrollTextReveal';

export default function About() {
    return (
        <section id="about" className="w-full px-6 py-24 md:px-12 mb-12 bg-white dark:bg-black transition-colors duration-500">

            <div className="flex justify-between items-baseline mb-12 border-b border-black/10 dark:border-white/10 pb-4">
                <h2 className="text-sm font-bold opacity-50 uppercase tracking-widest text-black dark:text-white">about.</h2>
                <span className="text-xs border border-black/20 dark:border-white/20 px-4 py-2 rounded-full hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all cursor-none text-black dark:text-white">Read More</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">

                {/* Left: Text */}
                <div className="md:col-span-7">
                    <ScrollTextReveal
                        content="I collaborate with businesses of all sizes worldwide, using the latest technologies. My designs have also earned multiple awards."
                        className="text-4xl md:text-6xl font-medium leading-[1.1] mb-8"
                    />
                </div>

                {/* Right: Image & Small Text */}
                <div className="md:col-span-5 flex flex-col gap-6">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="w-full aspect-[4/3] bg-gray-800 rounded-sm overflow-hidden"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&auto=format&fit=crop"
                            alt="Portrait"
                            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                        />
                    </motion.div>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="text-xs md:text-sm font-medium leading-relaxed max-w-xs self-end opacity-70"
                    >
                        I'm dedicated to crafting beautiful and highly functional designs that seamlessly align with my clients' unique needs and long-term goals.
                    </motion.p>
                </div>

            </div>

        </section>
    );
}
