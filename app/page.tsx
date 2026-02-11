"use client";
import { motion } from "framer-motion";
import KulladSequence from "@/components/KulladSequence";

export default function Home() {
    return (
        <main className="bg-[#050505]">
            {/* Hero Entrance Padding */}
            <section className="h-screen flex items-center justify-center text-center">
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                >
                    <span className="text-xs tracking-[0.5em] text-white/30 uppercase">Scroll to Begin</span>
                    <div className="mt-4 w-[1px] h-12 bg-gradient-to-b from-white/40 to-transparent mx-auto" />
                </motion.div>
            </section>

            <KulladSequence />

            {/* Footer / Contact */}
            <section className="min-h-screen bg-[#050505] flex flex-col items-center justify-center space-y-12 px-6">
                <div className="text-center space-y-4">
                    <h3 className="text-white/40 text-[10px] tracking-[0.5em] uppercase">Developed By</h3>
                    <h2 className="text-4xl md:text-5xl font-serif italic text-white/90">The Aroma Architect</h2>
                </div>

                <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16">
                    <a
                        href="https://www.instagram.com/_thefuture.dev/"
                        target="_blank"
                        className="group flex flex-col items-center space-y-2"
                    >
                        <span className="text-white/30 text-[10px] tracking-[0.2em] uppercase group-hover:text-white transition-colors">Instagram</span>
                        <span className="text-xl font-light tracking-widest text-white/60 group-hover:text-[#d2691e] transition-colors">@_thefuture.dev</span>
                    </a>

                    <a
                        href="https://github.com/Wizardcoder12"
                        target="_blank"
                        className="group flex flex-col items-center space-y-2"
                    >
                        <span className="text-white/30 text-[10px] tracking-[0.2em] uppercase group-hover:text-white transition-colors">GitHub</span>
                        <span className="text-xl font-light tracking-widest text-white/60 group-hover:text-[#d2691e] transition-colors">Wizardcoder12</span>
                    </a>

                    <a
                        href="mailto:devsaren040210@gmail.com"
                        className="group flex flex-col items-center space-y-2"
                    >
                        <span className="text-white/30 text-[10px] tracking-[0.2em] uppercase group-hover:text-white transition-colors">Email</span>
                        <span className="text-xl font-light tracking-widest text-white/60 group-hover:text-[#d2691e] transition-colors">devsaren040210@gmail.com</span>
                    </a>
                </div>

                <div className="pt-24 opacity-20 text-center">
                    <p className="text-xs tracking-[0.3em] font-light">© 2026 KULLAD CHAI CO. ALL RIGHTS RESERVED.</p>
                </div>
            </section>
        </main>
    );
}
