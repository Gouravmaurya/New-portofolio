'use client';

import { motion } from 'framer-motion';
import TextReveal from './TextReveal';

export default function Header() {
    return (
        <header className="w-screen px-12 pt-32 pb-8 md:px-32 md:pt-48 md:pb-12 flex justify-between items-start">
            <div className="flex flex-col">
                <TextReveal className="leading-[0.9]" delay={0.2}>
                    <h1 className="text-6xl md:text-[8rem] font-black tracking-tighter uppercase text-black dark:text-white transition-colors duration-500">
                        GOURAV
                    </h1>
                </TextReveal>
                <TextReveal className="leading-[0.9]" delay={0.35}>
                    <h1 className="text-6xl md:text-[8rem] font-black tracking-tighter uppercase text-black dark:text-white transition-colors duration-500">
                        MAURYA
                    </h1>
                </TextReveal>
            </div>


            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                className="w-16 h-16 md:w-24 md:h-24 rounded-full overflow-hidden bg-gray-800"
            >
                {/* Placeholder for profile image */}
                <img
                    src="https://api.dicebear.com/7.x/avataaars/svg?seed=Yume"
                    alt="Profile"
                    className="w-full h-full object-cover"
                />
            </motion.div>
        </header>
    );
}
