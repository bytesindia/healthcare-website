export type Language = "en" | "hi";

export interface SpecialityItem {
  id: string;
  title: { en: string; hi: string };
  description: { en: string; hi: string };
  icon: "heart" | "brain" | "bone" | "baby" | "firstAid" | "stethoscope" | "pulse" | "shield";
  doctorsCount: number;
  highlight: { en: string; hi: string };
}

export interface DoctorItem {
  id: string;
  name: string;
  role: { en: string; hi: string };
  departmentId: string;
  experience: { en: string; hi: string };
  qualification: string;
  status: "available" | "consultation" | "booked";
  statusLabel: { en: string; hi: string };
  schedule: { en: string; hi: string };
  initials: string;
}

export interface TestimonialItem {
  id: string;
  quote: { en: string; hi: string };
  patientName: string;
  department: { en: string; hi: string };
  location: string;
}

export const NAV_LINKS = [
  { href: "#about", label: { en: "About", hi: "हमारे बारे में" } },
  { href: "#specialities", label: { en: "Specialities", hi: "विशेषज्ञताएं" } },
  { href: "#doctors", label: { en: "Doctors", hi: "डॉक्टर" } },
  { href: "#services", label: { en: "Services", hi: "सेवाएं" } },
  { href: "#testimonials", label: { en: "Testimonials", hi: "अनुभव" } },
  { href: "#appointment", label: { en: "Contact", hi: "संपर्क" } },
] as const;

export const HERO_CONTENT = {
  eyebrow: {
    en: "NABH Accredited Multi-Speciality Care · 24/7 Emergency",
    hi: "NABH मान्यता प्राप्त मल्टी-स्पेशलिटी केयर · 24/7 आपातकालीन सेवा",
  },
  title: {
    en: "Compassionate Care, Clinical Excellence.",
    hi: "सहानुभूतिपूर्ण देखभाल, उत्कृष्ट चिकित्सा।",
  },
  subtitle: {
    en: "Suyash Multi Speciality Hospital combines trusted medical expertise with warm, accessible care for every patient and family—from routine consultations to critical 24/7 emergency response.",
    hi: "सुयश मल्टी स्पेशलिटी हॉस्पिटल प्रत्येक रोगी और परिवार के लिए विश्वसनीय चिकित्सा विशेषज्ञता और संवेदनशील देखभाल प्रदान करता है।",
  },
  primaryCta: {
    en: "Book Appointment",
    hi: "अपॉइंटमेंट बुक करें",
  },
  secondaryCta: {
    en: "24/7 Emergency: +91 755 240 0100",
    hi: "आपातकालीन: +91 755 240 0100",
  },
  stats: [
    { value: "25+", label: { en: "Years of Trust", hi: "वर्षों का विश्वास" } },
    { value: "60+", label: { en: "Specialist Doctors", hi: "विशेषज्ञ डॉक्टर" } },
    { value: "250+", label: { en: "Inpatient Beds", hi: "बेड क्षमता" } },
    { value: "24/7", label: { en: "Trauma & ICU", hi: "ट्रॉमा और ICU" } },
  ],
};

