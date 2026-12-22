"use client";

import { CalendarCheck, Clock } from "@phosphor-icons/react";
import { motion } from "motion/react";
import { DOCTORS, type Language } from "@/data/hospital-data";

interface DoctorsSectionProps {
  lang: Language;
  onScheduleDoctor: (doctorId: string, departmentId: string) => void;
}

export function DoctorsSection({ lang, onScheduleDoctor }: DoctorsSectionProps) {
  return (
    <section
      id="doctors"
      className="border-t border-[#EBEBEB] bg-[#F7F7F7] py-[40px] lg:py-[64px]"
    >
      <div className="mx-auto max-w-[1440px] px-[20px] lg:px-[40px]">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-[14px] font-medium uppercase tracking-[2px] text-[#515F66]">
              {lang === "en" ? "Medical Leadership" : "चिकित्सा नेतृत्व"}
            </p>
            <h2
              className="mt-2 text-[36px] font-bold leading-[1.1] tracking-[-1px] text-[#000000] lg:text-[48px]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {lang === "en" ? "Expert Doctors" : "हमारे अनुभवी डॉक्टर"}
            </h2>
          </div>
          <p className="max-w-[460px] text-[16px] leading-[1.56] text-[#515F66]">
            {lang === "en"
              ? "Board-certified specialists committed to transparent diagnosis, evidence-based treatment, and compassionate follow-up."
              : "सटीक निदान और सहानुभूतिपूर्ण उपचार के लिए समर्पित प्रमाणित विशेषज्ञ चिकित्सक।"}
          </p>
        </div>

        {/* 4-column Doctor Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {DOCTORS.map((doc, idx) => (
            <motion.article
              key={doc.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.05, 0.2) }}
              className="suyash-card flex flex-col justify-between p-6"
            >
              <div>
                {/* Avatar + Status Badge */}
                <div className="flex items-center justify-between gap-3">
                  <div
                    className="flex h-14 w-14 items-center justify-center rounded-full bg-[#09243C] text-[18px] font-bold text-[#FFFFFF]"
                    aria-hidden="true"
                  >
                    {doc.initials}
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-[12px] font-semibold ${
                      doc.status === "available"
                        ? "bg-[#C4FDA0] text-[#09243C]"
                        : "bg-[#09243C] text-[#FFFFFF]"
                    }`}
                  >
                    {doc.statusLabel[lang]}
                  </span>
                </div>

                <h3
                  className="mt-5 text-[22px] font-bold leading-[1.2] text-[#000000]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {doc.name}
                </h3>
                <p className="mt-1 text-[15px] font-medium text-[#09243C]">
                  {doc.role[lang]}
                </p>
                <p className="mt-2 text-[14px] text-[#515F66]">{doc.qualification}</p>
                <p className="mt-1 text-[14px] font-medium text-[#16213E]">
                  {doc.experience[lang]}
                </p>
              </div>

              <div className="mt-6 border-t border-[#EBEBEB] pt-4">
                <div className="mb-4 flex items-center gap-2 text-[13px] text-[#515F66]">
                  <Clock size={16} weight="regular" aria-hidden="true" />
                  <span>{doc.schedule[lang]}</span>
                </div>

                <a
                  href="#appointment"
                  onClick={() => onScheduleDoctor(doc.id, doc.departmentId)}
                  className="inline-flex h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#09243C] px-5 text-[16px] font-medium text-[#FFFFFF] transition-all duration-150 hover:-translate-y-[2px] hover:shadow-[0px_4px_8px_1px_rgba(32,32,37,0.19)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#09243C]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  <CalendarCheck size={18} weight="bold" aria-hidden="true" />
                  <span>{lang === "en" ? "Schedule Visit" : "समय तय करें"}</span>
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
