"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ChevronDown, Check, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { CITIES, MEDIA_INVENTORY } from "@/data";
import { MediaType } from "@/types";

// ── Hero Dropdown ─────────────────────────────────────────────────────────────
function HeroDropdown({
  value,
  options,
  onChange,
  label,
  defaultLabel
}: {
  value: string | null,
  options: { id: string, name: string }[],
  onChange: (val: string) => void,
  label: string,
  defaultLabel: string
}) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedOption = options.find(opt => opt.id === value) || { id: "", name: defaultLabel };

  return (
    <div className="relative group flex-1 min-w-0" ref={dropdownRef}>
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="flex flex-col px-4 md:px-6 py-4 lg:px-4 lg:py-2 rounded-none bg-transparent hover:bg-gray-50 transition-colors duration-200 cursor-pointer w-full border-r border-transparent hover:border-gray-200"
      >
        <span className="text-[10px] font-black tracking-[0.2em] uppercase text-gray-400 mb-1 text-left">{label}</span>
        <div className="flex items-center justify-between gap-2">
          <span className={`text-base md:text-lg lg:text-sm font-black font-heading truncate ${value ? 'text-[#030811]' : 'text-gray-900'}`}>
            {selectedOption.name}
          </span>
          <ChevronDown className={`w-4 h-4 shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180 text-brand-orange" : "text-gray-400"}`} />
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full lg:top-auto lg:bottom-full left-0 mt-2 lg:mt-0 lg:mb-2 w-full min-w-[240px] bg-white shadow-2xl overflow-hidden z-50 py-2 rounded-sm border border-gray-100"
          >
            <div className="max-h-60 overflow-y-auto no-scrollbar flex flex-col p-1 gap-1">
              <div
                onClick={() => { onChange(""); setIsOpen(false); }}
                className={`px-4 py-3 text-[11px] font-black uppercase tracking-widest cursor-pointer transition-colors rounded-sm ${!value ? "bg-gray-50 text-brand-orange" : "text-gray-500 hover:bg-gray-50 hover:text-[#030811]"}`}
              >
                {defaultLabel}
              </div>
              {options.map((opt) => (
                <div
                  key={opt.id}
                  onClick={() => { onChange(opt.id); setIsOpen(false); }}
                  className={`px-4 py-3 text-[11px] font-black uppercase tracking-widest cursor-pointer transition-colors flex items-center justify-between rounded-sm ${value === opt.id ? "bg-gray-50 text-brand-orange" : "text-gray-500 hover:bg-gray-50 hover:text-[#030811]"}`}
                >
                  {opt.name}
                  {value === opt.id && <Check className="w-3.5 h-3.5" />}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Hero Component ────────────────────────────────────────────────────────────
export function Hero() {
  const router = useRouter();
  const [selectedCityId, setSelectedCityId] = useState<string | null>(null);
  const [selectedMediaType, setSelectedMediaType] = useState<MediaType | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);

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

  const availableMediaTypes = useMemo(() => {
    if (!selectedCityId) return [];
    const mediaInCity = MEDIA_INVENTORY.filter((m) => m.cityId === selectedCityId);
    const types = new Set(mediaInCity.map((m) => m.type));
    return Array.from(types);
  }, [selectedCityId]);

  const availableLocations = useMemo(() => {
    if (!selectedCityId) return [];
    let media = MEDIA_INVENTORY.filter((m) => m.cityId === selectedCityId);
    if (selectedMediaType) {
      media = media.filter((m) => m.type === selectedMediaType);
    }
    const locations = new Set(media.map((m) => m.area));
    return Array.from(locations);
  }, [selectedCityId, selectedMediaType]);

  const handleSearch = () => {
    router.push("/city-showcase");
  };

  return (
    <>
      <section className="relative w-full flex flex-col z-[35] bg-[#030811] lg:h-[calc(100svh-81px)] lg:min-h-[540px]">

        {/* Video stage: its own block on small screens, full background on desktop */}
        <div className="relative w-full aspect-[4/3] sm:aspect-video overflow-hidden lg:absolute lg:inset-0 lg:aspect-auto">
          <video
            ref={videoRef}
            className="absolute inset-0 w-full h-full object-cover object-left-top lg:object-[0%_8%]"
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
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="relative z-10 px-6 pt-8 text-center font-black font-heading uppercase tracking-tight text-white text-[clamp(1.6rem,8vw,3.5rem)] leading-[1.05] lg:absolute lg:left-[51%] lg:right-[3%] lg:top-[4vw] lg:px-0 lg:pt-0 lg:text-[clamp(2.25rem,3.4vw,5.5rem)] lg:drop-shadow-[0_4px_18px_rgba(3,8,17,0.65)]"
        >
          <span className="block whitespace-nowrap">Own the Streets.</span>
          <span className="block whitespace-nowrap text-brand-orange">Own the Spotlight</span>
        </motion.h1>

        <div className="relative z-20 w-full px-6 pt-8 pb-12 lg:mt-auto lg:pt-0 lg:pb-4">
            {/* High-Contrast Pristine White Search Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.45 }}
              className="w-full max-w-[900px] lg:max-w-[660px] mx-auto relative z-40"
            >
              <div className="flex flex-col sm:flex-row items-stretch bg-white rounded-sm p-2 lg:p-1.5 gap-2 relative shadow-2xl">
                
                <div className="flex flex-col md:flex-row items-stretch w-full flex-1 gap-2 md:gap-0 bg-white rounded-sm">
                  <HeroDropdown
                    value={selectedCityId}
                    options={CITIES}
                    onChange={(val) => { setSelectedCityId(val); setSelectedMediaType(null); setSelectedLocation(null); }}
                    label="Location"
                    defaultLabel="Any City"
                  />
                  <div className="hidden md:block w-px bg-gray-200 my-4 lg:my-2.5" />
                  <div className="block md:hidden h-px bg-gray-200 mx-4" />
                  <HeroDropdown
                    value={selectedMediaType}
                    options={availableMediaTypes.map(t => ({ id: t, name: t }))}
                    onChange={(val) => { setSelectedMediaType(val ? (val as MediaType) : null); setSelectedLocation(null); }}
                    label="Format"
                    defaultLabel="All Types"
                  />
                  <div className="hidden md:block w-px bg-gray-200 my-4 lg:my-2.5" />
                  <div className="block md:hidden h-px bg-gray-200 mx-4" />
                  <HeroDropdown
                    value={selectedLocation}
                    options={availableLocations.map(l => ({ id: l, name: l }))}
                    onChange={(val) => setSelectedLocation(val || null)}
                    label="Area"
                    defaultLabel="All Areas"
                  />
                </div>
                
                <div
                  onClick={handleSearch}
                  className="flex w-full sm:w-28 md:w-36 lg:w-28 h-16 md:h-auto items-center justify-center bg-[#030811] hover:bg-brand-orange text-white transition-all duration-300 cursor-pointer rounded-sm shrink-0 group"
                >
                  <span className="font-black tracking-widest uppercase text-[11px] mr-3 group-hover:-translate-x-1 transition-transform">Explore</span>
                  <ArrowRight className="w-5 h-5 md:w-4 md:h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>

              {/* Refined Quick Links */}
              <div className="flex flex-wrap items-center justify-center gap-4 mt-5 lg:mt-3">
                <span className="text-[10px] font-black text-white/70 uppercase tracking-[0.2em]">Trending</span>
                {["Lucknow", "Agra", "Transit"].map((tag) => (
                  <button
                    key={tag}
                    onClick={handleSearch}
                    className="text-[10px] font-black text-white/80 hover:text-brand-orange transition-colors duration-200 uppercase tracking-widest border-b border-white/20 hover:border-brand-orange pb-0.5"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </motion.div>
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
