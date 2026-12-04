"use client";

import { useSyncExternalStore } from "react";

/**
 * The ambient tanpura drone. Off by default; only starts after the visitor
 * chooses it (a user gesture), fades in and out gently.
 */
let audio: HTMLAudioElement | null = null;
let on = false;
let fadeRaf = 0;
const subs = new Set<() => void>();
const emit = () => subs.forEach((f) => f());

function el() {
  if (!audio) {
    audio = new Audio("/audio/tanpura-drone.m4a");
    audio.loop = true;
    audio.preload = "none";
    audio.volume = 0;
  }
  return audio;
}

function fadeTo(target: number, ms: number, done?: () => void) {
  const a = el();
  cancelAnimationFrame(fadeRaf);
  const from = a.volume, t0 = performance.now();
  const step = (t: number) => {
    const k = Math.min(1, (t - t0) / ms);
    a.volume = from + (target - from) * k;
    if (k < 1) fadeRaf = requestAnimationFrame(step);
    else done?.();
  };
  fadeRaf = requestAnimationFrame(step);
}

export const drone = {
  play() {
    const a = el();
    on = true;
    emit();
    a.play().then(() => fadeTo(0.5, 2400)).catch(() => {
      on = false;
      emit();
    });
  },
  stop() {
    on = false;
    emit();
    fadeTo(0, 900, () => audio?.pause());
  },
  toggle() {
    if (on) drone.stop();
    else drone.play();
  },
  isOn: () => on,
};

export function useDrone() {
  return useSyncExternalStore(
    (cb) => {
      subs.add(cb);
      return () => subs.delete(cb);
    },
    () => on,
    () => false,
  );
}
