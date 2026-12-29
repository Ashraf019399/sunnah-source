"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight, ShieldCheck, Sparkles } from "lucide-react";

interface BannerSlide {
  id: string;
  image: string;
  alt: string;
  link: string;
  badge: string;
  titleLine1: string;
  titleHighlight: string;
  subtitle: string;
  ctaLabel: string;
  trustLine: string;
}

export const MAIN_BANNERS: BannerSlide[] = [
  {
    id: "honey",
    image: "/images/banners/banner-nature-honey.jpg",
    alt: "প্রকৃতির খাঁটি উপহার — সুন্নাহ সোর্স সুন্দরবনের কাঁচা মধু",
    link: "/category/honey",
    badge: "১০০% খাঁটি ও প্রাকৃতিক",
    titleLine1: "প্রকৃতির",
    titleHighlight: "খাঁটি উপহার",
    subtitle: "সুন্দরবনের চাকের অপরিশোধিত কাঁচা মধু — সরাসরি আপনার ঘরে",
    ctaLabel: "এখনই অর্ডার করুন",
    trustLine: "ল্যাব টেস্টেড • সারা দেশে ক্যাশ অন ডেলিভারি",
  },
  {
    id: "ghee-oil",
    image: "/images/banners/banner-ghee-oil.jpg",
    alt: "ঐতিহ্যবাহী বিলোনা গাওয়া ঘি ও কাঠের ঘানি ভাঙা সরিষার তেল",
    link: "/category/ghee-oil",
    badge: "প্রথাগত বিলোনা ও কাঠের ঘানি",
    titleLine1: "খাঁটি গাওয়া ঘি ও",
    titleHighlight: "সরিষার তেল",
    subtitle: "অকৃত্রিম সুবাস, দানাদার মান ও নির্ভেজাল ঘরোয়া পুষ্টি",
    ctaLabel: "কালেকশন দেখুন",
    trustLine: "কোনো প্রিজারভেটিভ নেই • খাঁটি ঘরোয়া স্বাদ",
  },
  {
    id: "ajwa-dates",
    image: "/images/banners/banner-ajwa-dates.jpg",
    alt: "মদিনার প্রিমিয়াম ভিআইপি আজওয়া খেজুর",
    link: "/category/dates",
    badge: "মদিনার ভিআইপি কালেকশন",
    titleLine1: "মদিনার প্রিমিয়াম",
    titleHighlight: "আজওয়া খেজুর",
    subtitle: "তাজা, নরম ও পুষ্টিগুণে ভরপুর খাঁটি খেজুর — সরাসরি আপনার টেবিলে",
    ctaLabel: "আজওয়া দেখুন",
    trustLine: "প্রিমিয়াম গ্রেড • হ্যান্ড-পিকড কোয়ালিটি",
  },
  {
    id: "combo-pack",
    image: "/images/banners/banner-combo-pack.jpg",
    alt: "সুন্নাহ স্পেশাল হেলথ কম্বো প্যাক",
    link: "/combos",
    badge: "বিশেষ কম্বো • সাশ্রয়ী অফার",
    titleLine1: "সুন্নাহ স্পেশাল",
    titleHighlight: "হেলথ কম্বো",
    subtitle: "কাঁচা মধু, গাওয়া ঘি ও আজওয়া খেজুর — পরিবারের প্রতিদিনে খাঁটি শক্তি",
    ctaLabel: "কম্বো অর্ডার করুন",
    trustLine: "২,০০০+ টাকার অর্ডারে ফ্রি ডেলিভারি",
  },
];

export interface PromoCard {
  id: string;
  image: string;
  alt: string;
  link: string;
  title?: string;
  subtitle?: string;
  badge?: string;
}

