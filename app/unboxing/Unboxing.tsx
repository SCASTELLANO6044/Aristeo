"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function Unboxing({ children }: { children: ReactNode }) {
  const section = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const wrapper = section.current!;
    const origin = wrapper.querySelector<HTMLElement>(".visit-box")!;
    const track = wrapper.querySelector<HTMLElement>(".unboxing")!;
    const image = track.querySelector("img")!;
    const canvas = wrapper.querySelector("canvas")!;
    const media = gsap.matchMedia();
    const destination = track.querySelector<HTMLElement>("#obrador")!;
    const alignStory = () => requestAnimationFrame(() => {
      if (!track.isConnected) return;
      const smoother = ScrollSmoother.get();
      if (smoother) smoother.scrollTo(destination, false, "top top");
      else destination.scrollIntoView({ behavior: "instant" });
    });

    media.add("(prefers-reduced-motion: no-preference)", () => {
      if (!destination.offsetTop) return;
      if (Math.abs(track.getBoundingClientRect().top) < 1) alignStory();
      let cancelled = false;
      let travel = destination.offsetTop;
      let scene: Awaited<ReturnType<typeof import("./scene").createScene>> | undefined;
      let animation: gsap.core.Timeline | undefined;

      async function load() {
        try {
          const { createScene } = await import("./scene");
          if (cancelled) return;
          const box = await createScene(canvas, origin, image);
          if (cancelled) return box.dispose();
          scene = box;

          const state = { progress: 0 };
          const draw = () => {
            const active = state.progress > 0.0005 && state.progress < 0.9995;
            wrapper.toggleAttribute("data-rendering", active);
            if (active) box.render(state.progress);
          };
          const resize = () => {
            travel = destination.offsetTop;
            box.resize();
            draw();
          };
          animation = gsap.timeline({
            scrollTrigger: {
              trigger: wrapper,
              start: "top top",
              endTrigger: destination,
              end: "top top",
              scrub: ScrollSmoother.get() ? true : 0.32,
              onRefresh: resize,
            },
          });
          animation.to(state, { progress: 1, duration: 1, ease: "none", onUpdate: draw })
            .from(track.querySelectorAll("h2, p"), {
              y: 34, opacity: 0, duration: 0.15, stagger: 0.03, ease: "power2.out",
            }, 0.82);
          resize();
        } catch {
          if (!cancelled) fallback();
        }
      }

      function fallback() {
        const top = track.getBoundingClientRect().top;
        const inStory = top <= 0 && top >= -destination.offsetTop - 1;
        cleanup();
        track.setAttribute("data-static", "");
        ScrollTrigger.refresh();
        if (inStory || location.hash === "#obrador") alignStory();
      }

      canvas.addEventListener("webglcontextlost", fallback);
      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          void load();
        }
      }, { rootMargin: "75% 0px" });
      observer.observe(wrapper);

      function cleanup() {
        cancelled = true;
        observer.disconnect();
        canvas.removeEventListener("webglcontextlost", fallback);
        animation?.revert();
        scene?.dispose();
        wrapper.removeAttribute("data-rendering");
      }

      return () => {
        if (cancelled) return;
        cleanup();
        const top = track.getBoundingClientRect().top;
        if (!destination.offsetTop && top <= 0 && top >= -travel - 1) alignStory();
      };
    });

    return () => media.revert();
  }, []);

  return (
    <div className="visit-story" ref={section}>
      {children}
      <div className="box-stage" aria-hidden="true">
        <canvas />
      </div>
    </div>
  );
}
