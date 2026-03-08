import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Helper component to split text into words for animation
const SplitTextReveal = ({ text, className, wordClassName }) => {
    const words = text.split(' ');

    return (
        <span className={`inline-block ${className || ''}`}>
            {words.map((word, i) => (
                <span key={i} className="inline-block overflow-hidden pb-1 mr-[0.25em] align-bottom">
                    <span className={`inline-block translate-y-full split-word ${wordClassName || ''}`}>
                        {word}
                    </span>
                </span>
            ))}
        </span>
    );
};

const Philosophy = () => {
    const sectionRef = useRef(null);
    const textContainerRef = useRef(null);
    const bgRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            // Parallax Background
            gsap.to(bgRef.current, {
                yPercent: 30, // move down slightly as we scroll down
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true
                }
            });

            // Text Reveal Animation
            const words = textContainerRef.current.querySelectorAll('.split-word');

            gsap.to(words, {
                scrollTrigger: {
                    trigger: textContainerRef.current,
                    start: "top 75%",
                },
                y: 0,
                opacity: 1,
                duration: 1,
                stagger: 0.04,
                ease: "power3.out"
            });

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            id="philosophy"
            className="relative w-full min-h-dvh flex items-center justify-center py-32 px-6 md:px-16 overflow-hidden bg-obsidian"
        >
            {/* Background Parallax Layer */}
            <div
                ref={bgRef}
                className="absolute inset-[-20%] z-0 bg-cover bg-center bg-no-repeat opacity-10 grayscale mix-blend-screen"
                style={{
                    // Organic / Terraforming texture
                    backgroundImage: 'url("https://images.unsplash.com/photo-1543881525-eb43fbbe8709?q=80&w=2670&auto=format&fit=crop")'
                }}
            />

            {/* Vignette Overlay to blend edges */}
            <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,transparent_0%,var(--color-obsidian)_80%)]" />

            {/* Content */}
            <div
                ref={textContainerRef}
                className="relative z-10 w-full max-w-5xl flex flex-col gap-12 md:gap-24"
            >
                <div className="flex flex-col max-w-2xl">
                    <h3 className="text-xl md:text-3xl font-sans tracking-tight text-ghost/60 font-light leading-relaxed">
                        <SplitTextReveal text="Most studios focus on:" />
                        <br />
                        <SplitTextReveal text="predictable interfaces and safe templates." />
                    </h3>
                </div>

                <div className="flex flex-col max-w-4xl self-end text-right">
                    <h2 className="text-4xl md:text-7xl lg:text-8xl font-sans font-bold tracking-tight text-balance leading-[1.1]">
                        <SplitTextReveal text="We focus on" />
                        <br />
                        <span className="drama text-accent text-5xl md:text-8xl lg:text-[7.5rem]">
                            <SplitTextReveal text="uncharted trails." />
                        </span>
                    </h2>
                </div>
            </div>
        </section>
    );
};

export default Philosophy;