export const TWIN_PROMOS: PromoCard[] = [
  {
    id: "sunnah-special-combo",
    title: "সুন্নাহ স্পেশাল কম্বো",
    subtitle: "প্রাকৃতিক কাঁচা মধু, মদিনার আজওয়া খেজুর ও গাওয়া ঘি",
    badge: "১৫% ছাড়",
    image: "/images/banners/sunnah-special-combo-banner.jpg",
    link: "/combos",
    alt: "সুন্নাহ স্পেশাল কম্বো — ১৫% ছাড়",
  },
  {
    id: "organic-wild-honey",
    title: "অর্গানিক ওয়াইল্ড হানি",
    subtitle: "সুন্দরবনের প্রাকৃতিক চাকের খাঁটি কাঁচা মধু",
    badge: "১০০% খাঁটি",
    image: "/images/banners/organic-wild-honey-banner.jpg",
    link: "/product/sundarban-raw-wild-honey",
    alt: "অর্গানিক ওয়াইল্ড হানি — সুন্দরবনের প্রাকৃতিক চাকের কাঁচা মধু",
  },
];

export function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Dragging & Swipe States
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [currentX, setCurrentX] = useState(0);
  const [diffX, setDiffX] = useState(0);

  // Synchronous refs for drag tracking & link click prevention
  const isPointerDownRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragDistanceRef = useRef(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? MAIN_BANNERS.length - 1 : prev - 1));
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev === MAIN_BANNERS.length - 1 ? 0 : prev + 1));
  }, []);

  // Auto-advance every 4.5 seconds (resets on slide change or manual drag)
  useEffect(() => {
    if (isPaused || isDragging) return;

    timerRef.current = setInterval(() => {
      nextSlide();
    }, 4500);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, isDragging, currentIndex, nextSlide]);

  // Mouse Drag Events
  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return; // Only main left click
    setIsPaused(true);
    isPointerDownRef.current = true;
    dragStartXRef.current = e.clientX;
    dragDistanceRef.current = 0;
    setStartX(e.clientX);
    setCurrentX(e.clientX);
    setDiffX(0);
    setIsDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isPointerDownRef.current) return;
    const delta = e.clientX - dragStartXRef.current;
    dragDistanceRef.current = Math.abs(delta);
    setCurrentX(e.clientX);
    setDiffX(delta);
  };

  const handleMouseUp = () => {
    if (!isPointerDownRef.current) return;
    isPointerDownRef.current = false;
    setIsDragging(false);
    setIsPaused(false);

    const delta = diffX;
    // Swipe threshold: 40px
    if (delta < -40) {
      nextSlide();
    } else if (delta > 40) {
      prevSlide();
    }

    setDiffX(0);

    // Keep distance briefly to prevent link navigation, then reset
    setTimeout(() => {
      dragDistanceRef.current = 0;
    }, 120);
  };

  const handleMouseLeave = () => {
    if (isPointerDownRef.current) {
      handleMouseUp();
    } else {
      setIsPaused(false);
    }
  };

  // Touch Swipe Events
  const handleTouchStart = (e: React.TouchEvent) => {
    setIsPaused(true);
    const clientX = e.targetTouches[0].clientX;
    isPointerDownRef.current = true;
    dragStartXRef.current = clientX;
    dragDistanceRef.current = 0;
    setStartX(clientX);
    setCurrentX(clientX);
    setDiffX(0);
    setIsDragging(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isPointerDownRef.current) return;
    const clientX = e.targetTouches[0].clientX;
    const delta = clientX - dragStartXRef.current;
    dragDistanceRef.current = Math.abs(delta);
    setCurrentX(clientX);
    setDiffX(delta);
  };

  const handleTouchEnd = () => {
    if (!isPointerDownRef.current) return;
    isPointerDownRef.current = false;
    setIsDragging(false);
    setIsPaused(false);

    const delta = diffX;
    // Swipe threshold: 40px
    if (delta < -40) {
      nextSlide();
    } else if (delta > 40) {
      prevSlide();
    }

    setDiffX(0);

    setTimeout(() => {
      dragDistanceRef.current = 0;
    }, 120);
  };

  return (
    <section
      aria-label="Sunnah Source Hero Graphic Banners"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 font-bengali w-full"
    >
      {/* Sunnah Royal Split Grid: 12-Column Responsive Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-4 lg:gap-5 items-stretch">
        {/* Left Column: Pure Graphic Main Carousel (Takes lg:col-span-8 - 67% width) */}
        <div
          className="lg:col-span-8 relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-card group aspect-[16/9] lg:aspect-auto lg:h-[430px] xl:h-[460px] select-none bg-brand-950 border border-brand-800/30 cursor-grab active:cursor-grabbing"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={handleMouseLeave}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Horizontal Sliding Banner Track with Smooth Follow & Snap Animation */}
          <div
            className={`flex h-full will-change-transform ${isDragging
                ? "transition-none"
                : "transition-transform duration-700 ease-out"
              }`}
            style={{
              transform: isDragging
                ? `translateX(calc(-${currentIndex * 100}% + ${diffX}px))`
                : `translateX(-${currentIndex * 100}%)`,
            }}
          >
            {MAIN_BANNERS.map((slide, idx) => (
              <Link
                key={slide.id}
                href={slide.link}
                prefetch={true}
                draggable={false}
                tabIndex={currentIndex === idx ? 0 : -1}
                aria-label={slide.alt}
                onClick={(e) => {
                  // Prevent accidental link navigation if user dragged more than 6px
                  if (dragDistanceRef.current > 6) {
                    e.preventDefault();
                    e.stopPropagation();
                  }
                }}
                onDragStart={(e) => e.preventDefault()}
                className="w-full h-full shrink-0 relative block overflow-hidden"
              >
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  draggable={false}
                  priority={idx === 0}
                  fetchPriority={idx === 0 ? "high" : "low"}
                  loading={idx === 0 ? "eager" : "lazy"}
                  quality={idx === 0 ? 82 : 78}
                  sizes="(max-width: 1024px) 100vw, 68vw"
                  className="object-cover object-right rounded-2xl sm:rounded-3xl transition-transform duration-700 ease-out group-hover:scale-[1.02] pointer-events-none select-none"
                />

                {/* Smooth editorial emerald scrim & warm amber glow for AAA headline contrast */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-r from-[#061A0E]/90 via-[#0A2916]/65 via-[48%] to-transparent pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-amber-400/15 blur-3xl pointer-events-none"
                />

                {/* Live razor-sharp Bengali Campaign Copy Overlay */}
                <div className="relative z-10 h-full flex flex-col justify-center pl-4 pr-3 sm:pl-[72px] sm:pr-8 lg:pl-[76px] xl:pl-20 pb-6 sm:pb-8 max-w-[60%] sm:max-w-[58%] lg:max-w-[56%] pointer-events-none">
                  {/* Offer / Purity Pill */}
                  <div className="inline-flex items-center gap-1 sm:gap-1.5 w-fit px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-white/15 backdrop-blur-sm border border-amber-300/35 text-amber-200 text-[10px] sm:text-xs font-semibold mb-1.5 sm:mb-3 shadow-xs">
                    <Sparkles className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-amber-300 shrink-0" />
                    <span className="leading-tight whitespace-nowrap">{slide.badge}</span>
                  </div>

                  {/* Campaign Headline (Semantic H1 on primary hero slide) */}
                  {idx === 0 ? (
                    <h1 className="font-hind font-bold tracking-normal text-white text-[19px] xs:text-2xl sm:text-4xl lg:text-[40px] xl:text-[46px] leading-[1.3] sm:leading-[1.28] drop-shadow-sm">
                      <span className="block">{slide.titleLine1}</span>
                      <span className="block pb-0.5 bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-300 bg-clip-text text-transparent">
                        {slide.titleHighlight}
                      </span>
                    </h1>
                  ) : (
                    <h2 className="font-hind font-bold tracking-normal text-white text-[17px] xs:text-2xl sm:text-3xl lg:text-[36px] xl:text-[42px] leading-[1.3] sm:leading-[1.28] drop-shadow-sm">
                      <span className="block">{slide.titleLine1}</span>
                      <span className="block pb-0.5 bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-300 bg-clip-text text-transparent">
                        {slide.titleHighlight}
                      </span>
                    </h2>
                  )}

                  {/* Supporting Copy */}
                  <p className="hidden sm:block mt-2.5 sm:mt-3 text-xs sm:text-sm lg:text-[15px] text-emerald-50/90 font-normal leading-relaxed max-w-sm">
                    {slide.subtitle}
                  </p>

                  {/* High-Contrast CTA Pill Button */}
                  <div className="mt-2.5 sm:mt-5 flex items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-6 h-8 sm:h-11 lg:h-12 rounded-full bg-gradient-to-r from-amber-400 via-[#F59E0B] to-accent-amber text-brand-950 font-extrabold text-[11px] sm:text-sm shadow-lg shadow-amber-500/25 group-hover:shadow-amber-400/40 transition-all whitespace-nowrap">
                      <span>{slide.ctaLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>

                  {/* Subtle Trust Micro-line (Tablet & Desktop) */}
                  <div className="hidden md:flex items-center gap-1.5 mt-3.5 text-[11px] lg:text-xs text-emerald-100/80 font-medium">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                    <span>{slide.trustLine}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Sleek Circular Navigation Arrows with Glow */}
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              prevSlide();
            }}
            aria-label="Previous Banner"
            className="hidden sm:flex absolute left-3 sm:left-3.5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/45 hover:bg-emerald-600 text-white backdrop-blur-md border border-white/20 items-center justify-center transition-all duration-200 active:scale-90 shadow-md cursor-pointer opacity-0 group-hover:opacity-100 hover:shadow-emerald-500/30 hover:border-emerald-400"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              nextSlide();
            }}
            aria-label="Next Banner"
            className="hidden sm:flex absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/45 hover:bg-emerald-600 text-white backdrop-blur-md border border-white/20 items-center justify-center transition-all duration-200 active:scale-90 shadow-md cursor-pointer opacity-0 group-hover:opacity-100 hover:shadow-emerald-500/30 hover:border-emerald-400"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          {/* Bottom Pagination Indicators (Smooth Active Pill Dot) */}
          <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 sm:gap-2 bg-black/35 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 shadow-sm pointer-events-auto">
            {MAIN_BANNERS.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setCurrentIndex(idx);
                }}
                aria-label={`Go to slide ${idx + 1}`}
                className={`transition-all duration-300 rounded-full cursor-pointer ${currentIndex === idx
                    ? "w-6 sm:w-7 h-2 sm:h-2.5 bg-accent-amber shadow-xs"
                    : "w-2 sm:w-2.5 h-2 sm:h-2.5 bg-white/50 hover:bg-white/80"
                  }`}
              />
            ))}
          </div>
        </div>

        {/* Right Column: Twin Pure Graphic Promo Cards (Takes lg:col-span-4 - 33% width, preserved on desktop >= lg) */}
        <div className="hidden lg:flex lg:col-span-4 flex-col gap-3.5 sm:gap-4 lg:gap-4 h-full justify-between">
          {TWIN_PROMOS.map((promo) => (
            <Link
              key={promo.id}
              href={promo.link}
              prefetch={true}
              draggable={false}
              aria-label={promo.alt}
              onDragStart={(e) => e.preventDefault()}
              className="group relative flex-1 w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-charcoal-200/60 hover:border-emerald-500/40 min-h-[155px] xs:min-h-[175px] sm:min-h-[195px] lg:min-h-0 block bg-stone-900"
            >
              <Image
                src={promo.image}
                alt={promo.alt}
                fill
                loading="lazy"
                quality={78}
                draggable={false}
                sizes="(max-width: 1024px) 100vw, 34vw"
                className="object-cover rounded-2xl sm:rounded-3xl transition-transform duration-300 group-hover:scale-[1.02] pointer-events-none select-none"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
