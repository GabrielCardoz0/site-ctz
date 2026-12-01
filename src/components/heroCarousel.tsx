"use client";

import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { classNames, whatsappLink } from "@/utils";

type Slide = { img: StaticImageData; firstTitle: string; title: string; description: string };

export default function HeroCarousel({ slides }: { slides: Slide[] }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setActive((i) => (i + 1) % slides.length), 7000);
    return () => clearInterval(t);
  }, [slides.length]);

  return (
    <section className="relative isolate min-h-[560px] overflow-hidden bg-brand-dark text-white md:min-h-[640px]" aria-roledescription="carousel" aria-label="Destaques">
      {slides.map((s, i) => (
        <div key={i} className={classNames("absolute inset-0 transition-opacity duration-1000", i === active ? "opacity-100" : "opacity-0")} aria-hidden={i !== active}>
          <Image src={s.img} alt="" fill sizes="100vw" quality={70} priority={i === 0} className={classNames("object-cover", i === active && "hero-zoom")} />
        </div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/95 via-brand-dark/70 to-brand-dark/20" />

      <div className="container-x relative flex min-h-[560px] items-center md:min-h-[640px]">
        {slides.map((s, i) => (
          <div key={i} className={classNames("max-w-2xl py-16", i === active ? "rise block" : "hidden")}>
            <p className="eyebrow !text-accent">{s.firstTitle}</p>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl">{s.title}</h1>
            <p className="mt-5 max-w-xl text-base text-white/85 md:text-lg">{s.description}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-accent">Solicitar orçamento</a>
              <Link href="/portfolio" className="btn-outline">Ver obras realizadas</Link>
            </div>
          </div>
        ))}
      </div>

      <div className="absolute bottom-6 left-0 right-0">
        <div className="container-x flex gap-2">
          {slides.map((_, i) => (
            <button key={i} type="button" onClick={() => setActive(i)} aria-label={`Ir para o destaque ${i + 1}`} aria-current={i === active}
              className={classNames("h-1.5 rounded-full transition-all", i === active ? "w-10 bg-accent" : "w-5 bg-white/40 hover:bg-white/70")} />
          ))}
        </div>
      </div>
    </section>
  );
}
