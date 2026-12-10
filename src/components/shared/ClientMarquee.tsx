"use client";

import Image from "next/image";
import { CLIENTS } from "@/data";

// Two-row client logo marquee, shared by the home page and /clients.
// tone: edge fade colour, set it to match the section background.
export function ClientMarquee({ tone = "white" }: { tone?: "white" | "light" }) {
  const fadeL = tone === "light" ? "from-brand-light via-brand-light/90" : "from-white via-white/90";
  const fadeR = tone === "light" ? "from-brand-light via-brand-light/90" : "from-white via-white/90";
  const copies = [...CLIENTS, ...CLIENTS, ...CLIENTS, ...CLIENTS, ...CLIENTS];

  const card = (client: (typeof CLIENTS)[number], key: string) => (
    <div
      key={key}
      className="mx-3 md:mx-4 flex items-center justify-center p-4 md:p-6 bg-white border border-gray-200 rounded-md shadow-sm hover:border-brand-orange/60 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer group/logo"
    >
      <div className="relative h-12 w-24 sm:h-16 sm:w-32 md:h-20 md:w-36 transition-transform duration-500 group-hover/logo:scale-110">
        {client.logoUrl ? (
          <Image src={client.logoUrl} alt={client.name || "Partner Logo"} fill sizes="144px" className="object-contain" />
        ) : (
          <span className="absolute inset-0 flex items-center justify-center text-brand-navy/50 font-bold text-sm">{client.name}</span>
        )}
      </div>
    </div>
  );

  return (
    <div className="relative flex flex-col gap-2 md:gap-3 group">
      <div className={`absolute inset-y-0 left-0 w-24 sm:w-48 bg-gradient-to-r ${fadeL} to-transparent z-10 pointer-events-none`} />
      <div className={`absolute inset-y-0 right-0 w-24 sm:w-48 bg-gradient-to-l ${fadeR} to-transparent z-10 pointer-events-none`} />

      {/* Row 1 - moves left */}
      <div className="relative flex overflow-hidden py-3">
        <div className="client-marquee-left whitespace-nowrap flex items-center shrink-0">
          {copies.map((client, i) => card(client, `r1-${client.id}-${i}`))}
        </div>
      </div>

      {/* Row 2 - moves right */}
      <div className="relative flex overflow-hidden py-3">
        <div className="client-marquee-right whitespace-nowrap flex items-center shrink-0" style={{ transform: "translateX(-20%)" }}>
          {[...copies].reverse().map((client, i) => card(client, `r2-${client.id}-${i}`))}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes clientMarqueeLeft { 0% { transform: translateX(0%); } 100% { transform: translateX(-20%); } }
        @keyframes clientMarqueeRight { 0% { transform: translateX(-20%); } 100% { transform: translateX(0%); } }
        .client-marquee-left { animation: clientMarqueeLeft 75s linear infinite; }
        .client-marquee-right { animation: clientMarqueeRight 75s linear infinite; }
        .group:hover .client-marquee-left, .group:hover .client-marquee-right { animation-play-state: paused; }
      ` }} />
    </div>
  );
}
