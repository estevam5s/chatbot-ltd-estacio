"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
/** Entradas ligadas à rolagem. Sem JavaScript ou com movimento reduzido, tudo aparece parado. */
export function Efeitos() {
  const rota = usePathname();
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger); const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const $ = (s: string) => document.querySelectorAll<HTMLElement>(`.site ${s}`), ini = (e: Element, s = "top 88%") => ({ trigger: e, start: s, once: true });
      $("[data-sobe]").forEach((e) => gsap.from(e, { y: 40, opacity: 0, duration: 0.9, delay: Number(e.dataset.sobe || 0), ease: "power3.out", scrollTrigger: ini(e) }));
      $("[data-fila]").forEach((e) => gsap.from(e.children, { y: 44, opacity: 0, duration: 0.8, stagger: 0.08, ease: "power3.out", clearProps: "transform", scrollTrigger: ini(e) }));
      $("[data-conta]").forEach((e) => { const o = { v: 0 }; gsap.to(o, { v: Number(e.dataset.conta), duration: 1.5, ease: "power2.out", onUpdate: () => { e.textContent = String(Math.round(o.v)); }, scrollTrigger: ini(e) }); });
      $(".trilho-l").forEach((e) => gsap.fromTo(e, { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: e.parentElement, start: "top 65%", end: "bottom 60%", scrub: 0.5 } }));
      $("[data-anda]").forEach((e) => gsap.fromTo(e, { yPercent: Number(e.dataset.anda) }, { yPercent: -Number(e.dataset.anda), ease: "none", scrollTrigger: { trigger: e, start: "top bottom", end: "bottom top", scrub: 0.6 } }));
    });
    const o = new IntersectionObserver((l) => l.forEach((x) => { if (x.isIntersecting) { x.target.setAttribute("data-vista", ""); o.unobserve(x.target); } }), { threshold: 0.45 }); document.querySelectorAll(".site .etapa").forEach((e) => o.observe(e));
    const t = setTimeout(() => ScrollTrigger.refresh(), 700); return () => { clearTimeout(t); o.disconnect(); mm.revert(); };
  }, [rota]);
  return null;
}
