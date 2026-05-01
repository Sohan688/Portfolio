"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, useMotionValueEvent, motion } from "framer-motion";

const FRAME_COUNT = 75;
const FRAME_PREFIX = "frame_";
const FRAME_SUFFIX = "_delay-0.066s.png";

const getFramePath = (index: number) => {
  const paddedIndex = index.toString().padStart(2, "0");
  return `/sequence/${FRAME_PREFIX}${paddedIndex}${FRAME_SUFFIX}`;
};

export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

  useEffect(() => {
    let loadedCount = 0;
    const loadedImages: HTMLImageElement[] = [];

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.src = getFramePath(i);
      img.onload = () => {
        loadedCount++;
        if (loadedCount === FRAME_COUNT) {
          setLoaded(true);
        }
      };
      loadedImages.push(img);
    }
    setImages(loadedImages);
  }, []);

  const renderFrame = (index: number) => {
    if (!images[index] || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = images[index];
    const canvasRatio = canvas.width / canvas.height;
    const imgRatio = img.width / img.height;

    let drawWidth = canvas.width;
    let drawHeight = canvas.height;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasRatio > imgRatio) {
      drawHeight = canvas.width / imgRatio;
      offsetY = (canvas.height - drawHeight) / 2;
    } else {
      drawWidth = canvas.height * imgRatio;
      offsetX = (canvas.width - drawWidth) / 2;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  };

  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
        renderFrame(Math.round(frameIndex.get()));
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [loaded]);

  useMotionValueEvent(frameIndex, "change", (latest) => {
    if (loaded) {
      renderFrame(Math.round(latest));
    }
  });

  // Parallax Text Animations (5 Sections over 600vh)
  const opacity1 = useTransform(scrollYProgress, [0, 0.1, 0.15], [1, 1, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.15], [0, -100]);

  // Scene 2 Staggered
  const opacity2_1 = useTransform(scrollYProgress, [0.15, 0.20, 0.35, 0.4], [0, 1, 1, 0]);
  const opacity2_2 = useTransform(scrollYProgress, [0.17, 0.22, 0.35, 0.4], [0, 1, 1, 0]);
  const opacity2_3 = useTransform(scrollYProgress, [0.19, 0.24, 0.35, 0.4], [0, 1, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.15, 0.4], [100, -100]);

  // Scene 3 Staggered (Animated Reveal)
  const opacity3_1 = useTransform(scrollYProgress, [0.35, 0.40, 0.55, 0.6], [0, 1, 1, 0]);
  const opacity3_2 = useTransform(scrollYProgress, [0.37, 0.42, 0.55, 0.6], [0, 1, 1, 0]);
  const opacity3_3 = useTransform(scrollYProgress, [0.39, 0.44, 0.55, 0.6], [0, 1, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.35, 0.6], [100, -100]);

  const opacity4 = useTransform(scrollYProgress, [0.55, 0.65, 0.75, 0.8], [0, 1, 1, 0]);
  const y4 = useTransform(scrollYProgress, [0.55, 0.8], [100, -100]);

  const opacity5 = useTransform(scrollYProgress, [0.75, 0.85, 0.95, 1], [0, 1, 1, 0]);
  const y5 = useTransform(scrollYProgress, [0.75, 1], [100, -100]);

  return (
    <div ref={containerRef} className="relative h-[600vh] w-full bg-[#121212]">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">

        {/* Canvas Background */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full z-0" />

        {/* Overlay Darken Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#121212]/80 via-[#121212]/40 to-[#121212] z-0 pointer-events-none" />

        {/* Loading State */}
        {!loaded && (
          <div className="absolute inset-0 flex items-center justify-center z-20 bg-[#121212]">
            <div className="text-white/50 text-sm uppercase tracking-widest animate-pulse">
              Loading Sequence...
            </div>
          </div>
        )}

        {/* Text Sections */}
        <div className="relative z-10 w-full h-full pointer-events-none">

          {/* Scene 1 — Identity */}
          <motion.div style={{ opacity: opacity1, y: y1 }} className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-white drop-shadow-2xl mb-4">
              Hi, I'm Sohan.
            </h1>
            <p className="text-2xl md:text-3xl text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400 font-bold tracking-widest uppercase">
              DevOps Engineer.
            </p>
          </motion.div>

          {/* Scene 2 — What you actually do */}
          <motion.div style={{ y: y2 }} className="absolute inset-0 flex flex-col items-start justify-center p-8 md:p-24 w-full max-w-7xl mx-auto">
            <motion.h2 style={{ opacity: opacity2_1 }} className="text-4xl md:text-6xl font-bold tracking-tighter text-white mb-4">
              I automate infrastructure.
            </motion.h2>
            <motion.h2 style={{ opacity: opacity2_2 }} className="text-4xl md:text-6xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 mb-4">
              I build CI/CD pipelines.
            </motion.h2>
            <motion.h2 style={{ opacity: opacity2_3 }} className="text-4xl md:text-6xl font-bold tracking-tighter text-gray-400">
              I deploy scalable systems.
            </motion.h2>
          </motion.div>

          {/* Scene 3 — Tools (Animated Reveal) */}
          <motion.div style={{ y: y3 }} className="absolute inset-0 flex flex-col items-end justify-center p-8 md:p-24 w-full max-w-7xl mx-auto text-right">
            <motion.p style={{ opacity: opacity3_1 }} className="text-2xl md:text-4xl font-black tracking-widest text-white mb-6 uppercase drop-shadow-lg">
              Docker • Kubernetes • AWS
            </motion.p>
            <motion.p style={{ opacity: opacity3_2 }} className="text-2xl md:text-4xl font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-500 mb-6 uppercase drop-shadow-lg">
              GitHub Actions • Jenkins
            </motion.p>
            <motion.p style={{ opacity: opacity3_3 }} className="text-2xl md:text-4xl font-black tracking-widest text-gray-400 uppercase drop-shadow-lg">
              Prometheus • Grafana
            </motion.p>
          </motion.div>

          {/* Scene 4 — Impact (VERY IMPORTANT) */}
          <motion.div style={{ opacity: opacity4, y: y4 }} className="absolute inset-0 flex flex-col items-center justify-center p-8 w-full text-center">
            <h2 className="text-5xl md:text-7xl lg:text-9xl font-black tracking-tighter text-white mb-6 drop-shadow-2xl">
              From code <span className="text-emerald-400">→</span> to production.
            </h2>
            <p className="text-3xl md:text-5xl lg:text-7xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              In minutes, not hours.
            </p>
          </motion.div>

          {/* Scene 5 — Hook */}
          <motion.div style={{ opacity: opacity5, y: y5 }} className="absolute inset-0 flex flex-col items-center justify-center p-8 w-full max-w-7xl mx-auto text-center">
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-gray-300 mb-6">
              I don't just build apps.
            </h2>
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-red-500 drop-shadow-2xl">
              I make them production-ready.
            </h2>
          </motion.div>

        </div>

      </div>
    </div>
  );
}
