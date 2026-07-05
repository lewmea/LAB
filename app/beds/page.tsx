"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import InnerPageLayout from "../components/InnerPageLayout";
import InnerPageBanner from "../components/InnerPageBanner";
import Link from "next/link";
import AboutBackground from "../components/AboutBackground";
import TestimonialSection from "../components/TestimonialSection";
import InnerPageCta from "../components/InnerPageCta";

gsap.registerPlugin(ScrollTrigger);

const BEDS = [
  {
    suite: "Room 1 - Dubai",
    name: "Dubai",
    model: "megaSun K9SL",
    type: "Premium LED Flagship Bed",
    status: "Active",
    notes: "Premium SunSphere LED facial refractor technology.",
    desc: "Experience our premium LED flagship tanning bed in the Dubai suite. Engineered for high-efficiency tanning with intelligent SunSphere LED face & shoulder lamps for a flawless, custom-tailored luxury glow.",
    specs: ["SunSphere Pro Facials", "Active Air Cooling", "Bluetooth Sound System", "Intelligent Control Display"],
    image: "/lifeisabeach-new-assets/dubai/WhatsApp Image 2026-07-02 at 12.52.11 PM.jpeg",
  },
  {
    suite: "Room 2 - Maldives",
    name: "Maldives",
    model: "megaSun K9SL",
    type: "Premium LED Flagship Bed",
    status: "Active",
    notes: "Advanced LED tanning with refreshing aqua mist.",
    desc: "Elevate your tanning ritual in the Maldives suite. Replicating natural sunshine spectrums using advanced megasun LED tanning systems, providing deep hydration and rapid bronze results.",
    specs: ["SunSphere Pro Facials", "Aqua Fresh Mist", "AromaTherapy Infusions", "Ergonomic Contour Glass"],
    image: "/lifeisabeach-new-assets/maldives/WhatsApp Image 2026-07-02 at 12.52.12 PM (1).jpeg",
  },
  {
    suite: "Room 3 - Mauritius",
    name: "Mauritius",
    model: "megaSun P9S Copper Rose",
    type: "Luxury Premium Tanning Bed",
    status: "Active",
    notes: "Exclusive Studio F. A. Porsche design.",
    desc: "Indulge in absolute luxury in the Mauritius suite. Our stunning Copper Rose premium bed combines aesthetic excellence by Studio F. A. Porsche with high-end tanning power and red-light skin rejuvenation.",
    specs: ["Porsche Design Exterior", "Beauty Light Collagen Booster", "Climatronic Temperature Control", "Wireless Smartphone Charging"],
    image: "/lifeisabeach-new-assets/mauritus/WhatsApp Image 2026-07-02 at 12.52.12 PM (3).jpeg",
  },
  {
    suite: "Room 4 - Seychelles",
    name: "Seychelles",
    model: "Luxura V8",
    type: "Premium Stand-Up Tanning Unit",
    status: "Active",
    notes: "Powerful 360° vertical tanning stand-up.",
    desc: "Step into the Seychelles suite to experience the Luxura V8 standup booth. Equipped with high-performance tanning tubes and advanced vertical ventilation for a perfect, even glow.",
    specs: ["360° Zero-Pressure Tanning", "V8 Body-Cooling System", "Premium Sound Acoustics", "Intelligent Touch Control"],
    image: "/seychelles_8000.png?v=5",
    comingSoon: true,
  },
  {
    suite: "Room 5 - Thailand",
    name: "Thailand",
    model: "megaSun 8000",
    type: "High-Performance Lay-Down Bed",
    status: "Active",
    notes: "High-pressure lay-down tanning system.",
    desc: "Experience deep, long-lasting golden tan in the Thailand suite. Features 50 high-pressure tubes and hyper-focused glass facial reflectors in our classic lay-down design.",
    specs: ["High-Pressure Reflector System", "Intelligent Ventilation", "Smart Touch Screen", "Surround Sound Acoustics"],
    image: "/lifeisabeach-new-assets/thailand/WhatsApp Image 2026-07-02 at 12.52.10 PM.jpeg",
  },
  {
    suite: "Room 6 - Dominican Republic",
    name: "Dominican Republic",
    model: "megaSun T9 Stand-Up",
    type: "Premium Stand-Up Tanning Unit",
    status: "Active",
    notes: "Next-gen hybrid stand-up tanning booth.",
    desc: "Step into the Dominican Republic suite featuring our T9 stand-up booth. Engineered with next-generation UV/red-light hybrid technology and intense surround lamps for rapid, flawless coverage.",
    specs: ["360° Tanning Coverage", "Intense Surround Lamps", "Full Sensory Integration", "Smart Cooling System"],
    image: "/lifeisabeach-new-assets/donimican/WhatsApp Image 2026-07-02 at 12.52.11 PM (2).jpeg",
  },
];

