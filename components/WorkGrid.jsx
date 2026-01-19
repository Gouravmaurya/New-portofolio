'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import ProjectCard from './ProjectCard';

const projects = [
    { id: 1, title: 'Abstract Art', category: 'Art Direction', color: 'bg-orange-900', image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop' },
    { id: 2, title: 'Neon Sphere', category: '3D Design', color: 'bg-purple-900', image: 'https://images.unsplash.com/photo-1614850523060-8da1d56ae167?q=80&w=1000&auto=format&fit=crop' },
    { id: 3, title: 'Minimalist', category: 'Product', color: 'bg-gray-800', image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1000&auto=format&fit=crop' },
    { id: 4, title: 'Typography', category: 'Editorial', color: 'bg-zinc-800', image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=1000&auto=format&fit=crop' },
    { id: 5, title: 'Glassmorphism', category: 'UI/UX', color: 'bg-blue-900', image: 'https://images.unsplash.com/photo-1616469829941-c7200edec809?q=80&w=1000&auto=format&fit=crop' },
    { id: 6, title: 'Dark Mode', category: 'Web Design', color: 'bg-neutral-900', image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1000&auto=format&fit=crop' },
];

export default function WorkGrid() {
    const container = useRef(null);
    const { scrollYProgress } = useScroll({
        target: container,
        offset: ["start end", "end start"]
    });

    const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
    const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);

    return (
        <section id="work" ref={container} className="w-full px-6 py-24 md:px-12 bg-white dark:bg-black transition-colors duration-500">

            <div className="flex justify-between items-baseline mb-24 border-b border-black/10 dark:border-white/10 pb-4">
                <h2 className="text-sm font-bold opacity-50 uppercase tracking-widest text-black dark:text-white">Selected Works</h2>
                <span data-cursor="hover" className="text-xs border border-black/20 dark:border-white/20 px-4 py-2 rounded-full hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all cursor-none text-black dark:text-white">View Archive</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24">

                {/* Column 1 - Parallax Up */}
                <motion.div style={{ y: y1 }} className="flex flex-col gap-12 md:gap-24">
                    {projects.filter((_, i) => i % 2 === 0).map((project, index) => (
                        <ProjectCard key={project.id} project={project} index={index} />
                    ))}
                </motion.div>

                {/* Column 2 - Parallax Down */}
                <motion.div style={{ y: y2 }} className="flex flex-col gap-12 md:gap-24 md:pt-24">
                    {projects.filter((_, i) => i % 2 !== 0).map((project, index) => (
                        <ProjectCard key={project.id} project={project} index={index} />
                    ))}
                </motion.div>

            </div>

        </section>
    );
}
