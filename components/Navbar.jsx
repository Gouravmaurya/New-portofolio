import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from 'next-themes';
import { Sun, Moon, X } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Navbar() {
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [hoveredLink, setHoveredLink] = useState(null);

    useEffect(() => {
        setMounted(true);
    }, []);

    const toggleTheme = () => {
        setTheme(theme === 'light' ? 'dark' : 'light');
    };

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
        setHoveredLink(null);
    };

    const navLinks = [
        { name: 'Projects', href: '#work', image: 'https://images.unsplash.com/photo-1481487484168-9b995ecc1679?q=80&w=2000&auto=format&fit=crop' },
        { name: 'About', href: '#about', image: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=2000&auto=format&fit=crop' },
        { name: 'Contact', href: '#contact', image: 'https://images.unsplash.com/photo-1596524430615-b46475ddff6e?q=80&w=2000&auto=format&fit=crop' },
    ];

    return (
        <>
            <motion.nav
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                className="fixed top-0 left-0 w-full px-6 py-6 md:px-12 z-50 flex justify-between items-center text-white mix-blend-difference"
            >
                <div className="text-sm font-bold tracking-widest uppercase relative z-50">
                    YUYA
                </div>
                <div className="flex items-center gap-4 relative z-50">
                    {mounted && (
                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded-full hover:bg-white/20 transition-colors"
                            aria-label="Toggle Theme"
                        >
                            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                        </button>
                    )}
                    <button
                        onClick={toggleMenu}
                        className="cursor-pointer p-2 hover:bg-white/20 rounded-full transition-colors"
                        aria-label="Toggle Menu"
                    >
                        {isMenuOpen ? (
                            <X size={24} />
                        ) : (
                            <div className="flex flex-col gap-1.5 items-end">
                                <div className="w-6 h-0.5 bg-current"></div>
                                <div className="w-4 h-0.5 bg-current"></div>
                            </div>
                        )}
                    </button>
                </div>
            </motion.nav>

            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: '-100%' }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: '-100%' }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        className="fixed inset-0 bg-black dark:bg-white z-40 flex flex-col items-center justify-center overflow-hidden transition-colors duration-500"
                    >
                        {/* Background Images Layer */}
                        <div className="absolute inset-0 z-0 pointer-events-none">
                            <AnimatePresence>
                                {hoveredLink && (
                                    <motion.div
                                        key={hoveredLink}
                                        initial={{ opacity: 0, scale: 1.1 }}
                                        animate={{ opacity: 0.4, scale: 1 }} // Low opacity "minimal showing"
                                        exit={{ opacity: 0, scale: 1.05 }}
                                        transition={{ duration: 0.4 }}
                                        className="absolute inset-0 bg-cover bg-center"
                                        style={{
                                            backgroundImage: `url(${navLinks.find(l => l.name === hoveredLink)?.image})`,
                                            filter: 'grayscale(100%)' // Black and white for consistency
                                        }}
                                    />
                                )}
                            </AnimatePresence>
                        </div>

                        <div className="flex flex-col gap-8 text-center relative z-10">
                            {navLinks.map((link, index) => (
                                <motion.a
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsMenuOpen(false)}
                                    onMouseEnter={() => setHoveredLink(link.name)}
                                    onMouseLeave={() => setHoveredLink(null)}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 10 }}
                                    transition={{ delay: 0.1 * index, duration: 0.4 }}
                                    className="text-5xl md:text-7xl font-black text-white dark:text-black uppercase tracking-tighter hover:text-white dark:hover:text-black transition-colors cursor-none"
                                >
                                    {link.name}
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
