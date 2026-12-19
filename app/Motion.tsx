"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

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
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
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
