'use client';

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent } from "framer-motion";
import { ArrowRight, Code2, Server, BrainCircuit, Globe2 } from "lucide-react";

const skillsData = [
    {
        id: "frontend",
        title: "FRONTEND",
        subtitle: "Architecture & UX",
        description: "Building immersive, performant web experiences with modern architecture.",
        tags: ["React", "Next.js", "Tailwind", "Three.js"],
        icon: Code2
    },
    {
        id: "backend",
        title: "BACKEND",
        subtitle: "System Design",
        description: "Scalable server-side logic, database modeling, and secure authentication.",
        tags: ["Node.js", "PostgreSQL", "MongoDB", "Redis"],
        icon: Server
    },
    {
        id: "ai",
        title: "INTELLIGENCE",
        subtitle: "AI & ML Integration",
        description: "Leveraging LLMs and RAG pipelines to create smarter applications.",
        tags: ["Gemini API", "LangChain", "Python", "RAG"],
        icon: BrainCircuit
    },
    {
        id: "strategy",
        title: "STRATEGY",
        subtitle: "Product & Growth",
        description: "Holistic product thinking, from SEO optimization to user journey mapping.",
        tags: ["SEO", "Figma", "Analytics", "CI/CD"],
        icon: Globe2
    }
];

function SkillItem({ item, index, scrollYProgress }) {
    const ref = useRef(null);
    const targetScale = 1;

    // Calculate the 'active zone' for this item based on its index
    // We want the item to be in focus when it's near the center of the scroll range
    // Since we have 4 items, each occupies roughly 0.25 of the scroll progress
    const start = index * 0.25;
    const end = start + 0.25;
    const center = start + 0.125;

    // Transform based on distance from the center of this item's "zone"
    // We use a custom transform to create a bell-curve effect for focus
    const opacity = useTransform(scrollYProgress,
        [start - 0.2, center, end + 0.2],
        [0.2, 1, 0.2]
    );

    const blur = useTransform(scrollYProgress,
        [start - 0.2, center, end + 0.2],
        [10, 0, 10]
    );

    const scale = useTransform(scrollYProgress,
        [start - 0.2, center, end + 0.2],
        [0.8, 1, 0.8]
    );

    const xOffset = useTransform(scrollYProgress,
        [start - 0.2, center, end + 0.2],
        [-50, 0, -50]
    );

    return (
        <motion.div
            ref={ref}
            style={{ opacity, filter: useTransform(blur, b => `blur(${b}px)`), scale, x: xOffset }}
            className="w-full h-screen flex flex-col justify-center items-start px-6 md:px-20 relative snap-center"
        >
            <div className="flex flex-col gap-4 max-w-5xl">
                <div className="flex items-center gap-4">
                    <span className="font-mono text-sm tracking-widest opacity-50">0{index + 1}</span>
                    <div className="h-[1px] w-12 bg-black/20 dark:bg-white/20" />
                    <span className="font-mono text-sm tracking-widest uppercase opacity-70">{item.subtitle}</span>
                </div>

                <h2 className="text-[12vw] leading-[0.9] font-black tracking-tighter uppercase text-black dark:text-white mix-blend-exclusion">
                    {item.title}
                </h2>

                <div className="flex flex-col md:flex-row gap-8 md:items-end justify-between mt-8 border-t border-black/10 dark:border-white/10 pt-8">
                    <p className="text-xl md:text-2xl font-light max-w-lg opacity-80">
                        {item.description}
                    </p>

                    <div className="flex flex-wrap gap-3">
                        {item.tags.map(tag => (
                            <span key={tag} className="px-4 py-2 border border-black/10 dark:border-white/10 rounded-full text-sm font-medium hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors cursor-default">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Background Icon Watermark */}
            <item.icon className="absolute right-0 top-1/2 -translate-y-1/2 w-[40vw] h-[40vw] text-black/[0.03] dark:text-white/[0.03] -z-10" />

        </motion.div>
    );
}

export default function Skills() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    return (
        <section className="bg-white dark:bg-black text-black dark:text-white transition-colors duration-500">
            {/* Scroll Container */}
            <div ref={containerRef} className="relative h-[400vh]">
                <div className="sticky top-0 h-screen overflow-hidden flex flex-col items-center">

                    {/* The Items Stacked visually but controlled by scroll */}
                    {/* Actually, to make them scroll nicely, we can overlay them or map them over the scroll progress */}
                    {/* For the 'Focus Lens' effect where items enter/exit, let's stack them absolutely and animate their visibility */}

                    {skillsData.map((item, index) => (
                        <div key={item.id} className="absolute inset-0 flex items-center justify-center w-full h-full pointer-events-none">
                            <SkillItem
                                item={item}
                                index={index}
                                scrollYProgress={scrollYProgress}
                            />
                        </div>
                    ))}

                    {/* Progress Indicator */}
                    <div className="absolute left-6 md:left-12 bottom-12 z-50 mix-blend-difference text-white">
                        <motion.div style={{ opacity: useTransform(scrollYProgress, [0, 0.1], [0, 1]) }} className="flex flex-col gap-2">
                            <div className="w-[2px] h-24 bg-white/20 rounded-full overflow-hidden">
                                <motion.div
                                    style={{ height: useTransform(scrollYProgress, [0, 1], ["0%", "100%"]) }}
                                    className="w-full bg-white transition-all"
                                />
                            </div>
                            <span className="font-mono text-xs hidden md:block rotate-90 origin-bottom-left translate-x-3">SCROLL</span>
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    );
}
