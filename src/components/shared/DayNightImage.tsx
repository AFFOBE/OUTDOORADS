"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface DayNightImageProps {
  dayUrl: string;
  nightUrl?: string;
  alt: string;
  className?: string;
}

/** Fills its parent. Shows a Day / Night switch when a night photo exists. */
export default function DayNightImage({ dayUrl, nightUrl, alt, className }: DayNightImageProps) {
  const [isNight, setIsNight] = useState(false);

  return (
    <>
      <Image
        src={isNight && nightUrl ? nightUrl : dayUrl}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        // Boards sit in the upper part of the site photos, so keep that part in view when cropping.
        className={cn("object-cover object-[center_20%]", className)}
      />
      {nightUrl && (
        <div className="absolute bottom-3 right-3 z-20 flex overflow-hidden rounded-sm border border-gray-200 bg-white/95 shadow-sm">
          {[false, true].map((night) => (
            <button
              key={String(night)}
              type="button"
              aria-pressed={isNight === night}
              onClick={(e) => {
                e.stopPropagation();
                setIsNight(night);
              }}
              className={cn(
                "px-3 py-1.5 text-[9px] font-black uppercase tracking-[0.15em] transition-colors cursor-pointer",
                isNight === night ? "bg-brand-navy text-white" : "text-brand-navy hover:bg-gray-100"
              )}
            >
              {night ? "Night" : "Day"}
            </button>
          ))}
        </div>
      )}
    </>
  );
}
