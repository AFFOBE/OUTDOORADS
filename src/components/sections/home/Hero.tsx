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

        {/* Tagline: below the video on small screens, in the open sky on desktop.
            The box is a size container, so the text scales with its width (cqw) and fills it on any screen. */}
        <div className="relative z-10 px-6 py-10 [container-type:inline-size] lg:absolute lg:left-[48.6%] lg:right-0 lg:top-[35%] lg:-translate-y-1/2 lg:p-0">
          {/* Very light dark tint so the orange line stays readable over the city lights (desktop only) */}
          <div aria-hidden className="hidden lg:block absolute -inset-x-[2%] -inset-y-[10%] -z-10 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(3,8,17,0.34)_0%,rgba(3,8,17,0.2)_50%,rgba(3,8,17,0)_72%)]" />
          <div className="flex flex-col items-center text-center gap-[2.2cqw]">
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              className="whitespace-nowrap font-black font-heading tracking-tight text-white leading-[0.95] uppercase text-[length:min(8.4cqw,7rem)] lg:[text-shadow:0_2px_8px_rgba(3,8,17,0.55)]"
            >
              Own the Streets.
            </motion.h1>
          </div>
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              className="whitespace-nowrap font-black font-heading tracking-tight text-brand-orange leading-[0.95] uppercase text-[length:min(8.4cqw,7rem)] lg:[text-shadow:0_2px_8px_rgba(3,8,17,0.55)]"
            >
              Own the Spotlight
            </motion.h1>
          </div>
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
