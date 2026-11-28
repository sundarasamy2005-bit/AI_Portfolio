import { useEffect, useRef } from 'react';

/**
 * High-Fidelity Scroll-driven frame animation for the website background.
 * Cycles through 168 frames in /image/ folder based on scroll position.
 * Features:
 * - Asynchronous image pre-decoding (GPU-ready bitmap cache)
 * - High-DPI / Retina native resolution scaling
 * - Dynamic scroll-based lighting control (Full vibrant lighting in Home/Hero,
 *   smoothly reduced lighting/ambient dimming across subsequent sections)
 * - Bicubic high-quality image smoothing
 * - Silky smooth 60fps linear interpolation (Lerp)
 */
const TOTAL_FRAMES = 168;
const FRAME_PATH = '/image/ezgif-frame-';

const BATCH_SIZE = 56;

const preloadFrameBatch = (start, end, frames) => {
  for (let i = start; i <= end && i <= TOTAL_FRAMES; i++) {
    const img = new Image();
    img.src = `${FRAME_PATH}${String(i).padStart(3, '0')}.jpg`;
    if ('decode' in img) img.decode().catch(() => {});
    frames[i - 1] = img;
  }
};

const isMobile = () => window.innerWidth < 768;
const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;


const useScrollAnimation = (canvasRef) => {
  const framesRef = useRef([]);
  const targetFrameRef = useRef(0);
  const currentFrameRef = useRef(0);
  const targetDimRef = useRef(0);
  const currentDimRef = useRef(0);
  const isRunningRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', {
      alpha: false,
      desynchronized: true
    });

    if (isMobile() || prefersReducedMotion()) {
      // Static background — skip frame preloading
      isRunningRef.current = false;
      return;
    }

    const frames = new Array(TOTAL_FRAMES).fill(null);
    framesRef.current = frames;

    // Load first batch immediately
    preloadFrameBatch(1, BATCH_SIZE, frames);

    // Load subsequent batches lazily
    const loadBatch2 = () => preloadFrameBatch(BATCH_SIZE + 1, BATCH_SIZE * 2, frames);
    const loadBatch3 = () => preloadFrameBatch(BATCH_SIZE * 2 + 1, TOTAL_FRAMES, frames);

    if ('requestIdleCallback' in window) {
      requestIdleCallback(() => { loadBatch2(); requestIdleCallback(loadBatch3); });
    } else {
      setTimeout(loadBatch2, 1000);
      setTimeout(loadBatch3, 2500);
    }

    const resizeCanvas = () => {
      // Scale canvas buffer to physical device pixels for ultra-sharp rendering
      const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);

      // Ensure canvas CSS dimensions fill viewport
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;

      drawFrame(Math.round(currentFrameRef.current), currentDimRef.current);
    };

    const drawFrame = (frameIndex, dimAmount) => {
      const idx = Math.max(0, Math.min(frameIndex, TOTAL_FRAMES - 1));
      const img = framesRef.current[idx];
      if (!img || !img.complete) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;

      // Enable high-quality bicubic image smoothing
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';

      // Save transform matrix & scale for High-DPI
      ctx.save();
      ctx.scale(dpr, dpr);

      // Cover-fit math (background-size: cover)
      const imgRatio = img.width / img.height;
      const canvasRatio = w / h;

      let drawW, drawH, offsetX, offsetY;
      if (canvasRatio > imgRatio) {
        drawW = w;
        drawH = w / imgRatio;
        offsetX = 0;
        offsetY = (h - drawH) / 2;
      } else {
        drawH = h;
        drawW = h * imgRatio;
        offsetX = (w - drawW) / 2;
        offsetY = 0;
      }

      // Draw primary image frame
      ctx.drawImage(img, offsetX, offsetY, drawW, drawH);

      // Smoothly reduce light effects when leaving Home section into subsequent sections
      if (dimAmount > 0.005) {
        ctx.fillStyle = `rgba(3, 5, 12, ${Math.min(dimAmount, 0.65).toFixed(3)})`;
        ctx.fillRect(0, 0, w, h);
      }

      ctx.restore();
    };

    // Animation Loop with smooth Lerp interpolation for frame & lighting
    const renderLoop = () => {
      const frameDiff = targetFrameRef.current - currentFrameRef.current;
      const dimDiff = targetDimRef.current - currentDimRef.current;

      const needsFrameUpdate = Math.abs(frameDiff) > 0.01;
      const needsDimUpdate = Math.abs(dimDiff) > 0.005;

      if (needsFrameUpdate || needsDimUpdate) {
        currentFrameRef.current += frameDiff * 0.18;
        currentDimRef.current += dimDiff * 0.12;

        drawFrame(
          Math.round(currentFrameRef.current),
          currentDimRef.current
        );
        requestAnimationFrame(renderLoop);
      } else {
        currentFrameRef.current = targetFrameRef.current;
        currentDimRef.current = targetDimRef.current;
        drawFrame(
          Math.round(currentFrameRef.current),
          currentDimRef.current
        );
        isRunningRef.current = false;
      }
    };

    const onScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      const scrollFraction = Math.min(Math.max(scrollTop / maxScroll, 0), 1);

      // Target frame calculated from scroll progress
      targetFrameRef.current = scrollFraction * (TOTAL_FRAMES - 1);

      // Dynamic Light Reduction:
      // Home/Hero (0px - 150px): Full bright lighting (targetDim = 0)
      // Next sections (> 150px): Smoothly transitions to reduced lighting (targetDim = 0.58)
      const heroThreshold = window.innerHeight * 0.6;
      if (scrollTop <= 100) {
        targetDimRef.current = 0;
      } else {
        const progressPastHero = Math.min((scrollTop - 100) / heroThreshold, 1);
        targetDimRef.current = progressPastHero * 0.58;
      }

      if (!isRunningRef.current) {
        isRunningRef.current = true;
        requestAnimationFrame(renderLoop);
      }
    };

    // Initial render when first frame is loaded
    if (framesRef.current[0]) {
      framesRef.current[0].onload = () => resizeCanvas();
      if (framesRef.current[0].complete) resizeCanvas();
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', resizeCanvas);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [canvasRef]);
};

export default useScrollAnimation;
