"use client";

import { NAV_LINKS, type Language } from "@/data/hospital-data";

interface FooterProps {
  lang: Language;
}

export function Footer({ lang }: FooterProps) {
  return (
    <footer className="bg-[#09243C] text-[#FFFFFF]">
      <div className="mx-auto max-w-[1440px] px-[20px] py-[48px] lg:px-[40px]">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFCC53] text-[#09243C] font-bold text-lg"
                aria-hidden="true"
              >
                S
              </span>
              <span
                className="text-[22px] font-bold tracking-tight"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Suyash Multi Speciality Hospital
              </span>
            </div>
            <p className="mt-4 max-w-[400px] text-[15px] leading-[1.56] text-[#FFFFFF]/80">
              {lang === "en"
                ? "Committed to clinical excellence, ethical medical practice, and patient-first care 24 hours a day."
                : "नैतिक चिकित्सा, उत्कृष्ट उपचार और 24 घंटे रोगी-केंद्रित देखभाल के लिए समर्पित।"}
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-[14px] font-bold uppercase tracking-[1.5px] text-[#FFCC53]">
              {lang === "en" ? "Quick Navigation" : "त्वरित लिंक"}
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-[15px]">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-block py-1 text-[#FFFFFF]/85 hover:text-[#FFCC53] hover:underline"
                  >
                    {item.label[lang]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[14px] font-bold uppercase tracking-[1.5px] text-[#FFCC53]">
              {lang === "en" ? "Emergency Contact" : "आपातकालीन संपर्क"}
            </h3>
            <p className="mt-4 text-[20px] font-bold text-[#FFFFFF]">+91 755 240 0100</p>
            <p className="mt-2 text-[14px] text-[#FFFFFF]/80">
              5/1 Residency Area, AB Road, Indore, MP
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#FFFFFF]/15 pt-6 text-[13px] text-[#FFFFFF]/70 sm:flex-row sm:items-center">
          <p>© 2026 Suyash Multi Speciality Hospital. All rights reserved.</p>
          <p>{lang === "en" ? "NABH Accredited Healthcare Facility" : "NABH मान्यता प्राप्त चिकित्सा केंद्र"}</p>
        </div>
      </div>
    </footer>
  );
}
