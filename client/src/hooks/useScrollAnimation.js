import { useEffect, useRef } from 'react';

/**
 * High-Fidelity Scroll-driven frame animation for the website background.
 * Cycles through 121 frames (ezgif-frame-000.jpg .. ezgif-frame-120.jpg) in /image/.
 */
const TOTAL_FRAMES = 121;
const FRAME_PATH = '/image/ezgif-frame-';
const BATCH_SIZE = 41;

const preloadFrameBatch = (startIdx, endIdx, frames) => {
  for (let i = startIdx; i <= endIdx && i < TOTAL_FRAMES; i++) {
    if (frames[i]) continue;
    const img = new Image();
    img.decoding = 'async';
    img.src = `${FRAME_PATH}${String(i).padStart(3, '0')}.jpg`;
    if ('decode' in img) img.decode().catch(() => { });
    frames[i] = img;
  }
};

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
      desynchronized: true,
    });
    if (!ctx) return;

    const frames = new Array(TOTAL_FRAMES).fill(null);
    framesRef.current = frames;

    // Load first batch immediately (000..040)
    preloadFrameBatch(0, BATCH_SIZE - 1, frames);

    const drawFrame = (frameIndex, dimAmount) => {
      const idx = Math.max(0, Math.min(frameIndex, TOTAL_FRAMES - 1));
      let img = framesRef.current[idx];
      if (!img || !img.complete || img.naturalWidth === 0) {
        for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
          const prev = framesRef.current[idx - offset];
          if (prev && prev.complete && prev.naturalWidth > 0) { img = prev; break; }
          const next = framesRef.current[idx + offset];
          if (next && next.complete && next.naturalWidth > 0) { img = next; break; }
        }
        if (!img || !img.complete || img.naturalWidth === 0) return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';

      ctx.save();
      ctx.scale(dpr, dpr);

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

      ctx.drawImage(img, offsetX, offsetY, drawW, drawH);

      if (dimAmount > 0.005) {
        ctx.fillStyle = `rgba(3, 5, 12, ${Math.min(dimAmount, 0.45).toFixed(3)})`;
        ctx.fillRect(0, 0, w, h);
      }

      ctx.restore();
    };

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      drawFrame(Math.round(currentFrameRef.current), currentDimRef.current);
    };

    // Initial render as soon as frame 000 loads
    resizeCanvas();
    if (framesRef.current[0]) {
      framesRef.current[0].addEventListener('load', resizeCanvas, { once: true });
      if (framesRef.current[0].complete) resizeCanvas();
    }

    if (prefersReducedMotion()) {
      window.addEventListener('resize', resizeCanvas);
      return () => window.removeEventListener('resize', resizeCanvas);
    }

    // Load remaining batches lazily (041..120)
    const loadBatch2 = () => preloadFrameBatch(BATCH_SIZE, BATCH_SIZE * 2 - 1, frames);
    const loadBatch3 = () => preloadFrameBatch(BATCH_SIZE * 2, TOTAL_FRAMES - 1, frames);

    if ('requestIdleCallback' in window) {
      requestIdleCallback(() => { loadBatch2(); requestIdleCallback(loadBatch3); });
    } else {
      setTimeout(loadBatch2, 600);
      setTimeout(loadBatch3, 1500);
    }

    const renderLoop = () => {
      const frameDiff = targetFrameRef.current - currentFrameRef.current;
      const dimDiff = targetDimRef.current - currentDimRef.current;

      const needsFrameUpdate = Math.abs(frameDiff) > 0.01;
      const needsDimUpdate = Math.abs(dimDiff) > 0.005;

      if (needsFrameUpdate || needsDimUpdate) {
        currentFrameRef.current += frameDiff * 0.18;
        currentDimRef.current += dimDiff * 0.12;
        drawFrame(Math.round(currentFrameRef.current), currentDimRef.current);
        requestAnimationFrame(renderLoop);
      } else {
        currentFrameRef.current = targetFrameRef.current;
        currentDimRef.current = targetDimRef.current;
        drawFrame(Math.round(currentFrameRef.current), currentDimRef.current);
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

      targetFrameRef.current = scrollFraction * (TOTAL_FRAMES - 1);

      const heroThreshold = window.innerHeight * 0.6;
      if (scrollTop <= 100) {
        targetDimRef.current = 0;
      } else {
        const progressPastHero = Math.min((scrollTop - 100) / heroThreshold, 1);
        targetDimRef.current = progressPastHero * 0.32;
      }

      if (!isRunningRef.current) {
        isRunningRef.current = true;
        requestAnimationFrame(renderLoop);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', resizeCanvas);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [canvasRef]);
};

export default useScrollAnimation;
