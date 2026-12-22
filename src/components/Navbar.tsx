"use client";

import { useState, useEffect } from "react";
import { List, X, PhoneCall, Globe } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "motion/react";
import { NAV_LINKS, type Language } from "@/data/hospital-data";

interface NavbarProps {
  lang: Language;
  onToggleLang: () => void;
}

export function Navbar({ lang, onToggleLang }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("#about");

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => l.href.slice(1));
    const onScroll = () => {
      const y = window.scrollY + 120;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && y >= el.offsetTop && y < el.offsetTop + el.offsetHeight) {
          setActiveHash(`#${id}`);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-4 left-0 right-0 z-[999] px-[20px]">
      <div className="mx-auto max-w-[1440px]">
        <nav
          aria-label="Primary Navigation"
          className="flex min-h-[72px] items-center justify-between rounded-[30px] border border-[#09243C]/12 bg-[#FFFFFF]/98 px-[10px] py-[7px] pl-5 backdrop-blur-sm"
          style={{ boxShadow: "rgba(0, 0, 0, 0.08) -8px 8px 24px 0px" }}
        >
          {/* Brand Mark */}
          <a
            href="#about"
            className="flex items-center gap-3 rounded-full py-1 pr-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#09243C]"
          >
            <span
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#09243C] text-[#FFCC53] font-bold text-lg"
              aria-hidden="true"
            >
              S
            </span>
            <div className="flex flex-col leading-tight">
              <span
                className="text-[18px] font-bold tracking-tight text-[#09243C]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Suyash Hospital
              </span>
              <span className="text-[12px] font-medium text-[#515F66]">
                {lang === "en" ? "Multi Speciality" : "मल्टी स्पेशलिटी"}
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links (1280px+ shows all, <=1024px collapses) */}
          <div className="hidden lg:flex items-center gap-1" style={{ fontFamily: "var(--font-nav)" }}>
            {NAV_LINKS.map((item) => {
              const isActive = activeHash === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-4 py-2.5 text-[15px] font-normal capitalize leading-[1.56] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#09243C] ${
                    isActive
                      ? "bg-[#09243C]/8 font-medium text-[#09243C]"
                      : "text-[#515F66] hover:bg-[#E9E6ED] hover:text-[#09243C]"
                  }`}
                >
                  {item.label[lang]}
                </a>
              );
            })}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleLang}
              aria-label={lang === "en" ? "Switch language to Hindi" : "Switch language to English"}
              className="inline-flex h-[44px] min-w-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#EBEBEB] bg-[#FFFFFF] px-3.5 text-[14px] font-medium text-[#09243C] transition-colors hover:bg-[#F5F5F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#09243C]"
            >
              <Globe size={18} weight="regular" aria-hidden="true" />
              <span>{lang === "en" ? "हिं" : "EN"}</span>
            </button>

            <a
              href="tel:+917552400100"
              className="hidden sm:inline-flex h-[48px] items-center gap-2 rounded-full border border-[#EBEBEB] bg-[#FFCC53] px-5 text-[15px] font-medium text-[#09243C] transition-all duration-150 hover:-translate-y-[2px] hover:shadow-[0px_4px_8px_1px_rgba(32,32,37,0.19)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#09243C]"
            >
              <PhoneCall size={18} weight="bold" aria-hidden="true" />
              <span>{lang === "en" ? "Emergency" : "आपातकाल"}</span>
            </a>

            <a
              href="#appointment"
              className="hidden md:inline-flex h-[48px] items-center rounded-full bg-[#09243C] px-6 text-[16px] font-medium text-[#FFFFFF] transition-all duration-150 hover:-translate-y-[2px] hover:shadow-[0px_4px_8px_1px_rgba(32,32,37,0.19)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#09243C]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {lang === "en" ? "Book Visit" : "अपॉइंटमेंट"}
            </a>

            {/* Mobile Menu Toggle (visible at <=1024px per DesignMD) */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-[44px] w-[44px] cursor-pointer items-center justify-center rounded-[8px] border border-[#09243C]/20 bg-[#09243C] text-[#FFFFFF] lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#09243C]"
            >
              {mobileOpen ? (
                <X size={22} weight="bold" aria-hidden="true" />
              ) : (
                <List size={22} weight="bold" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-nav-drawer"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="mt-2 rounded-[20px] border border-[#EBEBEB] bg-[#FFFFFF] p-4 lg:hidden"
              style={{ boxShadow: "rgba(0, 0, 0, 0.08) -8px 8px 24px 0px" }}
            >
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[44px] items-center rounded-full px-4 text-[16px] font-medium capitalize text-[#16213E] hover:bg-[#F5F5F5]"
                  >
                    {item.label[lang]}
                  </a>
                ))}
                <div className="mt-3 flex flex-col gap-2 border-t border-[#EBEBEB] pt-3">
                  <a
                    href="#appointment"
                    onClick={() => setMobileOpen(false)}
                    className="flex h-[48px] items-center justify-center rounded-full bg-[#09243C] px-6 text-[16px] font-medium text-[#FFFFFF]"
                  >
                    {lang === "en" ? "Book Appointment" : "अपॉइंटमेंट बुक करें"}
                  </a>
                  <a
                    href="tel:+917552400100"
                    className="flex h-[48px] items-center justify-center gap-2 rounded-full bg-[#FFCC53] px-6 text-[16px] font-medium text-[#09243C]"
                  >
                    <PhoneCall size={18} weight="bold" aria-hidden="true" />
                    <span>+91 755 240 0100</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
