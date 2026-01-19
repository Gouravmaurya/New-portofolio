'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';

export default function TextReveal({ children, className = "", delay = 0 }) {
    const container = useRef(null);
    const text = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.fromTo(text.current,
                { y: "100%", rotateX: -20, opacity: 0 },
                {
                    y: "0%",
                    rotateX: 0,
                    opacity: 1,
                    duration: 1.5,
                    ease: "power4.out",
                    delay: delay
                }
            );
        }, container);

        return () => ctx.revert();
    }, [delay]);

    return (
        <div ref={container} className={`overflow-hidden ${className}`}>
            <div ref={text} className="block origin-top-left will-change-transform">
                {children}
            </div>
        </div>
    );
}
