"use client";

import { useScroll, useTransform, useMotionValueEvent, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const IMAGE_COUNT = 240;
const FRAME_PATH = "/Frames/ezgif-frame-";

export default function HeadphoneScroll() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [loadedCount, setLoadedCount] = useState(0);
    const [isReady, setIsReady] = useState(false);

    // Scroll Progress (0 to 1)
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // Map progress to frame index (1 to 240 then back to 1)
    // 0% -> 50%: Explode (Frame 1 -> 240)
    // 50% -> 100%: Reassemble (Frame 240 -> 1)
    const frameIndex = useTransform(scrollYProgress, [0, 0.5, 1], [1, IMAGE_COUNT, 1]);

    // Preload Images
    useEffect(() => {
        const loadedAll: HTMLImageElement[] = [];
        let loaded = 0;

        for (let i = 1; i <= IMAGE_COUNT; i++) {
            const img = new Image();
            const paddedIndex = i.toString().padStart(3, "0");
            img.src = `${FRAME_PATH}${paddedIndex}.jpg`;
            img.onload = () => {
                loaded++;
                setLoadedCount(loaded);
                if (loaded === IMAGE_COUNT) {
                    setIsReady(true);
                }
            };
            img.onerror = () => {
                console.error(`Failed to load frame ${i}`);
                loaded++;
                if (loaded === IMAGE_COUNT) {
                    setIsReady(true);
                }
            };
            loadedAll[i - 1] = img;
        }
        setImages(loadedAll);
    }, []);

    // Optimized Render Loop
    useMotionValueEvent(frameIndex, "change", (latest) => {
        if (!isReady || !canvasRef.current || images.length !== IMAGE_COUNT) return;

        const frame = Math.round(latest);
        // Clamp to valid range 1-240
        const clampedFrame = Math.min(Math.max(frame, 1), IMAGE_COUNT);

        // Only verify and draw if image exists
        if (images[clampedFrame - 1]) {
            requestAnimationFrame(() => renderFrame(images[clampedFrame - 1]));
        }
    });

    // Initial draw when ready
    useEffect(() => {
        if (isReady && images.length === IMAGE_COUNT && canvasRef.current) {
            const currentFrame = Math.round(frameIndex.get() || 1);
            const clampedFrame = Math.min(Math.max(currentFrame, 1), IMAGE_COUNT);
            if (images[clampedFrame - 1]) renderFrame(images[clampedFrame - 1]);
        }
    }, [isReady, images]);

    const renderFrame = (img: HTMLImageElement) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const dpr = window.devicePixelRatio || 1;
        const w = window.innerWidth;
        const h = window.innerHeight;

        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx.scale(dpr, dpr);
        canvas.style.width = `${w}px`;
        canvas.style.height = `${h}px`;

        // Draw Image logic (contain)
        const imgRatio = img.width / img.height;
        const canvasRatio = w / h;

        let renderW, renderH, offsetX, offsetY;

        if (canvasRatio > imgRatio) {
            // Canvas is wider relative to image -> Match Width (Cover)
            renderW = w;
            renderH = w / imgRatio;
            offsetX = 0;
            offsetY = (h - renderH) / 2;
        } else {
            // Canvas is taller relative to image -> Match Height (Cover)
            renderH = h;
            renderW = h * imgRatio;
            offsetX = (w - renderW) / 2;
            offsetY = 0;
        }

        ctx.clearRect(0, 0, w, h);
        ctx.drawImage(img, offsetX, offsetY, renderW, renderH);
    };

    // Resize Handler
    useEffect(() => {
        const handleResize = () => {
            if (isReady && images.length === IMAGE_COUNT) {
                const currentFrame = Math.round(frameIndex.get());
                const clampedFrame = Math.min(Math.max(currentFrame, 1), IMAGE_COUNT);
                if (images[clampedFrame - 1]) renderFrame(images[clampedFrame - 1]);
            }
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, [isReady, images, frameIndex]);

    return (
        <div id="design" ref={containerRef} className="h-[800vh] relative bg-[#050505] text-white">
            {/* Sticky Canvas Container */}
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                {!isReady && (
                    <div className="absolute inset-0 flex items-center justify-center z-50 bg-[#050505]">
                        <div className="flex flex-col items-center gap-4">
                            <div className="w-12 h-12 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
                            <p className="text-white/40 text-sm tracking-widest uppercase">ZENITH X</p>
                        </div>
                    </div>
                )}
                <canvas ref={canvasRef} className="block w-full h-full" />

                {/* Text Overlays */}
                {isReady && <OverlayText scrollProgress={scrollYProgress} />}
            </div>
        </div>
    );
}

function OverlayText({ scrollProgress }: { scrollProgress: any }) {
    // 0-0.2: Start
    const opacity1 = useTransform(scrollProgress, [0, 0.1, 0.2], [1, 1, 0]);
    const y1 = useTransform(scrollProgress, [0, 0.2], [0, -50]);

    // 0.2-0.4: Explode / Precision
    const opacity2 = useTransform(scrollProgress, [0.15, 0.25, 0.35, 0.45], [0, 1, 1, 0]);
    const y2 = useTransform(scrollProgress, [0.15, 0.45], [50, -50]);

    // 0.55-0.75: Fully Exploded / Drivers
    const opacity3 = useTransform(scrollProgress, [0.45, 0.55, 0.65, 0.75], [0, 1, 1, 0]);
    const y3 = useTransform(scrollProgress, [0.45, 0.75], [50, -50]);

    // 0.8-1.0: Reassemble / End
    const opacity4 = useTransform(scrollProgress, [0.8, 0.9, 1], [0, 1, 1]);
    const y4 = useTransform(scrollProgress, [0.8, 1], [50, 150]); // Move down to clear center

    return (
        <>
            {/* Intro */}
            <motion.div
                style={{ opacity: opacity1, y: y1 }}
                className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none"
            >
                <div className="text-center px-4">
                    <h1 className="text-6xl md:text-9xl font-bold tracking-tighter text-white/90">Zenith X</h1>
                    <p className="mt-4 text-xl md:text-2xl text-white/60 font-light tracking-wide uppercase">The Future of Sound</p>
                </div>
            </motion.div>

            {/* Feature 1 - During Explosion */}
            <motion.div
                style={{ opacity: opacity2, y: y2 }}
                className="absolute inset-0 flex items-center justify-start max-w-7xl mx-auto px-6 md:px-12 z-10 pointer-events-none"
            >
                <div className="max-w-lg">
                    <h2 className="text-4xl md:text-6xl font-semibold tracking-tight text-white/90 mb-4">
                        Precision<br />Mechanics.
                    </h2>
                    <p className="text-white/50 text-lg">Every component machined to microscopic tolerances for zero-distortion audio.</p>
                </div>
            </motion.div>

            {/* Feature 2 - Peak Explosion */}
            <motion.div
                style={{ opacity: opacity3, y: y3 }}
                className="absolute inset-0 flex items-center justify-end max-w-7xl mx-auto px-6 md:px-12 z-10 pointer-events-none"
            >
                <div className="max-w-lg text-right">
                    <h2 className="text-4xl md:text-6xl font-semibold tracking-tight text-white/90 mb-4">
                        Titanium<br />Core.
                    </h2>
                    <p className="text-white/50 text-lg">Ultralight, rigid construction that delivers unparalleled transient response.</p>
                </div>
            </motion.div>
        </>
    )
}
