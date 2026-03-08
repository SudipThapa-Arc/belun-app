import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// --- SVG Animations ---

const MotifRotating = () => {
    return (
        <div className="w-full h-full flex items-center justify-center relative">
            <svg viewBox="0 0 100 100" className="w-[80%] h-[80%] origin-center animate-[spin_20s_linear_infinite]" fill="none" stroke="currentColor" strokeWidth="0.5">
                <circle cx="50" cy="50" r="40" strokeDasharray="4 4" className="text-white/20" />
                <circle cx="50" cy="50" r="30" strokeDasharray="2 6" className="text-white/40" />
                <circle cx="50" cy="50" r="20" strokeDasharray="10 2" className="text-accent" />
                <path d="M50 10 L50 90 M10 50 L90 50" strokeDasharray="1 5" className="text-white/10" />
                {/* Hexagon */}
                <path d="M50 15 L80 32 L80 68 L50 85 L20 68 L20 32 Z" stroke="rgba(255,255,255,0.1)" />
            </svg>
        </div>
    );
};

const GridScanner = () => {
    return (
        <div className="w-full h-full flex items-center justify-center relative overflow-hidden bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-size-[20px_20px]">
            <div className="absolute top-0 left-0 w-full h-0.5 shadow-[0_0_15px_rgba(182,19,236,0.8)] bg-accent animate-[scan_3s_ease-in-out_infinite]" />
            <style>{`
        @keyframes scan {
          0%, 100% { top: 0%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          50% { top: 100%; opacity: 0.8; }
        }
      `}</style>
            <div className="absolute inset-0 bg-linear-to-t from-surface via-transparent to-surface" />
        </div>
    );
};

const WaveformPulse = () => {
    return (
        <div className="w-full h-full flex items-center justify-center relative overflow-hidden">
            <svg viewBox="0 0 200 100" className="w-full h-[60%]" fill="none" stroke="currentColor" strokeWidth="1">
                <path
                    d="M0 50 L40 50 L50 20 L60 80 L70 50 L130 50 L140 10 L150 90 L160 50 L200 50"
                    className="text-accent drop-shadow-[0_0_10px_rgba(182,19,236,0.4)]"
                    style={{
                        strokeDasharray: 300,
                        strokeDashoffset: 300,
                        animation: 'dash 3s linear infinite'
                    }}
                />
                <path
                    d="M0 50 L200 50"
                    strokeDasharray="2 4"
                    className="text-white/10"
                />
            </svg>
            <style>{`
        @keyframes dash {
          to { stroke-dashoffset: 0; }
        }
      `}</style>
        </div>
    );
};

// --- Main Protocol Section ---

const Protocol = () => {
    const containerRef = useRef(null);
    const cardsRef = useRef([]);

    const steps = [
        {
            num: '01',
            title: 'Strategy & Blueprinting',
            desc: 'Defining the structural metadata and narrative algorithms. Aligning creative vision with system architecture.',
            Visual: MotifRotating
        },
        {
            num: '02',
            title: 'Architectural Design',
            desc: 'Constructing the high-fidelity interface layers. Raw brutalist forms combined with hyper-refined typography.',
            Visual: GridScanner
        },
        {
            num: '03',
            title: 'Digital Refinement',
            desc: 'Injecting kinetic energy across all interactive vectors. Micro-interactions optimized for cognitive impact.',
            Visual: WaveformPulse
        }
    ];

    useEffect(() => {
        let ctx = gsap.context(() => {
            const cards = cardsRef.current;

            cards.forEach((card, index) => {
                if (index === 0) return; // First card doesn't animate itself, it gets animated by the next one

                const prevCard = cards[index - 1];

                gsap.to(prevCard, {
                    scale: 0.9,
                    opacity: 0.5,
                    filter: 'blur(20px)',
                    ease: "none",
                    scrollTrigger: {
                        trigger: card,
                        start: "top bottom",
                        end: "top top",
                        scrub: true,
                    }
                });
            });

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} id="protocol" className="relative w-full bg-obsidian py-24">
            {/* 
        To achieve the stacking effect without pinning the entire massive container directly 
        (which can break layout easily), we use position: sticky for each card. 
        The GSAP ScrollTrigger then animates the scale/blur of the previous card as the next one comes up.
      */}
            <div className="max-w-5xl mx-auto px-6 md:px-16 flex flex-col gap-[50vh] pb-[50vh]">
                {steps.map((step, index) => (
                    <div
                        key={index}
                        ref={el => cardsRef.current[index] = el}
                        className="sticky top-24 w-full h-[70vh] rounded-3xl bg-surface border border-white/5 overflow-hidden flex flex-col md:flex-row shadow-2xl origin-top"
                    >
                        {/* Visual Half */}
                        <div className="w-full md:w-1/2 h-1/2 md:h-full relative bg-obsidian/50 border-b md:border-b-0 md:border-r border-white/5">
                            <step.Visual />
                        </div>

                        {/* Text Half */}
                        <div className="w-full md:w-1/2 h-1/2 md:h-full p-8 md:p-16 flex flex-col justify-center gap-6">
                            <div className="font-mono text-accent text-sm md:text-base tracking-[0.2em] border border-accent/30 rounded-full px-4 py-1 w-fit">
                                PHASE {step.num}
                            </div>
                            <h3 className="font-sans font-bold text-3xl md:text-5xl tracking-tight text-balance">
                                {step.title}
                            </h3>
                            <p className="text-ghost/60 font-sans font-light leading-relaxed max-w-sm text-sm md:text-base">
                                {step.desc}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Protocol;