const SUITE_VIDEOS = [
  {
    name: "Dubai Suite Tour",
    room: "Room 1 - Dubai",
    video: "/lifeisabeach-new-assets/dubai/dubai-video.mp4",
    poster: "/lifeisabeach-new-assets/dubai/WhatsApp Image 2026-07-02 at 12.52.11 PM.jpeg",
  },
  {
    name: "Maldives Experience",
    room: "Room 2 - Maldives",
    video: "/lifeisabeach-new-assets/maldives/maldives-video.mp4",
    poster: "/lifeisabeach-new-assets/maldives/WhatsApp Image 2026-07-02 at 12.52.12 PM (1).jpeg",
  },
  {
    name: "Mauritius Luxury",
    room: "Room 3 - Mauritius",
    video: "/lifeisabeach-new-assets/mauritus/mauritus-video.mp4",
    poster: "/lifeisabeach-new-assets/mauritus/WhatsApp Image 2026-07-02 at 12.52.12 PM (3).jpeg",
  },
  {
    name: "Thailand Lay-Down",
    room: "Room 5 - Thailand",
    video: "/lifeisabeach-new-assets/thailand/thailand-video.mp4",
    poster: "/lifeisabeach-new-assets/thailand/WhatsApp Image 2026-07-02 at 12.52.10 PM.jpeg",
  },
  {
    name: "Dominican Republic Tour",
    room: "Room 6 - Dominican Republic",
    video: "/lifeisabeach-new-assets/donimican/donimican-video.mp4",
    poster: "/lifeisabeach-new-assets/donimican/WhatsApp Image 2026-07-02 at 12.52.11 PM (2).jpeg",
  },
];

interface CinematicTheaterProps {
  activeIndex: number;
  setActiveIndex: (idx: number) => void;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
  videoRef: React.RefObject<HTMLVideoElement>;
}

