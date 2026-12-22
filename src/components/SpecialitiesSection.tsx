"use client";

import {
  Heart,
  Brain,
  Bone,
  Baby,
  FirstAidKit,
  Stethoscope,
  Pulse,
  ShieldPlus,
  ArrowUpRight,
} from "@phosphor-icons/react";
import { motion } from "motion/react";
import { SPECIALITIES, type Language, type SpecialityItem } from "@/data/hospital-data";

interface SpecialitiesSectionProps {
  lang: Language;
  onSelectDepartment: (departmentId: string) => void;
}

function SpecialityIcon({ icon }: { icon: SpecialityItem["icon"] }) {
  const props = { size: 28, weight: "duotone" as const, "aria-hidden": true as const };
  switch (icon) {
    case "heart":
      return <Heart {...props} />;
    case "brain":
      return <Brain {...props} />;
    case "bone":
      return <Bone {...props} />;
    case "baby":
      return <Baby {...props} />;
    case "firstAid":
      return <FirstAidKit {...props} />;
    case "stethoscope":
      return <Stethoscope {...props} />;
    case "pulse":
      return <Pulse {...props} />;
    case "shield":
      return <ShieldPlus {...props} />;
  }
}

export function SpecialitiesSection({ lang, onSelectDepartment }: SpecialitiesSectionProps) {
  return (
    <section
      id="specialities"
      className="border-t border-[#EBEBEB] bg-[#FFFFFF] py-[40px] lg:py-[64px]"
    >
      <div className="mx-auto max-w-[1440px] px-[20px] lg:px-[40px]">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-[14px] font-medium uppercase tracking-[2px] text-[#515F66]">
              {lang === "en" ? "Centres of Excellence" : "उत्कृष्टता केंद्र"}
            </p>
            <h2
              className="mt-2 text-[36px] font-bold leading-[1.1] tracking-[-1px] text-[#000000] lg:text-[48px]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {lang === "en" ? "Specialized Medical Care" : "विशेषज्ञ चिकित्सा सेवाएं"}
            </h2>
          </div>
          <p className="max-w-[460px] text-[16px] leading-[1.56] text-[#515F66]">
            {lang === "en"
              ? "Integrated clinical departments equipped with modern diagnostics, surgical suites, and dedicated recovery units."
              : "आधुनिक जांच, ऑपरेशन थिएटर और समर्पित रिकवरी यूनिट से सुसज्जित चिकित्सा विभाग।"}
          </p>
        </div>

        {/* 4-column sharp-cornered grid per DesignMD */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {SPECIALITIES.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.24) }}
              className="suyash-card flex flex-col justify-between p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-12 w-12 items-center justify-center bg-[#09243C] text-[#FFCC53]">
                    <SpecialityIcon icon={item.icon} />
                  </div>
                  <span className="rounded-full bg-[#F5F5F5] px-3 py-1 text-[12px] font-medium text-[#09243C]">
                    {item.highlight[lang]}
                  </span>
                </div>

                <h3
                  className="mt-5 text-[22px] font-bold leading-[1.2] text-[#000000]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {item.title[lang]}
                </h3>

                <p className="mt-3 text-[15px] leading-[1.56] text-[#515F66]">
                  {item.description[lang]}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#EBEBEB] pt-4">
                <span className="text-[14px] font-medium text-[#16213E]">
                  {item.doctorsCount} {lang === "en" ? "Specialists" : "विशेषज्ञ"}
                </span>
                <a
                  href="#appointment"
                  onClick={() => onSelectDepartment(item.id)}
                  className="inline-flex min-h-[44px] items-center gap-1 text-[15px] font-medium text-[#09243C] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#09243C]"
                >
                  <span>{lang === "en" ? "Consult" : "परामर्श लें"}</span>
                  <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
