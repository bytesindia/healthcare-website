"use client";

import { useState, useRef, useEffect, type FormEvent } from "react";
import { CheckCircle, MapPin, PhoneCall, EnvelopeSimple } from "@phosphor-icons/react";
import { DOCTORS, SPECIALITIES, type Language } from "@/data/hospital-data";

interface AppointmentSectionProps {
  lang: Language;
  selectedDepartment: string;
  selectedDoctor: string;
  onChangeDepartment: (dept: string) => void;
  onChangeDoctor: (doc: string) => void;
}

interface FormErrors {
  name?: string;
  phone?: string;
  date?: string;
}

export function AppointmentSection({
  lang,
  selectedDepartment,
  selectedDoctor,
  onChangeDepartment,
  onChangeDoctor,
}: AppointmentSectionProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const errorSummaryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (Object.keys(errors).length > 0 && errorSummaryRef.current) {
      errorSummaryRef.current.focus();
    }
  }, [errors]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};

    if (!name.trim()) {
      nextErrors.name =
        lang === "en" ? "Please enter the patient's full name." : "कृपया रोगी का पूरा नाम दर्ज करें।";
    }
    if (!phone.trim() || phone.replace(/\D/g, "").length < 10) {
      nextErrors.phone =
        lang === "en"
          ? "Please enter a valid 10-digit mobile number."
          : "कृपया मान्य 10-अंकीय मोबाइल नंबर दर्ज करें।";
    }
    if (!date) {
      nextErrors.date =
        lang === "en" ? "Please select a preferred appointment date." : "कृपया अपॉइंटमेंट की तिथि चुनें।";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmitted(false);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  const errorList = Object.entries(errors);

  return (
    <section
      id="appointment"
      className="border-t border-[#EBEBEB] bg-[#F7F7F7] py-[40px] lg:py-[64px]"
    >
      <div className="mx-auto max-w-[1440px] px-[20px] lg:px-[40px]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Info Column */}
          <div className="lg:col-span-5">
            <p className="text-[14px] font-medium uppercase tracking-[2px] text-[#515F66]">
              {lang === "en" ? "Appointments & Desk" : "अपॉइंटमेंट एवं सहायता"}
            </p>
            <h2
              className="mt-2 text-[36px] font-bold leading-[1.1] tracking-[-1px] text-[#000000] lg:text-[48px]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {lang === "en" ? "Book Your Consultation" : "अपना परामर्श बुक करें"}
            </h2>
            <p className="mt-4 text-[18px] font-light leading-[1.56] text-[#16213E]">
              {lang === "en"
                ? "Schedule an OPD visit or specialist consultation. Our patient care coordinator will confirm your slot within 15 minutes."
                : "OPD या विशेषज्ञ परामर्श बुक करें। हमारी टीम 15 मिनट के भीतर आपके समय की पुष्टि करेगी।"}
            </p>

            <div className="mt-8 space-y-5 border-t border-[#EBEBEB] pt-6">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#09243C] text-[#FFCC53]">
                  <PhoneCall size={20} weight="bold" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-[14px] font-medium text-[#515F66]">
                    {lang === "en" ? "24/7 Helpline & OPD Desk" : "24/7 हेल्पलाइन"}
                  </div>
                  <a
                    href="tel:+917552400100"
                    className="text-[18px] font-bold text-[#09243C] hover:underline"
                  >
                    +91 755 240 0100
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#09243C] text-[#FFCC53]">
                  <EnvelopeSimple size={20} weight="bold" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-[14px] font-medium text-[#515F66]">
                    {lang === "en" ? "Patient Care Email" : "ईमेल"}
                  </div>
                  <a
                    href="mailto:care@suyashhospital.com"
                    className="text-[18px] font-bold text-[#09243C] hover:underline"
                  >
                    care@suyashhospital.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#09243C] text-[#FFCC53]">
                  <MapPin size={20} weight="bold" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-[14px] font-medium text-[#515F66]">
                    {lang === "en" ? "Hospital Campus" : "अस्पताल पता"}
                  </div>
                  <p className="text-[16px] font-medium text-[#16213E]">
                    5/1 Residency Area, AB Road, Indore, MP 452001
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Card (DesignMD: #F5F5F5 bg, 1px #E1E5E8 border, 10px radius, 24px padding) */}
          <div className="lg:col-span-7">
            <div className="rounded-[10px] border border-[#E1E5E8] bg-[#F5F5F5] p-[24px] lg:p-[32px]">
              {submitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex flex-col items-start gap-4 bg-[#FFFFFF] p-8 border border-[#EBEBEB]"
                >
                  <CheckCircle size={44} weight="fill" className="text-[#6EC23A]" aria-hidden="true" />
                  <h3
                    className="text-[28px] font-bold tracking-[-1px] text-[#09243C]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {lang === "en" ? "Appointment Request Received" : "अपॉइंटमेंट अनुरोध प्राप्त हुआ"}
                  </h3>
                  <p className="text-[16px] leading-[1.56] text-[#16213E]">
                    {lang === "en"
                      ? `Thank you, ${name}. Our coordination desk will call ${phone} shortly to confirm your slot on ${date}.`
                      : `धन्यवाद ${name}। हमारी टीम ${date} के लिए आपके समय की पुष्टि हेतु ${phone} पर शीघ्र संपर्क करेगी।`}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setPhone("");
                      setDate("");
                      setNotes("");
                    }}
                    className="mt-2 inline-flex h-[48px] cursor-pointer items-center rounded-full bg-[#09243C] px-6 text-[16px] font-medium text-[#FFFFFF]"
                  >
                    {lang === "en" ? "Book Another Visit" : "नया अपॉइंटमेंट बुक करें"}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  {errorList.length > 0 && (
                    <div
                      ref={errorSummaryRef}
                      tabIndex={-1}
                      role="alert"
                      className="mb-6 rounded-[8px] border border-[rgb(220,53,69)] bg-[#FFFFFF] p-4 text-[14px] text-[rgb(220,53,69)]"
                    >
                      <p className="font-bold">
                        {lang === "en"
                          ? "Please review the following fields:"
                          : "कृपया निम्नलिखित जानकारी जांचें:"}
                      </p>
                      <ul className="mt-1 list-disc pl-5">
                        {errorList.map(([field, msg]) => (
                          <li key={field}>
                            <a href={`#field-${field}`} className="underline">
                              {msg}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div>
                      <label
                        htmlFor="field-name"
                        className="mb-2 block text-[16px] font-normal text-[#515F66]"
                      >
                        {lang === "en" ? "Patient Full Name *" : "रोगी का पूरा नाम *"}
                      </label>
                      <input
                        id="field-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={lang === "en" ? "e.g. Aarav Sharma" : "जैसे: आरव शर्मा"}
                        aria-invalid={Boolean(errors.name)}
                        className={`suyash-input w-full ${errors.name ? "suyash-input--error" : ""}`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-[13px] text-[rgb(220,53,69)]">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="field-phone"
                        className="mb-2 block text-[16px] font-normal text-[#515F66]"
                      >
                        {lang === "en" ? "Mobile Number *" : "मोबाइल नंबर *"}
                      </label>
                      <input
                        id="field-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        aria-invalid={Boolean(errors.phone)}
                        className={`suyash-input w-full ${errors.phone ? "suyash-input--error" : ""}`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-[13px] text-[rgb(220,53,69)]">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="field-department"
                        className="mb-2 block text-[16px] font-normal text-[#515F66]"
                      >
                        {lang === "en" ? "Department" : "विभाग"}
                      </label>
                      <select
                        id="field-department"
                        value={selectedDepartment}
                        onChange={(e) => onChangeDepartment(e.target.value)}
                        className="suyash-input w-full"
                      >
                        {SPECIALITIES.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.title[lang]}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="field-doctor"
                        className="mb-2 block text-[16px] font-normal text-[#515F66]"
                      >
                        {lang === "en" ? "Preferred Doctor" : "पसंदीदा डॉक्टर"}
                      </label>
                      <select
                        id="field-doctor"
                        value={selectedDoctor}
                        onChange={(e) => onChangeDoctor(e.target.value)}
                        className="suyash-input w-full"
                      >
                        <option value="">
                          {lang === "en" ? "Any Available Specialist" : "कोई भी उपलब्ध विशेषज्ञ"}
                        </option>
                        {DOCTORS.map((d) => (
                          <option key={d.id} value={d.id}>
                            {d.name} ({d.role[lang]})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="md:col-span-2">
                      <label
                        htmlFor="field-date"
                        className="mb-2 block text-[16px] font-normal text-[#515F66]"
                      >
                        {lang === "en" ? "Preferred Date *" : "पसंदीदा तिथि *"}
                      </label>
                      <input
                        id="field-date"
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        aria-invalid={Boolean(errors.date)}
                        className={`suyash-input w-full ${errors.date ? "suyash-input--error" : ""}`}
                      />
                      {errors.date && (
                        <p className="mt-1.5 text-[13px] text-[rgb(220,53,69)]">{errors.date}</p>
                      )}
                    </div>

                    <div className="md:col-span-2">
                      <label
                        htmlFor="field-notes"
                        className="mb-2 block text-[16px] font-normal text-[#515F66]"
                      >
                        {lang === "en" ? "Symptoms or Notes (Optional)" : "लक्षण या नोट्स (वैकल्पिक)"}
                      </label>
                      <textarea
                        id="field-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder={
                          lang === "en"
                            ? "Briefly describe your concern or preferred time slot..."
                            : "अपनी समस्या या पसंदीदा समय लिखें..."
                        }
                        className="suyash-input w-full resize-y"
                      />
                    </div>
                  </div>

                  {/* Golden-yellow CTA Fill per DesignMD Section 2: Interactive CTA Fill (#FFCC53) */}
                  <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      className="inline-flex h-[56px] w-full sm:w-auto cursor-pointer items-center justify-center rounded-full bg-[#FFCC53] px-8 text-[18px] font-medium text-[#09243C] transition-all duration-150 hover:-translate-y-[2px] hover:shadow-[0px_10px_10px_4px_rgba(32,32,37,0.23)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#09243C]"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {lang === "en" ? "Confirm Appointment Request" : "अपॉइंटमेंट अनुरोध भेजें"}
                    </button>
                    <span className="text-[13px] text-[#515F66]">
                      {lang === "en"
                        ? "No advance payment required for OPD booking."
                        : "OPD बुकिंग के लिए कोई अग्रिम भुगतान आवश्यक नहीं।"}
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
