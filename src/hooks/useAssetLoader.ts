import { useEffect, useRef, useState } from "react";
import { LOADER_COPY } from "@/data/fest";

interface UseAssetLoaderOptions {
  enabled: boolean;
  reducedMotion: boolean;
}

interface UseAssetLoaderResult {
  progress: number;
  assetsReady: boolean;
  isComplete: boolean;
}

/**
 * Tracks real asset readiness (fonts, window load, and core images) while
 * respecting a minimum ~1.8s choreography window for the ball-drop loader.
 */
export function useAssetLoader({
  enabled,
  reducedMotion,
}: UseAssetLoaderOptions): UseAssetLoaderResult {
  const [progress, setProgress] = useState(0);
  const [assetsReady, setAssetsReady] = useState(false);
  const [isComplete, setIsComplete] = useState(!enabled);
  const realProgressRef = useRef(0);
  const readyRef = useRef(false);

  useEffect(() => {
    if (!enabled) {
      setProgress(100);
      setAssetsReady(true);
      setIsComplete(true);
      return;
    }

    let cancelled = false;
    setProgress(0);
    setAssetsReady(false);
    setIsComplete(false);
    realProgressRef.current = 0.08;
    readyRef.current = false;

    const assets = LOADER_COPY.assetsToPreload;
    const totalTasks = assets.length + 2; // images + fonts + document load
    let completedTasks = 0;

    const markTask = () => {
      if (cancelled) return;
      completedTasks += 1;
      realProgressRef.current = Math.min(1, completedTasks / totalTasks);
      if (completedTasks >= totalTasks) {
        readyRef.current = true;
        setAssetsReady(true);
      }
    };

    // 1. Track font readiness
    if (document.fonts?.ready) {
      document.fonts.ready.then(markTask, markTask);
    } else {
      markTask();
    }

    // 2. Track window load readiness
    let onWinLoad: (() => void) | null = null;
    if (document.readyState === "complete") {
      markTask();
    } else {
      onWinLoad = () => {
        if (onWinLoad) window.removeEventListener("load", onWinLoad);
        markTask();
      };
      window.addEventListener("load", onWinLoad);
    }

    // 3. Preload core visual assets
    assets.forEach((src) => {
      const img = new Image();
      img.onload = markTask;
      img.onerror = markTask;
      img.src = src;
    });

    // Safety ceiling so a hung network image never traps the user
    const safetyTimer = window.setTimeout(() => {
      if (!cancelled && !readyRef.current) {
        realProgressRef.current = 1;
        readyRef.current = true;
        setAssetsReady(true);
      }
    }, 3500);

    const minDuration = reducedMotion ? 450 : LOADER_COPY.minDurationMs;
    const startTime = performance.now();
    let rafId = 0;
    let displayValue = 0;

    const tick = (now: number) => {
      if (cancelled) return;
      const elapsed = now - startTime;
      const timeFraction = Math.min(1, elapsed / minDuration);
      const target = readyRef.current
        ? timeFraction * 100
        : Math.min(timeFraction, realProgressRef.current) * 94;

      displayValue += (target - displayValue) * (reducedMotion ? 0.35 : 0.22);
      if (readyRef.current && timeFraction >= 1) {
        displayValue = Math.min(100, Math.max(displayValue + 1.5, 96));
        if (displayValue >= 99.5) displayValue = 100;
      }

      const rounded = Math.min(100, Math.round(displayValue));
      setProgress(rounded);

      if (rounded >= 100 && readyRef.current && timeFraction >= 1) {
        setIsComplete(true);
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      window.clearTimeout(safetyTimer);
      if (onWinLoad) window.removeEventListener("load", onWinLoad);
    };
  }, [enabled, reducedMotion]);

  return { progress, assetsReady, isComplete };
}
