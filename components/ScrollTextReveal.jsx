'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function ScrollTextReveal({ content, className }) {
    const element = useRef(null);
    const { scrollYProgress } = useScroll({
        target: element,
        offset: ['start 0.9', 'start 0.25']
    });

    const words = content.split(" ");

    return (
        <p
            ref={element}
            className={`${className} flex flex-wrap`}
        >
            {words.map((word, i) => {
                const start = i / words.length;
                const end = start + (1 / words.length);
                return (
                    <Word key={i} progress={scrollYProgress} range={[start, end]}>{word}</Word>
                )
            })}
        </p>
    )
}

const Word = ({ children, progress, range }) => {
    const opacity = useTransform(progress, range, [0.1, 1]);
    return (
        <span className="relative mr-[12px] mt-[6px]">
            <motion.span style={{ opacity: opacity }} className="text-black dark:text-white transition-colors duration-500">
                {children}
            </motion.span>
        </span>
    )
}
