import React from 'react';

const Footer = () => {
    return (
        <footer className="relative w-full bg-[#050505] pt-24 pb-12 px-6 md:px-16 rounded-t-[4rem] flex flex-col items-center overflow-hidden border-t border-white/5">
            {/* Background grain explicitly for footer to make it feel dense */}
            <div className="absolute inset-0 z-0 opacity-10 mix-blend-overlay pointer-events-none" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1543881525-eb43fbbe8709?q=80&w=2670&auto=format&fit=crop")', backgroundSize: 'cover' }} />

            <div className="relative z-10 w-full max-w-7xl flex flex-col md:flex-row justify-between items-start gap-16 mb-24">

                {/* Left Column: Brand & Tagline */}
                <div className="flex flex-col gap-6 max-w-sm">
                    <h2 className="text-4xl font-sans font-bold tracking-widest uppercase">BELUN</h2>
                    <p className="text-ghost/50 text-sm leading-relaxed font-sans">
                        A creative studio where brands and stories move off-trails. Designing the digital worlds of tomorrow.
                    </p>
                    <button className="mt-4 relative overflow-hidden bg-accent text-ghost px-8 py-4 rounded-full text-sm font-medium transition-transform duration-300 hover:scale-[1.03] group w-fit" style={{ transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)' }}>
                        <span className="relative z-10">Get in touch</span>
                        <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out rounded-full" />
                    </button>
                </div>

                {/* Right Columns: Links */}
                <div className="flex flex-wrap gap-16 md:gap-24">
                    <div className="flex flex-col gap-4">
                        <h4 className="font-mono text-xs tracking-widest text-ghost/40 mb-2">INDEX</h4>
                        <a href="#projects" className="text-sm hover:text-accent transition-colors duration-300">Projects</a>
                        <a href="#philosophy" className="text-sm hover:text-accent transition-colors duration-300">Philosophy</a>
                        <a href="#protocol" className="text-sm hover:text-accent transition-colors duration-300">Protocol</a>
                    </div>

                    <div className="flex flex-col gap-4">
                        <h4 className="font-mono text-xs tracking-widest text-ghost/40 mb-2">SOCIAL</h4>
                        <a href="#" className="text-sm hover:text-accent transition-colors duration-300">Instagram</a>
                        <a href="#" className="text-sm hover:text-accent transition-colors duration-300">LinkedIn</a>
                        <a href="#" className="text-sm hover:text-accent transition-colors duration-300">Twitter (X)</a>
                    </div>

                    <div className="flex flex-col gap-4">
                        <h4 className="font-mono text-xs tracking-widest text-ghost/40 mb-2">LEGAL</h4>
                        <a href="#" className="text-sm hover:text-accent transition-colors duration-300">Privacy Policy</a>
                        <a href="#" className="text-sm hover:text-accent transition-colors duration-300">Terms of Service</a>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="relative z-10 w-full max-w-7xl flex flex-col-reverse md:flex-row justify-between items-center gap-6 pt-8 border-t border-white/10">
                <p className="text-xs text-ghost/40 font-mono tracking-wider">
                    © {new Date().getFullYear()} BELUN. ALL RIGHTS RESERVED.
                </p>

                {/* Operational Status Indicator */}
                <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10">
                    <div className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                    </div>
                    <span className="text-[10px] font-mono tracking-widest text-ghost/70">SYSTEM OPERATIONAL</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
