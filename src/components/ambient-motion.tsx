"use client";

import { useThree } from "@react-three/fiber";
import { useEffect, type RefObject } from "react";

/** A small independent clock: ambient motion never advances the scroll story. */
export function AmbientMotion({
  state,
  paused,
}: {
  state: RefObject<{ idleTime: number }>;
  paused: boolean;
}) {
  const { gl, invalidate, size } = useThree();
  const frameRate = size.width < 768 ? 24 : 30;
  useEffect(() => {
    let visible = false;
    let timer: ReturnType<typeof setInterval> | undefined;
    let previous = performance.now();
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const stop = () => {
      if (timer !== undefined) clearInterval(timer);
      timer = undefined;
    };
    const update = () => {
      stop();
      if (!visible || document.hidden || preference.matches || paused) return;
      previous = performance.now();
      timer = setInterval(() => {
        const now = performance.now();
        state.current.idleTime += Math.min((now - previous) / 1000, 0.1);
        previous = now;
        invalidate();
      }, 1000 / frameRate);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(gl.domElement);
    document.addEventListener("visibilitychange", update);
    preference.addEventListener("change", update);
    return () => {
      stop();
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      preference.removeEventListener("change", update);
    };
  }, [state, gl, invalidate, frameRate, paused]);
  return null;
}
