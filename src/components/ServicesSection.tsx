"use client";

import { Ambulance, Flask, CreditCard, Pill } from "@phosphor-icons/react";
import { motion } from "motion/react";
import type { Language } from "@/data/hospital-data";

interface ServicesSectionProps {
  lang: Language;
}

const SERVICES = [
  {
    icon: Ambulance,
    title: { en: "24/7 ACLS Ambulance", hi: "24/7 एसीएलएस एम्बुलेंस" },
    desc: {
      en: "GPS-enabled cardiac & trauma ambulances with trained paramedics on standby.",
      hi: "प्रशिक्षित पैरामेडिक्स के साथ जीपीएस-सक्षम कार्डियक और ट्रॉमा एम्बुलेंस।",
    },
  },
  {
    icon: Flask,
    title: { en: "NABL Diagnostics & Lab", hi: "एनएबीएल डायग्नोस्टिक्स और लैब" },
    desc: {
      en: "Same-day digital pathology, MRI, CT Scan, and preventive health packages.",
      hi: "सेम-डे डिजिटल पैथोलॉजी, एमआरआई, सीटी स्कैन और स्वास्थ्य जांच।",
    },
  },
  {
    icon: CreditCard,
    title: { en: "Cashless Insurance Desk", hi: "कैशलेस बीमा सहायता" },
    desc: {
      en: "Dedicated TPA desk supporting major health insurance providers and Ayushman Bharat.",
      hi: "प्रमुख स्वास्थ्य बीमा और आयुष्मान भारत के लिए समर्पित टीपीए डेस्क।",
    },
  },
  {
    icon: Pill,
    title: { en: "24-Hour In-House Pharmacy", hi: "24 घंटे इन-हाउस फार्मेसी" },
    desc: {
      en: "Authenticated medicines, surgical supplies, and discharge medication counseling.",
      hi: "प्रमाणित दवाइयां, सर्जिकल सामग्री और डिस्चार्ज दवा परामर्श।",
    },
  },
];

export function ServicesSection({ lang }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="border-t border-[#EBEBEB] bg-[#FFFFFF] py-[40px] lg:py-[64px]"
    >
      <div className="mx-auto max-w-[1440px] px-[20px] lg:px-[40px]">
        <div className="mb-10">
          <p className="text-[14px] font-medium uppercase tracking-[2px] text-[#515F66]">
            {lang === "en" ? "Patient Support" : "रोगी सहायता"}
          </p>
          <h2
            className="mt-2 text-[36px] font-bold leading-[1.1] tracking-[-1px] text-[#000000] lg:text-[48px]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {lang === "en" ? "24/7 Hospital Services" : "24/7 अस्पताल सेवाएं"}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((svc, idx) => {
            const Icon = svc.icon;
            return (
              <motion.div
                key={svc.title.en}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="suyash-card p-6"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#FFCC53] text-[#09243C]">
                  <Icon size={24} weight="bold" aria-hidden="true" />
                </div>
                <h3
                  className="mt-5 text-[20px] font-bold text-[#000000]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {svc.title[lang]}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.56] text-[#515F66]">
                  {svc.desc[lang]}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
