"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Smaller file on phones and tablets. The poster shows until the video can play.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const isSmall = window.matchMedia("(max-width: 1023px)").matches;
    video.muted = true;
    video.src = isSmall ? "/HeroVideo/hero-720.mp4" : "/HeroVideo/hero-1080.mp4";
    video.play().catch(() => {});
  }, []);

  return (
    <>
      <section className="relative w-full flex flex-col z-[35] bg-[#030811] ">

        {/* Video stage: its own block on small screens, full background on desktop */}
        <div className="relative w-full aspect-[4/3] sm:aspect-video overflow-hidden lg:aspect-video">
          <video
            ref={videoRef}
            className="absolute inset-0 w-full h-full object-cover object-left-top"
            poster="/HeroVideo/hero-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          />
          {/* Soft fade so the search bar stays readable */}
          <div className="absolute inset-x-0 bottom-0 h-1/4 lg:h-1/5 bg-gradient-to-t from-[#030811] to-transparent pointer-events-none" />
        </div>

        {/* Tagline: below the video on small screens, in the open sky on desktop */}
        <div className="relative z-10 px-6 py-10 text-center flex flex-col lg:absolute lg:left-[51%] lg:right-[3%] lg:top-[4vw] lg:p-0">
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              className="whitespace-nowrap font-black font-heading tracking-tight text-white leading-[0.9] uppercase text-[clamp(1.5rem,7.4vw,4.5rem)] lg:text-[clamp(2.5rem,4vw,6rem)] lg:drop-shadow-[0_4px_18px_rgba(3,8,17,0.65)]"
            >
              Own the Streets.
            </motion.h1>
          </div>
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              className="whitespace-nowrap font-black font-heading tracking-tight text-white leading-[0.9] uppercase text-[clamp(1.5rem,7.4vw,4.5rem)] lg:text-[clamp(2.5rem,4vw,6rem)] lg:drop-shadow-[0_4px_18px_rgba(3,8,17,0.65)]"
            >
              Own the Spotlight
            </motion.h1>
          </div>
        </div>
      </section>

      {/* Solid sharp break to light theme with an ultra-minimal marquee */}
      <div className="w-full bg-white py-5 overflow-hidden border-b border-gray-200 relative z-30">
        <div className="flex whitespace-nowrap animate-marquee-right">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="flex items-center mx-10">
              <span className="text-[10px] font-black tracking-[0.3em] uppercase text-gray-400">Elevate Your Brand</span>
              <span className="mx-10 text-brand-orange">✦</span>
              <span className="text-[10px] font-black tracking-[0.3em] uppercase text-gray-400">Nationwide Reach</span>
              <span className="mx-10 text-brand-orange">✦</span>
            </div>
          ))}
        </div>
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marqueeRight {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0%); }
        }
        .animate-marquee-right {
          animation: marqueeRight 30s linear infinite;
        }
      `}} />
    </>
  );
}