function CinematicTheater({ activeIndex, setActiveIndex, isPlaying, setIsPlaying, videoRef }: CinematicTheaterProps) {
  const selectedVideo = SUITE_VIDEOS[activeIndex];

  const handleSelect = (idx: number) => {
    setActiveIndex(idx);
    setIsPlaying(false);
    if (videoRef.current) {
      videoRef.current.load();
      // Auto play on selection
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.play().then(() => {
            setIsPlaying(true);
          }).catch((err) => {
            console.log("Auto-play on select prevented:", err);
          });
        }
      }, 100);
    }
  };

  const togglePlay = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!videoRef.current) return;

    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch((err) => {
        console.error("Video playback failed:", err);
      });
    }
  };

  return (
    <div id="cinematic-theater" className="relative z-10 w-full max-w-full mx-auto mt-12 px-0">
      {/* Ambient background glow behind the video player */}
      <div className="absolute -inset-10 bg-gradient-to-r from-[#b48b78]/5 to-[#3d2b1f]/10 blur-3xl opacity-60 pointer-events-none rounded-full" />

      {/* Main Theater Player Screen */}
      <div 
        className="relative w-full aspect-[16/9] lg:max-h-[75vh] bg-[#19120e] rounded-md border border-[#b48b78]/20 overflow-hidden shadow-2xl transition-all duration-500 cursor-pointer"
        onClick={togglePlay}
      >
        <video
          ref={videoRef}
          key={selectedVideo.video} // Key force resets video element on source change
          src={selectedVideo.video}
          poster={selectedVideo.poster}
          className="w-full h-full object-contain"
          muted
          loop
          playsInline
          preload="auto"
        />

        {/* Cinematic Title/Room Tag Overlay (Top-Left) */}
        <div className="absolute top-6 left-6 font-forum text-[9px] tracking-widest text-[#faf6f0] border border-[#b48b78]/30 px-4 py-1.5 rounded-full bg-[#19120e]/80 backdrop-blur-md z-10 shadow-sm">
          {selectedVideo.room}
        </div>

        {/* Play/Pause Button Overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/10 transition-opacity duration-300">
          <div
            className={`flex items-center justify-center w-16 h-16 rounded-full border border-[#b48b78]/40 bg-[#19120e]/75 backdrop-blur-md text-[#faf6f0] shadow-lg transition-all duration-500 hover:scale-110 hover:border-[#b48b78] hover:bg-[#19120e]/90 ${
              isPlaying ? "opacity-0 hover:opacity-100 scale-95" : "opacity-100 scale-100"
            }`}
          >
            {isPlaying ? (
              // Pause Icon
              <svg className="w-5 h-5 fill-[#faf6f0]" viewBox="0 0 24 24">
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
              </svg>
            ) : (
              // Play Icon
              <svg className="w-5 h-5 fill-[#faf6f0] translate-x-0.5" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </div>
        </div>

        {/* Playing Status Indicator (Bottom-Right) */}
        {isPlaying && (
          <div className="absolute bottom-6 right-6 flex items-center gap-2 px-3 py-1 rounded-full bg-black/40 backdrop-blur-sm border border-white/10 z-10">
            <span className="w-1.5 h-1.5 bg-[#b48b78] rounded-full animate-ping" />
            <span className="font-sans text-[7px] tracking-widest uppercase text-white/80 font-sans-premium">Playing Tour</span>
          </div>
        )}
      </div>

      {/* Interactive Selection Tabs (Row of Suite Thumbnails) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mt-8">
        {SUITE_VIDEOS.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={item.name}
              onClick={() => handleSelect(idx)}
              className={`group relative aspect-[16/10] rounded-sm overflow-hidden border cursor-pointer transition-all duration-500 bg-[#19120e] ${
                isActive 
                  ? "border-[#b48b78] shadow-md shadow-[#b48b78]/10 scale-102" 
                  : "border-[#b48b78]/15 opacity-60 hover:opacity-100 hover:border-[#b48b78]/50"
              }`}
            >
              {/* Image Thumbnail */}
              <img
                src={item.poster}
                alt={item.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Overlay with room name */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex flex-col justify-end p-3">
                <span className="font-sans text-[6px] tracking-widest text-[#b48b78] uppercase font-sans-premium font-semibold">
                  {item.room.split(" - ")[0]}
                </span>
                <span className="font-display text-[10px] text-[#faf6f0] tracking-wide mt-0.5">
                  {item.name.replace(" Tour", "").replace(" Experience", "").replace(" Luxury", "").replace(" Lay-Down", "")}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function BedsPage() {
  const contentRef = useRef<HTMLDivElement>(null);
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleLiveTour = (bedName: string) => {
    const videoIdx = SUITE_VIDEOS.findIndex(v => v.room.toLowerCase().includes(bedName.toLowerCase()));
    if (videoIdx !== -1) {
      setActiveVideoIndex(videoIdx);
      setIsVideoPlaying(false);
      
      // Smooth scroll to the cinematic theater section
      const theaterEl = document.getElementById("cinematic-theater");
      if (theaterEl) {
        theaterEl.scrollIntoView({ behavior: "smooth", block: "center" });
      }

      // Then load and play the video after a short delay
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.load();
          videoRef.current.play().then(() => {
            setIsVideoPlaying(true);
          }).catch((err) => {
            console.log("Play failed on live tour click:", err);
          });
        }
      }, 500);
    }
  };

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      // Animate headers on scroll
      gsap.utils.toArray<HTMLElement>(".beds-reveal").forEach((item) => {
        gsap.from(item, {
          scrollTrigger: {
            trigger: item,
            start: "top 90%",
            once: true,
          },
          y: 40,
          opacity: 0,
          duration: 1.1,
          ease: "power3.out",
        });
      });

      // Animate bed showcase cards dynamically
      gsap.utils.toArray<HTMLElement>(".beds-card").forEach((card) => {
        const title = card.querySelector(".beds-card-title");
        const details = card.querySelectorAll(".beds-card-detail-item");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
            toggleActions: "play none none reverse",
          }
        });

        tl.from(card, {
          y: 45,
          opacity: 0,
          duration: 0.95,
          ease: "power3.out"
        })
          .from(title, {
            y: 12,
            opacity: 0,
            duration: 0.55,
            ease: "power2.out"
          }, "-=0.45")
          .from(details, {
            y: 10,
            opacity: 0,
            stagger: 0.1,
            duration: 0.55,
            ease: "power2.out"
          }, "-=0.3");
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <InnerPageLayout>
      <InnerPageBanner
        title="Our Beds"
        subtitle="Step into our private sanctuaries equipped with the world's most advanced tanning technology."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Our Beds" },
        ]}
      />

      <div ref={contentRef} className="relative w-full overflow-hidden">
        <AboutBackground />

        {/* ─── Main Beds Showcase ─── */}
        <section className="about-page-section relative overflow-hidden py-20">
          <div className="about-section-glow about-section-glow-right pointer-events-none absolute" aria-hidden />
          <div className="grain-overlay pointer-events-none absolute inset-0 z-[1]" aria-hidden />

          {/* Header wrapper centered */}
          <div className="relative z-10 mx-auto max-w-[1280px] px-6 md:px-12">
            <div className="beds-reveal mb-20 text-center">
              <div className="flex items-center justify-center gap-4 mb-6">
                <span className="about-section-index font-forum">01</span>
                <div className="about-section-index-line" />
                <span className="section-label mb-0">The Tanning Suites</span>
              </div>
              <h2 className="about-page-headline">
                Bespoke Performance
                <br />
                <em>Meets Uncompromised Luxury</em>
              </h2>
              <div className="about-ornament-divider flex items-center justify-center gap-4 max-w-[360px] mx-auto mb-6">
                <div className="about-ornament-div-line flex-1" />
                <span className="about-ornament-div-glyph font-forum">✦</span>
                <div className="about-ornament-div-line flex-1" />
              </div>
              <p className="about-page-body font-cormorant max-w-[620px] mx-auto text-[1.12rem] text-center text-[#5c4538]/85 italic">
                Each suite is individually climate-controlled and fully private, designed as a custom relaxation sanctuary tailored entirely to your rejuvenation.
              </p>
            </div>
          </div>

          {/* Full-width container for edge-bleeding layout */}
          <div className="relative z-10 flex flex-col gap-32 lg:gap-40 w-full overflow-hidden mb-32">
            {BEDS.map((bed, idx) => (
              <div
                key={bed.name}
                className={`beds-card relative w-full flex flex-col lg:flex-row items-center min-h-[460px] py-10 lg:py-0 ${bed.status === "Planned" ? "border-b border-dashed border-[#b48b78]/25 pb-14" : ""
                  }`}
              >
                {/* Widescreen Edge-Bleeding Image with Gradient Mask */}
                <div className={`relative w-full lg:absolute lg:top-0 lg:bottom-0 lg:w-[48vw] z-0 overflow-hidden ${idx % 2 === 0
                    ? "lg:left-0 bed-mask-left"
                    : "lg:right-0 bed-mask-right"
                  }`}>
                  {'comingSoon' in bed && bed.comingSoon ? (
                    <div className="w-full h-[360px] lg:h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#1c140f] via-[#2d1f18] to-[#150d0a] text-center p-8 border border-[#b48b78]/20 select-none relative">
                      {/* Subtle ambient light glow inside */}
                      <div className="absolute w-[200px] h-[200px] rounded-full bg-[#b48b78]/10 blur-3xl animate-pulse pointer-events-none" />
                      
                      <span className="font-forum text-[#b48b78] text-[32px] sm:text-[38px] md:text-[44px] uppercase tracking-[0.25em] mb-4 relative z-10 animate-pulse text-center">
                        Coming Soon
                      </span>
                      <div className="w-20 h-[1px] bg-[#b48b78]/40 mb-5 relative z-10" />
                      <p className="font-cormorant text-[#faf6f0]/75 italic text-[16px] md:text-[18px] leading-relaxed max-w-[340px] relative z-10">
                        We are preparing this sanctuary to deliver an unparalleled experience.
                      </p>
                    </div>
                  ) : (
                    <img
                      src={bed.image}
                      alt={bed.name}
                      className="w-full h-[360px] lg:h-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  )}
                  <div className={`absolute top-6 font-forum text-[9px] tracking-widest text-white border border-white/30 px-4 py-1.5 rounded-full bg-[#19120e]/60 backdrop-blur-md z-10 shadow-sm ${idx % 2 === 0 ? "left-6" : "right-6"
                    }`}>
                    {bed.suite}
                  </div>
                  <div className="about-story-img-shine absolute inset-0 pointer-events-none" />
                </div>

                {/* Content Container aligned to max-w-[1280px] */}
                <div className="relative z-10 mx-auto max-w-[1280px] w-full px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
                  {/* Empty placeholder on the image side to keep spacing */}
                  <div className={idx % 2 === 0 ? "order-1 hidden lg:block" : "order-2 hidden lg:block"} />

                  {/* Text Details side */}
                  <div className={`space-y-6 bg-white/80 lg:bg-transparent backdrop-blur-md lg:backdrop-blur-none p-8 lg:p-0 rounded-sm border border-[#b48b78]/10 lg:border-none ${idx % 2 === 0 ? "order-2 lg:pl-10" : "order-1 lg:pr-10"
                    }`}>
                    <div className="flex items-center gap-3">
                      <span className="font-sans-premium text-[8px] tracking-[0.25em] text-[#b48b78]">
                        {bed.type}
                      </span>
                      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[6px] tracking-widest uppercase font-sans-premium border ${bed.status === "Active"
                          ? "bg-[#faf6f0] border-[#b48b78]/30 text-[#b48b78]"
                          : "bg-[#19120e]/5 border-[#19120e]/15 text-[#19120e]/50"
                        }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${bed.status === "Active" ? "bg-[#b48b78] animate-pulse" : "bg-[#19120e]/30"}`} />
                        {bed.status}
                      </span>
                    </div>
                    <h3 className="beds-card-title font-display text-3xl text-[#3d2b1f] tracking-wide">
                      {bed.name}
                    </h3>
                    <div className="about-ornament-divider flex items-center gap-4">
                      <div className="about-ornament-div-line flex-1" />
                      <span className="about-ornament-div-glyph font-forum">✦</span>
                      <div className="about-ornament-div-line flex-1" />
                    </div>
                    <p className="font-cormorant text-[1.15rem] leading-relaxed text-[#5c4538]/85 italic">
                      {bed.desc}
                    </p>

                    {/* Features list */}
                    <div className="grid grid-cols-2 gap-4 pt-4">
                      {bed.specs.map((spec) => (
                        <div key={spec} className="beds-card-detail-item flex items-center gap-3 bg-white/25 border border-[#b48b78]/10 rounded-sm px-4 py-3">
                          <span className="text-[#b48b78] text-[8px]">✦</span>
                          <span className="font-cormorant text-[1rem] font-semibold text-[#3d2b1f]/90">
                            {spec}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-4 pt-6">
                      <a href="https://book.activesaloncloud.com/lifesabeach/login?returnUrl=%2Flifesabeach" target="_blank" rel="noopener noreferrer" className="btn-luxury inline-block px-10 py-4 text-[10px] tracking-wider font-semibold rounded-full">
                        RESERVE THIS SUITE
                      </a>
                      {SUITE_VIDEOS.some(v => v.room.toLowerCase().includes(bed.name.toLowerCase())) && (
                        <button
                          onClick={() => handleLiveTour(bed.name)}
                          className="btn-luxury-outline inline-block px-10 py-4 text-[10px] tracking-wider font-semibold rounded-full"
                        >
                          LIVE TOUR
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* New max-w wrapper for Comparative Table */}
          <div className="relative z-10 mx-auto max-w-[1280px] px-6 md:px-12">
            {/* ─── Room Status Table Section ─── */}
            <div className="beds-reveal mt-16">
              <div className="text-center mb-16">
                <div className="flex items-center justify-center gap-4 mb-6">
                  <span className="about-section-index font-forum">02</span>
                  <div className="about-section-index-line" />
                  <span className="section-label mb-0">Sanctuary Directory</span>
                </div>
                <h2 className="about-page-headline">
                  Suite Availability &
                  <br />
                  <em>Tanning Technology Matrix</em>
                </h2>
                <div className="about-ornament-divider flex items-center justify-center gap-4 max-w-[360px] mx-auto">
                  <div className="about-ornament-div-line flex-1" />
                  <span className="about-ornament-div-glyph font-forum">✦</span>
                  <div className="about-ornament-div-line flex-1" />
                </div>
              </div>

              {/* Table Wrapper with champagne-sand luxury styling */}
              <div className="overflow-x-auto rounded-sm border border-[#b48b78]/15 bg-[#faf6f0]/30 backdrop-blur-md shadow-lg">
                <table className="w-full text-left border-collapse min-w-[700px]">
                  <thead>
                    <tr className="border-b border-[#b48b78]/15 bg-[#3d2b1f]/5">
                      <th className="px-8 py-5 font-forum text-[11px] tracking-[0.15em] text-[#3d2b1f] uppercase font-semibold">Location / Room</th>
                      <th className="px-8 py-5 font-forum text-[11px] tracking-[0.15em] text-[#3d2b1f] uppercase font-semibold">Sunbed Name</th>
                      <th className="px-8 py-5 font-forum text-[11px] tracking-[0.15em] text-[#3d2b1f] uppercase font-semibold">Model</th>
                      <th className="px-8 py-5 font-forum text-[11px] tracking-[0.15em] text-[#3d2b1f] uppercase font-semibold">Status</th>
                      <th className="px-8 py-5 font-forum text-[11px] tracking-[0.15em] text-[#3d2b1f] uppercase font-semibold">Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {BEDS.map((bed) => (
                      <tr
                        key={bed.name}
                        className="border-b border-[#b48b78]/10 last:border-b-0 hover:bg-[#faf6f0]/50 transition-colors duration-300"
                      >
                        <td className="px-8 py-5 font-cormorant text-[1.1rem] text-[#3d2b1f] font-semibold">
                          {bed.suite}
                        </td>
                        <td className="px-8 py-5 font-display text-[1.05rem] text-[#3d2b1f] font-bold">
                          {bed.name}
                        </td>
                        <td className="px-8 py-5 font-forum text-[0.95rem] text-[#b48b78]">
                          {bed.model}
                        </td>
                        <td className="px-8 py-5">
                          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[7px] tracking-widest uppercase font-sans-premium border ${bed.status === "Active"
                              ? "bg-[#faf6f0] border-[#b48b78]/30 text-[#b48b78]"
                              : "bg-[#19120e]/5 border-[#19120e]/15 text-[#19120e]/50"
                            }`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${bed.status === "Active" ? "bg-[#b48b78] animate-pulse" : "bg-[#19120e]/30"}`} />
                            {bed.status}
                          </span>
                        </td>
                        <td className="px-8 py-5 font-cormorant text-[1.05rem] italic text-[#5c4538]/85">
                          {bed.notes}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* ─── Suites In Motion: Video Grid Section ─── */}
          <div className="relative z-10 w-full px-6 lg:px-10 mt-32">
            <div className="beds-reveal mb-16 text-center mx-auto max-w-[1280px]">
              <div className="flex items-center justify-center gap-4 mb-6">
                <span className="about-section-index font-forum">03</span>
                <div className="about-section-index-line" />
                <span className="section-label mb-0">Suites in Motion</span>
              </div>
              <h2 className="about-page-headline">
                Experience our Sanctuaries
                <br />
                <em>In Cinematic High Definition</em>
              </h2>
              <div className="about-ornament-divider flex items-center justify-center gap-4 max-w-[360px] mx-auto">
                <div className="about-ornament-div-line flex-1" />
                <span className="about-ornament-div-glyph font-forum">✦</span>
                <div className="about-ornament-div-line flex-1" />
              </div>
            </div>

            <CinematicTheater
              activeIndex={activeVideoIndex}
              setActiveIndex={setActiveVideoIndex}
              isPlaying={isVideoPlaying}
              setIsPlaying={setIsVideoPlaying}
              videoRef={videoRef}
            />
          </div>
        </section>

        {/* ─── Testimonials Section ─── */}
        <TestimonialSection />

        {/* ─── Luxury Booking CTA ─── */}
        <InnerPageCta
          title={<>Select Your Ideal<br /><em>Suntan Suite Today</em></>}
          subtitle="Our team is on standby to help customise your individual tanning schedule."
          buttonText="RESERVE A SUITE"
          buttonHref="https://book.activesaloncloud.com/lifesabeach/login?returnUrl=%2Flifesabeach"
        />
      </div>
    </InnerPageLayout>
  );
}
