import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const Hero = () => {
    const containerRef = useRef(null);
    const text1Ref = useRef(null);
    const text2Ref = useRef(null);
    const ctaRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Staggered fade up animation
            const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

            tl.fromTo(
                [text1Ref.current, text2Ref.current, ctaRef.current],
                { y: 60, opacity: 0 },
                { y: 0, opacity: 1, duration: 1.2, stagger: 0.15, delay: 0.2 }
            );
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={containerRef}
            className="relative w-full h-dvh flex items-end pb-24 px-6 md:px-16"
        >
            {/* Background Image with Heavy Gradient Overlay */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
                style={{
                    // Using an Unsplash placeholder matching the abstract 3d terraforming raw vibe
                    backgroundImage: 'url("https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop")'
                }}
            >
                <div className="absolute inset-0 bg-linear-to-t from-obsidian via-obsidian/60 to-transparent" />
            </div>

            {/* Content - Bottom Left Third */}
            <div className="relative z-10 w-full max-w-4xl flex flex-col items-start gap-6">
                <div className="flex flex-col leading-none">
                    <h1
                        ref={text1Ref}
                        className="text-4xl md:text-5xl lg:text-7xl font-sans font-bold tracking-tight text-ghost uppercase"
                    >
                        Designing the
                    </h1>
                    <h2
                        ref={text2Ref}
                        className="drama text-6xl md:text-8xl lg:text-[9rem] font-serif text-ghost mt-2"
                    >
                        Digital Worlds.
                    </h2>
                </div>

                <button
                    ref={ctaRef}
                    className="mt-4 relative overflow-hidden bg-white text-obsidian px-8 py-4 rounded-full text-lg font-medium transition-transform duration-300 hover:scale-[1.03] group flex items-center gap-3"
                    style={{ transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)' }}
                >
                    <span className="relative z-10">Start Project</span>
                    <span className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                    <svg className="w-5 h-5 relative z-10 group-hover:text-white transition-colors duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                        <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                </button>
            </div>
        </section>
    );
};

export default Hero;
