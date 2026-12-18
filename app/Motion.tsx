"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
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
        ".clock img",
        { rotation: -32 },
        {
          rotation: 28,
          ease: "none",
          scrollTrigger: { trigger: ".clock", start: "top bottom", end: "bottom top", scrub: 0.5 },
        },
      );
      gsap.fromTo(
        ".story img",
        { yPercent: 22, rotation: 24 },
        {
          yPercent: -14,
          rotation: -12,
          ease: "none",
          scrollTrigger: { trigger: ".story", start: "top bottom", end: "bottom top", scrub: 0.5 },
        },
      );
      gsap.from(".paper .receipt", {
        yPercent: -100,
        duration: 1.15,
        ease: "power3.out",
        scrollTrigger: { trigger: ".printer", start: "top 85%", once: true },
      });
    });

    return () => {
      header.kill();
      media.revert();
    };
  }, []);

  return null;
}