export const SPECIALITIES: SpecialityItem[] = [
  {
    id: "cardiology",
    title: { en: "Cardiology & Heart Care", hi: "हृदय रोग विभाग" },
    description: {
      en: "Interventional cardiology, cath lab diagnostics, and preventive heart health programs.",
      hi: "इंटरवेंशनल कार्डियोलॉजी, कैथ लैब जांच और हृदय स्वास्थ्य कार्यक्रम।",
    },
    icon: "heart",
    doctorsCount: 8,
    highlight: { en: "24/7 Cath Lab", hi: "24/7 कैथ लैब" },
  },
  {
    id: "neurology",
    title: { en: "Neurology & Spine", hi: "न्यूरोलॉजी एवं स्पाइन" },
    description: {
      en: "Stroke unit, minimally invasive neurosurgery, and comprehensive epilepsy care.",
      hi: "स्ट्रोक यूनिट, न्यूनतम इनवेसिव न्यूरोसर्जरी और मिर्गी उपचार।",
    },
    icon: "brain",
    doctorsCount: 6,
    highlight: { en: "Rapid Stroke Unit", hi: "त्वरित स्ट्रोक यूनिट" },
  },
  {
    id: "orthopaedics",
    title: { en: "Orthopaedics & Joint", hi: "हड्डी एवं जोड़ रोग" },
    description: {
      en: "Robotic knee & hip replacement, sports injury rehabilitation, and trauma surgery.",
      hi: "रोबोटिक घुटना व कूल्हा प्रत्यारोपण, खेल चोट पुनर्वास।",
    },
    icon: "bone",
    doctorsCount: 7,
    highlight: { en: "Joint Replacement", hi: "जॉइंट रिप्लेसमेंट" },
  },
  {
    id: "pediatrics",
    title: { en: "Pediatrics & NICU", hi: "शिशु रोग एवं NICU" },
    description: {
      en: "Level-III neonatal intensive care, pediatric vaccinations, and child wellness.",
      hi: "लेवल-III नियोनेटल आईसीयू, टीकाकरण और बाल स्वास्थ्य।",
    },
    icon: "baby",
    doctorsCount: 9,
    highlight: { en: "Level-III NICU", hi: "लेवल-III NICU" },
  },
  {
    id: "emergency",
    title: { en: "Emergency & Trauma", hi: "आपातकालीन एवं ट्रॉमा" },
    description: {
      en: "Immediate triage, ACLS ambulances, and multidisciplinary critical care teams.",
      hi: "तत्काल ट्रायज, एसीएलएस एम्बुलेंस और क्रिटिकल केयर टीम।",
    },
    icon: "firstAid",
    doctorsCount: 12,
    highlight: { en: "< 5 Min Triage", hi: "< 5 मिनट ट्रायज" },
  },
  {
    id: "general-medicine",
    title: { en: "Internal Medicine", hi: "आंतरिक चिकित्सा" },
    description: {
      en: "Chronic disease management, diabetes care, infectious diseases, and preventive checkups.",
      hi: "मधुमेह, पुरानी बीमारियों का प्रबंधन और स्वास्थ्य जांच।",
    },
    icon: "stethoscope",
    doctorsCount: 10,
    highlight: { en: "Same-Day OPD", hi: "सेम-डे OPD" },
  },
  {
    id: "critical-care",
    title: { en: "ICU & Critical Care", hi: "आईसीयू एवं क्रिटिकल केयर" },
    description: {
      en: "Dedicated medical, surgical, and cardiac ICUs with continuous bedside monitoring.",
      hi: "निरंतर निगरानी के साथ मेडिकल, सर्जिकल और कार्डियक ICU।",
    },
    icon: "pulse",
    doctorsCount: 8,
    highlight: { en: "1:1 Nurse Ratio", hi: "1:1 नर्स अनुपात" },
  },
  {
    id: "preventive",
    title: { en: "Preventive Health", hi: "निवारक स्वास्थ्य जांच" },
    description: {
      en: "Full-body diagnostic packages, women's wellness, and senior citizen screenings.",
      hi: "पूर्ण स्वास्थ्य जांच पैकेज, महिला व वरिष्ठ नागरिक जांच।",
    },
    icon: "shield",
    doctorsCount: 5,
    highlight: { en: "Express Reports", hi: "त्वरित रिपोर्ट" },
  },
];

