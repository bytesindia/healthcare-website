"use client";

import { ArrowRight, PhoneCall, Clock, ShieldCheck } from "@phosphor-icons/react";
import { motion } from "motion/react";
import { HERO_CONTENT, type Language } from "@/data/hospital-data";

interface HeroSectionProps {
  lang: Language;
}

export function HeroSection({ lang }: HeroSectionProps) {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#FFFFFF] pt-[124px] pb-[40px] lg:pt-[148px] lg:pb-[64px]"
    >
      {/* Subtle golden-yellow decorative band accent at top right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-[#FFCC53]/18 blur-3xl"
      />

      <div className="mx-auto max-w-[1440px] px-[20px] lg:px-[40px]">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Hero Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#09243C]/12 bg-[#F5F5F5] px-4 py-2 text-[14px] font-medium text-[#09243C]">
              <ShieldCheck size={18} weight="fill" className="text-[#6EC23A]" aria-hidden="true" />
              <span>{HERO_CONTENT.eyebrow[lang]}</span>
            </div>

            <h1
              className="font-display-tight text-[#000000] font-bold leading-[1.02]"
              style={{ fontSize: "clamp(40px, 6.2vw, 96px)" }}
            >
              {HERO_CONTENT.title[lang]}
            </h1>

            <p className="mt-6 max-w-[680px] text-[18px] font-light leading-[1.56] text-[#16213E]">
              {HERO_CONTENT.subtitle[lang]}
            </p>

            {/* Primary & Secondary CTAs (Pill-shaped per DesignMD) */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href="#appointment"
                className="inline-flex h-[56px] w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-[#09243C] px-8 text-[18px] font-medium text-[#FFFFFF] transition-all duration-150 hover:-translate-y-[3px] hover:shadow-[0px_4px_8px_1px_rgba(32,32,37,0.19)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#09243C]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                <span>{HERO_CONTENT.primaryCta[lang]}</span>
                <ArrowRight size={20} weight="bold" aria-hidden="true" />
              </a>

              <a
                href="tel:+917552400100"
                className="inline-flex h-[56px] w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-[#FFCC53] px-7 text-[18px] font-medium text-[#09243C] transition-all duration-150 hover:-translate-y-[3px] hover:shadow-[0px_10px_10px_4px_rgba(32,32,37,0.23)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#09243C]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                <PhoneCall size={20} weight="bold" aria-hidden="true" />
                <span>{HERO_CONTENT.secondaryCta[lang]}</span>
              </a>
            </div>
          </motion.div>

          {/* Right Highlight Card (Sharp corners 0px for large cards per DesignMD) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <div className="border border-[#EBEBEB] bg-[#09243C] p-8 text-[#FFFFFF]">
              <div className="flex items-center gap-2 text-[14px] font-medium uppercase tracking-[1.5px] text-[#FFCC53]">
                <Clock size={18} weight="bold" aria-hidden="true" />
                <span>{lang === "en" ? "OPD & Emergency Hours" : "OPD एवं आपातकालीन समय"}</span>
              </div>
              <p
                className="mt-4 text-[28px] font-medium leading-[1.15] tracking-[-1px]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {lang === "en"
                  ? "Immediate Triage & Same-Day Specialist Consultations"
                  : "तत्काल ट्रायज और सेम-डे विशेषज्ञ परामर्श"}
              </p>
              <div className="mt-6 space-y-3 border-t border-[#FFFFFF]/15 pt-5 text-[15px] text-[#FFFFFF]/90">
                <div className="flex justify-between">
                  <span>{lang === "en" ? "Emergency & Trauma" : "आपातकालीन सेवा"}</span>
                  <span className="font-bold text-[#C4FDA0]">24 × 7 Open</span>
                </div>
                <div className="flex justify-between">
                  <span>{lang === "en" ? "Morning OPD" : "प्रातः OPD"}</span>
                  <span>9:00 AM – 2:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>{lang === "en" ? "Evening OPD" : "सायं OPD"}</span>
                  <span>5:00 PM – 8:30 PM</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Key Trust Metrics Bar */}
        <div className="mt-12 grid grid-cols-2 gap-4 border-t border-[#EBEBEB] pt-8 md:grid-cols-4">
          {HERO_CONTENT.stats.map((stat) => (
            <div key={stat.value} className="border-l-2 border-[#FFCC53] pl-4">
              <div
                className="text-[36px] font-bold leading-none tracking-[-1px] text-[#09243C] lg:text-[44px]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {stat.value}
              </div>
              <div className="mt-2 text-[15px] font-medium text-[#515F66]">
                {stat.label[lang]}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
