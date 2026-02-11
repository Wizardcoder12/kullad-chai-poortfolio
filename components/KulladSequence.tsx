"use client";
import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, useSpring, motion, AnimatePresence } from "framer-motion";

const FRAME_COUNT = 120;
const BG_COLOR = "#050505";

export default function KulladSequence() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [loadProgress, setLoadProgress] = useState(0);

    // 1. Scroll & Smooth Interpolation
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    // 2. Text Opacity & Y-Axis Transforms
    const opacityA = useTransform(smoothProgress, [0, 0.1, 0.15, 0.25], [0, 1, 1, 0]);
    const yA = useTransform(smoothProgress, [0, 0.1, 0.15, 0.25], [20, 0, 0, -20]);

    const opacityB = useTransform(smoothProgress, [0.3, 0.35, 0.45, 0.5], [0, 1, 1, 0]);
    const yB = useTransform(smoothProgress, [0.3, 0.35, 0.45, 0.5], [20, 0, 0, -20]);

    const opacityC = useTransform(smoothProgress, [0.55, 0.6, 0.7, 0.75], [0, 1, 1, 0]);
    const yC = useTransform(smoothProgress, [0.55, 0.6, 0.7, 0.75], [20, 0, 0, -20]);

    const opacityD = useTransform(smoothProgress, [0.8, 0.85, 0.95, 1], [0, 1, 1, 0]);

    // 3. Image Preloading
    useEffect(() => {
        let loadedCount = 0;
        const loadedImages: HTMLImageElement[] = [];

        for (let i = 0; i < FRAME_COUNT; i++) {
            const img = new Image();
            img.src = `/sequence/frame_${i}.gif`;
            img.onload = () => {
                loadedCount++;
                setLoadProgress(Math.floor((loadedCount / FRAME_COUNT) * 100));
                if (loadedCount === FRAME_COUNT) {
                    setImages(loadedImages);
                    setIsLoading(false);
                }
            };
            loadedImages[i] = img;
        }
    }, []);

    // 4. Canvas Drawing Logic
    useEffect(() => {
        const render = () => {
            const context = canvasRef.current?.getContext("2d");
            if (context && images.length > 0) {
                const frameIndex = Math.floor(smoothProgress.get() * (FRAME_COUNT - 1));
                const img = images[frameIndex];

                const canvas = canvasRef.current!;
                const { width, height } = canvas;

                // Responsive Contain Logic
                const imgRatio = img.width / img.height;
                const canvasRatio = width / height;
                let dWidth, dHeight, dx, dy;

                if (imgRatio > canvasRatio) {
                    dWidth = width;
                    dHeight = width / imgRatio;
                } else {
                    dHeight = height;
                    dWidth = height * imgRatio;
                }

                dx = (width - dWidth) / 2;
                dy = (height - dHeight) / 2;

                context.clearRect(0, 0, width, height);
                context.fillStyle = BG_COLOR;
                context.fillRect(0, 0, width, height);
                context.drawImage(img, dx, dy, dWidth, dHeight);
            }
            requestAnimationFrame(render);
        };

        const requestID = requestAnimationFrame(render);
        return () => cancelAnimationFrame(requestID);
    }, [images, smoothProgress]);

    return (
        <div ref={containerRef} className="relative h-[500vh] bg-[#050505]">
            {/* Loading Overlay */}
            <AnimatePresence>
                {isLoading && (
                    <motion.div
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505]"
                    >
                        <div className="w-48 h-[2px] bg-white/10 overflow-hidden relative">
                            <motion.div
                                className="absolute inset-y-0 left-0 bg-white"
                                style={{ width: `${loadProgress}%` }}
                            />
                        </div>
                        <p className="mt-4 text-[10px] tracking-[0.2em] text-white/40 uppercase">Brewing Sequence... {loadProgress}%</p>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
                <canvas
                    ref={canvasRef}
                    width={1920}
                    height={1080}
                    className="w-full h-full object-contain"
                />

                {/* Text Overlays */}
                <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center px-10">

                    <motion.div style={{ opacity: opacityA, y: yA }} className="text-center absolute">
                        <h2 className="text-6xl md:text-8xl font-serif mb-4 italic">Tradition, Re-Engineered.</h2>
                        <p className="text-white/50 text-xl tracking-widest uppercase">One drop. Total clarity.</p>
                    </motion.div>

                    <motion.div style={{ opacity: opacityB, y: yB }} className="max-w-md self-start absolute left-20">
                        <h2 className="text-5xl font-bold mb-4">THE EARTHEN VESSEL.</h2>
                        <p className="text-white/60 leading-relaxed">Hand-thrown terracotta, kiln-fired to a specific porosity that breathes life into the tea.</p>
                    </motion.div>

                    <motion.div style={{ opacity: opacityC, y: yC }} className="max-w-md self-end absolute right-20">
                        <h2 className="text-5xl font-bold mb-4">ANATOMY OF AROMA.</h2>
                        <p className="text-white/60 leading-relaxed">No hidden ingredients. Just the raw, honest elements of the earth.</p>
                    </motion.div>

                    <motion.div style={{ opacity: opacityD }} className="text-center absolute">
                        <h2 className="text-6xl md:text-8xl font-bold mb-8">ENGINEERED FOR THE SOUL.</h2>
                        <button className="pointer-events-auto px-12 py-4 border border-white/20 bg-white/5 backdrop-blur-md hover:bg-white hover:text-black transition-all duration-500 tracking-[0.3em] uppercase text-xs">
                            Experience the Brew
                        </button>
                    </motion.div>

                </div>
            </div>
        </div>
    );
}