export const DOCTORS: DoctorItem[] = [
  {
    id: "dr-arvind-sharma",
    name: "Dr. Arvind Sharma",
    role: { en: "Senior Interventional Cardiologist", hi: "वरिष्ठ हृदय रोग विशेषज्ञ" },
    departmentId: "cardiology",
    experience: { en: "18+ Years Experience", hi: "18+ वर्षों का अनुभव" },
    qualification: "MD, DM (Cardiology)",
    status: "available",
    statusLabel: { en: "Available Today", hi: "आज उपलब्ध" },
    schedule: { en: "Mon–Sat · 10:00 AM – 2:00 PM", hi: "सोम–शनि · सुबह 10 – दोपहर 2" },
    initials: "AS",
  },
  {
    id: "dr-meera-patel",
    name: "Dr. Meera Patel",
    role: { en: "Head of Neurology & Stroke", hi: "न्यूरोलॉजी विभाग प्रमुख" },
    departmentId: "neurology",
    experience: { en: "15+ Years Experience", hi: "15+ वर्षों का अनुभव" },
    qualification: "MD, DM (Neurology)",
    status: "available",
    statusLabel: { en: "Available Today", hi: "आज उपलब्ध" },
    schedule: { en: "Mon–Fri · 11:00 AM – 4:00 PM", hi: "सोम–शुक्र · सुबह 11 – शाम 4" },
    initials: "MP",
  },
  {
    id: "dr-rajesh-verma",
    name: "Dr. Rajesh Verma",
    role: { en: "Chief Orthopaedic Surgeon", hi: "मुख्य हड्डी एवं जोड़ सर्जन" },
    departmentId: "orthopaedics",
    experience: { en: "20+ Years Experience", hi: "20+ वर्षों का अनुभव" },
    qualification: "MS (Ortho), Fellowship Joint Replacement",
    status: "consultation",
    statusLabel: { en: "In Consultation", hi: "परामर्श में" },
    schedule: { en: "Mon–Sat · 9:30 AM – 1:30 PM", hi: "सोम–शनि · सुबह 9:30 – दोपहर 1:30" },
    initials: "RV",
  },
  {
    id: "dr-ananya-deshmukh",
    name: "Dr. Ananya Deshmukh",
    role: { en: "Senior Pediatrician & Neonatologist", hi: "वरिष्ठ शिशु रोग विशेषज्ञ" },
    departmentId: "pediatrics",
    experience: { en: "14+ Years Experience", hi: "14+ वर्षों का अनुभव" },
    qualification: "MD (Pediatrics), Fellowship NICU",
    status: "available",
    statusLabel: { en: "Available Today", hi: "आज उपलब्ध" },
    schedule: { en: "Mon–Sat · 10:30 AM – 5:00 PM", hi: "सोम–शनि · सुबह 10:30 – शाम 5" },
    initials: "AD",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    quote: {
      en: "From the emergency room to post-surgery recovery, every doctor and nurse at Suyash Hospital treated our father with extraordinary care and clarity.",
      hi: "आपातकालीन कक्ष से लेकर सर्जरी के बाद की देखभाल तक, सुयश अस्पताल के हर डॉक्टर और नर्स ने हमारे पिताजी की असाधारण देखभाल की।",
    },
    patientName: "Rohan Kulkarni",
    department: { en: "Cardiology Care", hi: "हृदय रोग देखभाल" },
    location: "Indore",
  },
  {
    id: "t2",
    quote: {
      en: "Booking an appointment was effortless, waiting time was minimal, and Dr. Patel explained every step of the treatment plan patiently.",
      hi: "अपॉइंटमेंट बुक करना बेहद आसान था, प्रतीक्षा समय कम था, और डॉ. पटेल ने उपचार की हर बात धैर्यपूर्वक समझाई।",
    },
    patientName: "Priya & Vikram Joshi",
    department: { en: "Neurology & Spine", hi: "न्यूरोलॉजी एवं स्पाइन" },
    location: "Bhopal",
  },
  {
    id: "t3",
    quote: {
      en: "Our newborn spent ten days in the Level-III NICU. The transparency, hygiene, and constant updates gave our family immense confidence.",
      hi: "हमारे नवजात शिशु ने लेवल-III NICU में दस दिन बिताए। अस्पताल की स्वच्छता और निरंतर जानकारी ने हमारे परिवार को गहरा विश्वास दिया।",
    },
    patientName: "Neha Tiwari",
    department: { en: "Pediatrics & NICU", hi: "शिशु रोग एवं NICU" },
    location: "Ujjain",
  },
];
