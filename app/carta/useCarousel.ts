import gsap from "gsap";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import type { createCarousel } from "./carousel";

type Carousel = Awaited<ReturnType<typeof createCarousel>>;
type Gesture = { id: number; start: number; last: number; time: number; speed: number; moved: boolean };

export function useCarousel(items: { id: string; image: string }[]) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const panel = useRef<HTMLElement>(null);
  const scene = useRef<Carousel | null>(null);
  const motion = useRef({ position: 0, target: 0, spin: 0, focus: 0, tilt: 0 });
  const drag = useRef<Gesture | null>(null);
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [ready, setReady] = useState(false);
  const count = items.length;

  useEffect(() => {
    const element = canvas.current!;
    const details = panel.current!;
    const state = motion.current;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false, disposed = false, started = false;
    let last = state.position;

    function draw(time: number) {
      if (!scene.current) return;
      const speed = gsap.utils.clamp(-1, 1, (state.position - last) * 9);
      state.tilt += (speed - state.tilt) * 0.13;
      last = state.position;
      scene.current.render(state.position, state.focus, state.spin, time, state.tilt);
    }

    function sync() {
      gsap.ticker.remove(draw);
      if (visible && scene.current && !reduced.matches) gsap.ticker.add(draw);
      else draw(0);
    }

    const resize = new ResizeObserver(() => {
      scene.current?.resize();
      sync();
    });
    const observer = new IntersectionObserver(async ([entry]) => {
      visible = entry.isIntersecting;
      sync();
      if (!visible || started) return;
      started = true;
      try {
        const { createCarousel } = await import("./carousel");
        if (disposed) return;
        const carousel = await createCarousel(element, details, items);
        if (disposed) return carousel.dispose();
        scene.current = carousel;
        carousel.resize();
        sync();
        setReady(true);
      } catch {
        setReady(false);
      }
    });
    function lost() {
      gsap.ticker.remove(draw);
      scene.current?.dispose();
      scene.current = null;
      setReady(false);
    }
    element.addEventListener("webglcontextlost", lost);
    observer.observe(element);
    resize.observe(element);
    resize.observe(details);
    reduced.addEventListener("change", sync);

    return () => {
      disposed = true;
      element.removeEventListener("webglcontextlost", lost);
      observer.disconnect();
      resize.disconnect();
      reduced.removeEventListener("change", sync);
      gsap.ticker.remove(draw);
      gsap.killTweensOf(state);
      scene.current?.dispose();
      scene.current = null;
    };
  }, [items]);

  function update() {
    const { position, focus, spin } = motion.current;
    setIndex(gsap.utils.wrap(0, count, Math.round(position)));
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      scene.current?.render(position, focus, spin, 0, 0);
    }
  }

  function tween(values: gsap.TweenVars) {
    gsap.to(motion.current, {
      duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 0.8,
      ease: "power3.out", overwrite: "auto", onUpdate: update, ...values,
    });
  }

  function settle(target: number) {
    motion.current.target = target;
    tween({ position: target, spin: 0 });
  }

  function move(delta: number) {
    settle(motion.current.target + delta);
  }

  function select(index: number) {
    const current = Math.round(motion.current.position);
    settle(current + gsap.utils.wrap(-count / 2, count / 2, index - current));
  }

  function toggle(open: boolean) {
    setExpanded(open);
    tween({ focus: Number(open), spin: 0, ease: "power3.inOut" });
  }

  function pointerDown(event: PointerEvent<HTMLCanvasElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = {
      id: event.pointerId, start: event.clientX, last: event.clientX,
      time: event.timeStamp, speed: 0, moved: false,
    };
  }

  function pointerMove(event: PointerEvent<HTMLCanvasElement>) {
    const gesture = drag.current;
    if (!gesture || gesture.id !== event.pointerId) return;
    if (!gesture.moved && Math.abs(event.clientX - gesture.start) < 6) return;
    const state = motion.current;
    if (!gesture.moved) gsap.killTweensOf(state, expanded ? "spin" : "position");
    gesture.moved = true;
    const width = event.currentTarget.clientWidth;
    const distance = (event.clientX - gesture.last) / Math.min(width * 0.45, Math.max(230, width * 0.24));
    const elapsed = Math.max(8, event.timeStamp - gesture.time);
    gesture.speed = gsap.utils.interpolate(gesture.speed, distance / elapsed, 0.55);
    gesture.time = event.timeStamp;
    gesture.last = event.clientX;
    if (expanded) state.spin += distance * 3;
    else state.position -= distance;
    update();
  }

  function pointerEnd(event: PointerEvent<HTMLCanvasElement>) {
    const gesture = drag.current;
    if (!gesture || gesture.id !== event.pointerId) return;
    drag.current = null;
    const { spin, position } = motion.current;
    const released = event.type === "pointerup";
    if (gesture.moved) {
      const momentum = released && event.timeStamp - gesture.time < 90
        ? gsap.utils.clamp(-2, 2, gesture.speed * 155) : 0;
      if (expanded) tween({ spin: spin + momentum * 2 });
      else settle(Math.round(position - momentum));
    } else if (released) {
      const { offsetX, offsetY } = event.nativeEvent;
      const hit = scene.current?.hit(offsetX, offsetY) ?? 0;
      if (hit === -1) return;
      const delta = gsap.utils.wrap(-count, count, hit - Math.round(position));
      if (delta && scene.current) settle(Math.round(position) + delta);
      else if (!expanded) toggle(true);
    }
  }

  return {
    index, expanded, ready, move, select, toggle, panel,
    stage: {
      ref: canvas, onPointerDown: pointerDown, onPointerMove: pointerMove,
      onPointerUp: pointerEnd, onPointerCancel: pointerEnd,
    },
  };
}
