"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { ScrollTrigger } from "gsap/ScrollTrigger";

function smoothPage() {
  const smoother = ScrollSmoother.create({ smooth: 2.3 });
  smoother.wrapper().style.overflow = "clip";

  // The transformed scroll container replaces native sticky positioning.
  const end = document.getElementById("obrador")!;
  for (const selector of [".box-stage canvas", ".story"]) {
    const layer = document.querySelector<HTMLElement>(selector)!;
    const start = layer.parentElement!;
    gsap.fromTo(layer, { position: "relative", y: 0 }, {
      y: () => end.getBoundingClientRect().top - start.getBoundingClientRect().top,
      ease: "none",
      scrollTrigger: {
        trigger: start, start: "top top", endTrigger: end, end: "top top",
        scrub: true, invalidateOnRefresh: true,
      },
    });
  }

  function scrollToHash(smooth: boolean) {
    const target = document.getElementById(location.hash.slice(1));
    if (target) smoother.scrollTo(target, smooth, "top top");
  }

  const navigate = () => scrollToHash(true);
  const repeatLink = (event: MouseEvent) => {
    const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[href^="#"]');
    if (link && link.hash === location.hash && !event.metaKey && !event.ctrlKey && !event.shiftKey) navigate();
  };
  const initial = requestAnimationFrame(() => scrollToHash(false));
  window.addEventListener("hashchange", navigate);
  document.addEventListener("click", repeatLink);

  return () => {
    cancelAnimationFrame(initial);
    window.removeEventListener("hashchange", navigate);
    document.removeEventListener("click", repeatLink);
    smoother.kill();
  };
}

function tiltProduct() {
  const product = document.querySelector<HTMLElement>(".hero-product");
  const cutout = product?.querySelector(".hero-cutout");
  if (!product || !cutout) return;

  const maxTilt = 2;
  const ease = { duration: 0.6, ease: "power2.out" };
  const pitch = gsap.quickTo(cutout, "rotationX", ease);
  const yaw = gsap.quickTo(cutout, "rotationY", ease);
  const lift = gsap.to(cutout, {
    y: -3, scale: 1.005, duration: 0.5, ease: "power2.inOut", paused: true,
  });

  const follow = (event: MouseEvent) => {
    const rect = product.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    pitch((1 - 2 * y) * maxTilt);
    yaw((2 * x - 1) * maxTilt);
  };

  function enter(event: MouseEvent) {
    lift.play();
    follow(event);
  }

  function reset() {
    lift.reverse();
    pitch(0);
    yaw(0);
  }

  product.addEventListener("mouseenter", enter);
  product.addEventListener("mousemove", follow);
  product.addEventListener("mouseleave", reset);
  return () => {
    product.removeEventListener("mouseenter", enter);
    product.removeEventListener("mousemove", follow);
    product.removeEventListener("mouseleave", reset);
  };
}

export function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
    const media = gsap.matchMedia();
    media.add("(pointer: fine) and (prefers-reduced-motion: no-preference)", smoothPage);
    media.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", tiltProduct);
    const header = ScrollTrigger.create({
      start: 32,
      end: "max+=1",
      toggleClass: { targets: "header", className: "scrolled" },
    });

    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.to(".hero-art", {
        yPercent: 12,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal], .cake").forEach((element) => {
        gsap.from(element, {
          y: 38,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: element, start: "top 98%", once: true },
        });
      });

      gsap.fromTo(
        ".order .receipt",
        { "--paper-offset": "-100%" },
        {
          "--paper-offset": "0%",
          ease: "none",
          scrollTrigger: {
            trigger: ".order .printer",
            start: "top 88%",
            end: "top 38%",
            scrub: 0.25,
          },
        },
      );
    });

    return () => {
      header.kill();
      media.revert();
    };
  }, []);

  return null;
}
