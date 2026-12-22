"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { SpecialitiesSection } from "@/components/SpecialitiesSection";
import { DoctorsSection } from "@/components/DoctorsSection";
import { ServicesSection } from "@/components/ServicesSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { AppointmentSection } from "@/components/AppointmentSection";
import { Footer } from "@/components/Footer";
import type { Language } from "@/data/hospital-data";

export default function HomePage() {
  const [lang, setLang] = useState<Language>("en");
  const [selectedDepartment, setSelectedDepartment] = useState("cardiology");
  const [selectedDoctor, setSelectedDoctor] = useState("");

  const handleToggleLang = () => {
    setLang((prev) => (prev === "en" ? "hi" : "en"));
  };

  const handleScheduleDoctor = (doctorId: string, departmentId: string) => {
    setSelectedDoctor(doctorId);
    setSelectedDepartment(departmentId);
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[1000] focus:rounded-full focus:bg-[#09243C] focus:px-5 focus:py-3 focus:text-[#FFFFFF]"
      >
        Skip to main content
      </a>

      <Navbar lang={lang} onToggleLang={handleToggleLang} />

      <main id="main-content" className="flex-1">
        <HeroSection lang={lang} />
        <SpecialitiesSection
          lang={lang}
          onSelectDepartment={(deptId) => {
            setSelectedDepartment(deptId);
            setSelectedDoctor("");
          }}
        />
        <DoctorsSection lang={lang} onScheduleDoctor={handleScheduleDoctor} />
        <ServicesSection lang={lang} />
        <TestimonialsSection lang={lang} />
        <AppointmentSection
          lang={lang}
          selectedDepartment={selectedDepartment}
          selectedDoctor={selectedDoctor}
          onChangeDepartment={setSelectedDepartment}
          onChangeDoctor={setSelectedDoctor}
        />
      </main>

      <Footer lang={lang} />
    </>
  );
}
