"use client";

import { useState, useEffect } from "react";
import { CaretLeft, CaretRight, Pause, Play, Quotes } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "motion/react";
import { TESTIMONIALS, type Language } from "@/data/hospital-data";

interface TestimonialsSectionProps {
  lang: Language;
}

export function TestimonialsSection({ lang }: TestimonialsSectionProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = TESTIMONIALS.length;
  const current = TESTIMONIALS[index];

  useEffect(() => {
    if (paused) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % total);
    }, 6500);
    return () => clearInterval(timer);
  }, [paused, total]);

  const goPrev = () => setIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setIndex((prev) => (prev + 1) % total);

  return (
    <section
      id="testimonials"
      className="border-t border-[#EBEBEB] bg-[#FFFFFF] py-[40px] lg:py-[64px]"
    >
      <div className="mx-auto max-w-[1440px] px-[20px] lg:px-[40px]">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[14px] font-medium uppercase tracking-[2px] text-[#515F66]">
              {lang === "en" ? "Patient Stories" : "मरीज़ों के अनुभव"}
            </p>
            <h2
              className="mt-2 text-[36px] font-bold leading-[1.1] tracking-[-1px] text-[#000000] lg:text-[48px]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {lang === "en" ? "Trusted by Families" : "परिवारों का विश्वास"}
            </h2>
          </div>

          {/* Carousel Controls (Prev / Pause / Next) */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous testimonial"
              className="inline-flex h-[48px] w-[48px] cursor-pointer items-center justify-center rounded-full border border-[#EBEBEB] bg-[#FFFFFF] text-[#09243C] transition-colors hover:bg-[#F5F5F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#09243C]"
            >
              <CaretLeft size={20} weight="bold" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Resume testimonial rotation" : "Pause testimonial rotation"}
              aria-pressed={paused}
              className="inline-flex h-[48px] w-[48px] cursor-pointer items-center justify-center rounded-full border border-[#EBEBEB] bg-[#FFFFFF] text-[#09243C] transition-colors hover:bg-[#F5F5F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#09243C]"
            >
              {paused ? (
                <Play size={18} weight="fill" aria-hidden="true" />
              ) : (
                <Pause size={18} weight="fill" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next testimonial"
              className="inline-flex h-[48px] w-[48px] cursor-pointer items-center justify-center rounded-full border border-[#EBEBEB] bg-[#FFFFFF] text-[#09243C] transition-colors hover:bg-[#F5F5F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#09243C]"
            >
              <CaretRight size={20} weight="bold" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Testimonial Card */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          className="border border-[#EBEBEB] bg-[#F5F5F5] p-8 lg:p-12"
          aria-roledescription="carousel"
          aria-label="Patient Testimonials"
        >
          <div className="sr-only" aria-live="polite">
            {`Showing testimonial ${index + 1} of ${total}`}
          </div>

          <Quotes size={40} weight="fill" className="text-[#FFCC53]" aria-hidden="true" />

          <AnimatePresence mode="wait">
            <motion.blockquote
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="mt-4"
            >
              <p
                className="text-[24px] font-black uppercase leading-[1.23] text-[#09243C] lg:text-[34px]"
                style={{ fontFamily: "var(--font-quote)" }}
              >
                &ldquo;{current.quote[lang]}&rdquo;
              </p>
              <footer className="mt-6 flex flex-wrap items-center gap-3 text-[16px]">
                <span className="font-bold text-[#000000]">{current.patientName}</span>
                <span className="text-[#6B7280]" aria-hidden="true">
                  ·
                </span>
                <span className="font-medium text-[#515F66]">{current.department[lang]}</span>
                <span className="text-[#6B7280]" aria-hidden="true">
                  ·
                </span>
                <span className="text-[#515F66]">{current.location}</span>
              </footer>
            </motion.blockquote>
          </AnimatePresence>

          {/* Dot Indicators */}
          <div className="mt-8 flex items-center gap-2">
            {TESTIMONIALS.map((t, i) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`View testimonial ${i + 1}`}
                aria-current={i === index ? "true" : undefined}
                className={`h-2.5 cursor-pointer rounded-full transition-all ${
                  i === index ? "w-8 bg-[#09243C]" : "w-2.5 bg-[#E1E5E8] hover:bg-[#515F66]"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
