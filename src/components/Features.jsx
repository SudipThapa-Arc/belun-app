import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

// --- Card 1: Diagnostic Shuffler ---
// 3 overlapping cards that cycle vertically using array logic every 3s
const DiagnosticShuffler = () => {
    const [cards, setCards] = useState([
        { id: 1, label: 'Geo-Spatial Scanning', status: 'Active' },
        { id: 2, label: 'Atmospheric Data', status: 'Pending' },
        { id: 3, label: 'Mineral Composition', status: 'Analyzing' },
    ]);

    useEffect(() => {
        const interval = setInterval(() => {
            setCards((prev) => {
                const newCards = [...prev];
                const last = newCards.pop();
                newCards.unshift(last);
                return newCards;
            });
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="relative h-64 w-full flex items-center justify-center perspective-1000">
            {cards.map((card, index) => {
                // Calculate dynamic styles based on index (0 is front, 2 is back)
                const yOffset = index * 20;
                const scale = 1 - index * 0.05;
                const opacity = 1 - index * 0.2;
                const zIndex = 30 - index;

                return (
                    <div
                        key={card.id}
                        className="absolute rounded-2xl bg-surface border border-white/10 p-6 w-full max-w-70 shadow-2xl transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] flex flex-col gap-2"
                        style={{
                            transform: `translateY(${yOffset}px) scale(${scale})`,
                            opacity,
                            zIndex,
                        }}
                    >
                        <div className="flex justify-between items-center mb-4">
                            <span className="font-mono text-xs text-ghost/50">SYS.0{card.id}</span>
                            <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded-full ${index === 0 ? 'bg-accent/20 text-accent' : 'bg-white/5 text-white/40'}`}>
                                {card.status}
                            </span>
                        </div>
                        <h4 className="font-sans font-bold text-lg">{card.label}</h4>
                        <div className="h-1 w-full bg-white/5 rounded-full mt-2 overflow-hidden">
                            <div
                                className="h-full bg-accent transition-all duration-3000 ease-linear"
                                style={{ width: index === 0 ? '100%' : '0%' }}
                            />
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

// --- Card 2: Telemetry Typewriter ---
// Monospace live text feed typing out messages
const TelemetryTypewriter = () => {
    const containerRef = useRef(null);
    const textRef = useRef(null);
    const cursorRef = useRef(null);
    const [messages] = useState([
        "INITIATING DATA CALCULATION...",
        "PROCESSING 1.4TB ENVIRONMENTAL METRICS...",
        "CORRELATING VARIABLES...",
        "SYSTEM OPTIMAL."
    ]);
    const [currentMsgIndex, setCurrentMsgIndex] = useState(0);

    useEffect(() => {
        // Blinking cursor
        const cursorAnim = gsap.to(cursorRef.current, {
            opacity: 0,
            repeat: -1,
            yoyo: true,
            duration: 0.5,
            ease: "steps(1)"
        });

        const chars = messages[currentMsgIndex].split("");
        let currentText = "";

        // Typewriter effect
        textRef.current.innerHTML = "";
        const typeInterval = setInterval(() => {
            if (chars.length > 0) {
                currentText += chars.shift();
                textRef.current.innerHTML = currentText;
            } else {
                clearInterval(typeInterval);
                // Wait then next message
                setTimeout(() => {
                    setCurrentMsgIndex((prev) => (prev + 1) % messages.length);
                }, 2000);
            }
        }, 50);

        return () => {
            cursorAnim.kill();
            clearInterval(typeInterval);
        };
    }, [currentMsgIndex, messages]);

    return (
        <div className="h-64 w-full bg-black/40 rounded-2xl border border-white/5 p-6 flex flex-col font-mono relative overflow-hidden group">
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-xs tracking-widest text-ghost/60">LIVE FEED</span>
                </div>
                <span className="text-xs text-ghost/40">PORT: 8080</span>
            </div>

            <div className="flex-1 text-sm text-green-400 leading-relaxed tracking-tight">
                <span className="text-ghost/30 mr-2">{'>'}</span>
                <span ref={textRef}></span>
                <span ref={cursorRef} className="inline-block w-2 h-4 bg-accent align-middle ml-1" />
            </div>

            {/* Grid overlay for aesthetic */}
            <div className="absolute inset-0 pointer-events-none opacity-5"
                style={{ backgroundImage: 'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
        </div>
    );
};

// --- Card 3: Cursor Protocol Scheduler ---
// Weekly grid where SVG cursor clicks a day
const CursorScheduler = () => {
    const containerRef = useRef(null);
    const cursorRef = useRef(null);
    const gridRef = useRef(null);
    const targetDayRef = useRef(null);
    const [activeDay, setActiveDay] = useState(null);

    const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

    useEffect(() => {
        let ctx = gsap.context(() => {
            const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });

            // Start cursor outside
            tl.set(cursorRef.current, { x: 250, y: 200, opacity: 0, scale: 1 });

            // Move in
            tl.to(cursorRef.current, {
                x: 120, y: 70, // Rough coordinates for Wednesday
                opacity: 1,
                duration: 1.2,
                ease: "power2.inOut"
            });

            // Click interaction
            tl.to(cursorRef.current, { scale: 0.8, duration: 0.1 });
            tl.call(() => setActiveDay(3)); // Highlight Wednesday
            tl.to(cursorRef.current, { scale: 1, duration: 0.2 });

            // Move to save button
            tl.to(cursorRef.current, {
                x: 180, y: 180,
                duration: 0.8,
                ease: "power2.inOut"
            });

            // Click save
            tl.to(cursorRef.current, { scale: 0.8, duration: 0.1 });
            tl.to(cursorRef.current, { scale: 1, duration: 0.2 });

            // Fade out
            tl.to(cursorRef.current, { opacity: 0, duration: 0.5 });
            tl.call(() => setActiveDay(null));

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} className="h-64 w-full bg-surface rounded-2xl border border-white/5 p-6 flex flex-col relative overflow-hidden">
            <div className="flex justify-between items-center mb-6">
                <h4 className="font-sans font-bold text-sm tracking-wider uppercase text-ghost/80">Ecosystem Matrix</h4>
                <span className="text-xs font-mono text-accent">AUTO-SYNC</span>
            </div>

            <div className="grid grid-cols-7 gap-2 mb-auto" ref={gridRef}>
                {days.map((day, i) => (
                    <div
                        key={i}
                        ref={i === 3 ? targetDayRef : null}
                        className={`aspect-square rounded-md flex items-center justify-center text-xs font-mono transition-colors duration-300 ${activeDay === i ? 'bg-accent text-white shadow-[0_0_15px_rgba(182,19,236,0.4)]' : 'bg-white/5 text-ghost/40'}`}
                    >
                        {day}
                    </div>
                ))}
            </div>

            <div className="flex justify-end mt-4">
                <div className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-colors duration-300 ${activeDay !== null ? 'bg-white/10 text-ghost' : 'bg-white/5 text-ghost/30'}`}>
                    Deploy Model
                </div>
            </div>

            {/* The Animated Cursor SVG */}
            <div
                ref={cursorRef}
                className="absolute top-0 left-0 w-6 h-6 z-10 pointer-events-none drop-shadow-md"
                style={{ filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.5))' }}
            >
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5.5 3.21V20.8c0 .45.54.67.85.35l4.86-4.86a.5.5 0 01.35-.15h6.42c.45 0 .67-.54.35-.85L6.35 3.35a.5.5 0 00-.85.35z" fill="white" stroke="black" strokeWidth="1.5" strokeLinejoin="round" />
                </svg>
            </div>
        </div>
    );
};

// --- Main Features Section ---
const Features = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.from(".feature-card-wrapper", {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 75%",
                },
                y: 50,
                opacity: 0,
                duration: 0.8,
                stagger: 0.15,
                ease: "power3.out"
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} id="features" className="w-full py-32 px-6 md:px-16 bg-obsidian relative z-10">
            <div className="max-w-7xl mx-auto">

                <div className="mb-20">
                    <h2 className="text-sm font-mono tracking-[0.2em] text-accent mb-4">01. CORE APPARATUS</h2>
                    <h3 className="text-4xl md:text-5xl font-sans font-bold tracking-tight text-balance max-w-2xl">
                        Interactive functional artifacts designed for <span className="drama text-accent text-5xl md:text-6xl">precision control.</span>
                    </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 lg:gap-10">
                    {/* Card 1 */}
                    <div className="feature-card-wrapper flex flex-col gap-6">
                        <DiagnosticShuffler />
                        <div>
                            <h4 className="font-bold text-xl mb-2">Terraforming Activated</h4>
                            <p className="text-ghost/60 text-sm leading-relaxed">Continuous geospacial scanning and dynamic environment adaptation algorithms.</p>
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="feature-card-wrapper flex flex-col gap-6">
                        <TelemetryTypewriter />
                        <div>
                            <h4 className="font-bold text-xl mb-2">Data Calculation</h4>
                            <p className="text-ghost/60 text-sm leading-relaxed">Real-time telemetry and metadata processing pipeline with zero latency drops.</p>
                        </div>
                    </div>

                    {/* Card 3 */}
                    <div className="feature-card-wrapper flex flex-col gap-6">
                        <CursorScheduler />
                        <div>
                            <h4 className="font-bold text-xl mb-2">Ecosystem Modeling</h4>
                            <p className="text-ghost/60 text-sm leading-relaxed">Automated deployment protocols for vegetal matter and complex life simulation.</p>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Features;
