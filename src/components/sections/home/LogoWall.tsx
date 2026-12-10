"use client";

import { ClientMarquee } from "@/components/shared/ClientMarquee";

export function LogoWall() {
  return (
    <section className="py-12 md:py-24 bg-brand-light border-b border-border overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 mb-8 md:mb-16 text-center">
        <p className="text-brand-navy/60 font-bold tracking-widest uppercase text-[10px] md:text-xs">
          Trusted by industry-leading brands
        </p>
      </div>
      
      <ClientMarquee tone="light" />
    </section>
  );
}
