import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Menu, X } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Navbar = () => {
    const navRef = useRef(null);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Morphing logic
            ScrollTrigger.create({
                start: 'top -50',
                end: 99999,
                toggleClass: {
                    className: 'nav-scrolled',
                    targets: navRef.current,
                },
            });
        }, navRef);

        return () => ctx.revert();
    }, []);

    return (
        <>
            <nav
                ref={navRef}
                className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl z-50 flex items-center justify-between px-6 py-4 rounded-full transition-all duration-500 border border-transparent"
                style={{
                    // Base un-scrolled state
                    backgroundColor: 'transparent',
                    color: 'var(--color-ghost)',
                }}
            >
                <div className="text-xl font-sans tracking-widest font-bold z-10">
                    BELUN
                </div>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-8 text-sm uppercase tracking-widest font-mono">
                    <a href="#projects" className="hover:-translate-y-px transition-transform duration-300">Projects</a>
                    <a href="#philosophy" className="hover:-translate-y-px transition-transform duration-300">Philosophy</a>
                    <a href="#protocol" className="hover:-translate-y-px transition-transform duration-300">Protocol</a>
                </div>

                {/* CTA */}
                <button className="hidden md:flex relative overflow-hidden bg-accent text-ghost px-6 py-2.5 rounded-full text-sm font-medium transition-transform duration-300 hover:scale-[1.03] group z-10" style={{ transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)' }}>
                    <span className="relative z-10">Enter our world</span>
                    <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out rounded-full" />
                </button>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden z-10"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </nav>

            {/* Global Style for Nav Scrolled State override */}
            <style>{`
        .nav-scrolled {
          background-color: rgba(10, 10, 12, 0.7) !important;
          backdrop-filter: blur(16px);
          border-color: rgba(255, 255, 255, 0.1) !important;
        }
      `}</style>

            {/* Mobile Menu Overlay */}
            {isMenuOpen && (
                <div className="fixed inset-0 z-40 bg-obsidian/95 backdrop-blur-md flex flex-col items-center justify-center gap-8 md:hidden">
                    <a href="#projects" onClick={() => setIsMenuOpen(false)} className="text-2xl font-sans tracking-widest">Projects</a>
                    <a href="#philosophy" onClick={() => setIsMenuOpen(false)} className="text-2xl font-sans tracking-widest">Philosophy</a>
                    <a href="#protocol" onClick={() => setIsMenuOpen(false)} className="text-2xl font-sans tracking-widest">Protocol</a>
                    <button className="mt-8 bg-accent text-ghost px-8 py-4 rounded-full text-lg font-medium" onClick={() => setIsMenuOpen(false)}>
                        Enter our world
                    </button>
                </div>
            )}
        </>
    );
};

export default Navbar;
