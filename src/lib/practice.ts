// Every fact and phrase here comes from the practice. Do not add wording of our own.
export const practice = {
  name: "Westlund Wellness & Care",
  town: "Kailua-Kona",
  street: "77-6399 Nalani Street Ste 105",
  cityLine: "Kailua-Kona, HI 96740",
  phone: "808-895-8334",
  phoneHref: "tel:+18088958334",
  fax: "808-751-3260",
  email: "frontoffice@westlundwellness.com",
  emailHref: "mailto:frontoffice@westlundwellness.com",
  status: "Currently only accepting Cardiology Patients",
  hoursOpen: { days: "Monday through Thursday", time: "7:30 am to 4:30 pm" },
  hoursClosed: { days: "Friday through Sunday", time: "Closed" },
  holidays2026: ["New Year's Day", "Memorial Day", "Thanksgiving", "December 24 to 31"],
  insurance:
    "We proudly accept all major medical insurance plans in Hawaii, including HMSA, HMAA, Medicare, Medicaid/Quest, UHC, UHA, TRICARE/VA and all other leading providers.",
  insuranceNote: "Our team will work with you to verify coverage.",
  instagram: "https://www.instagram.com/westlundwellness",
  facebook: "https://www.facebook.com/profile.php?id=61581277270979",
  article:
    "https://frontier.edu/news/graduate-spotlight-jaime-westlund-turns-a-dream-into-care-for-the-kona-community-in-hawaii/",
  directions:
    "https://www.google.com/maps/search/?api=1&query=77-6399+Nalani+Street+Ste+105%2C+Kailua-Kona%2C+HI+96740",
} as const;

export const primaryCareServices = [
  "Preventive & Wellness Care",
  "Annual physical exams",
  "Well-woman, well-child, well-man checks",
  "Sports, school, and employment physicals",
  "Routine lab testing and health screenings",
  "Cancer screenings",
  "Lifestyle and nutrition counseling",
  "Weight management and metabolic health support",
  "Cardiovascular risk assessment",
  "Chronic Disease Management",
  "Acute & Same-Week Care",
  "Hormone evaluation",
  "Medication management",
  "Preoperative clearance exams",
  "Shared decision making",
  "Home visits for homebound patients in Kona",
] as const;

export const cardiologyServices = [
  "Heart Health Evaluation & Prevention",
  "Comprehensive cardiovascular risk assessment",
  "Blood pressure and cholesterol optimization",
  "Screening for heart disease and arrhythmias",
  "Family history and genetic risk evaluation",
  "Lifestyle and nutrition counseling for heart health",
  "Electrocardiogram (EKG)",
  "Holter and event monitoring",
  "Stress Treadmill",
  "Laboratory cardiac risk panels",
  "Management of cardiac conditions",
  "Cardiac device monitoring and management",
  "Medication management",
  "Preoperative clearance exams",
  "Shared decision making",
  "Home visits for homebound patients in Kona",
] as const;

export const team = [
  {
    name: "Dr. Jaime A. Westlund, DNP, APRN, FNP-C, CCK, AACC",
    role: "Family & Cardiac Nurse Practitioner",
    about: [
      "Dr. Westlund is a Doctor of Nursing Practice and Family Nurse Practitioner.",
      "She has served the Kona community since 2019 and has worked in healthcare since 2005.",
      "Her past roles include Medical Assistant, DEXA Technician, X-Ray Technician, Phlebotomist, office manager and Registered Nurse.",
      "She has worked across orthopedics, urology, ENT, geriatrics, general surgery and cardiology.",
    ],
  },
  {
    name: "Jessica Ignacio",
    role: "Billing & Front Office Operations",
    about: [
      "Jessica looks after scheduling, check-in and check-out, phones, insurance claims and collections.",
      "She has more than 15 years in healthcare administration and 5 years in medical billing.",
    ],
  },
  {
    name: "Miwa Damas",
    role: "Medical Assistant & Back Office Operations",
    about: [
      "Miwa looks after vitals, EKGs, Holter monitors, scheduling, referrals and medical records.",
      "She has 2 years of healthcare experience and is bilingual in English and Japanese.",
    ],
  },
] as const;

// The visible FAQ and its structured data both read from this list, so they always match.
export const faqs = [
  {
    question: "Are you taking new patients?",
    answer: "We are currently only accepting cardiology patients.",
  },
  {
    question: "How do I request an appointment?",
    answer: `Call the office at ${practice.phone} during office hours, or email ${practice.email}.`,
  },
  {
    question: "When is the office open?",
    answer:
      "The office is open Monday through Thursday, 7:30 am to 4:30 pm. It is closed Friday through Sunday.",
  },
  {
    question: "Where is the office?",
    answer: `The office is at ${practice.street}, ${practice.cityLine}.`,
  },
  {
    question: "Which insurance plans do you accept?",
    answer: `${practice.insurance} ${practice.insuranceNote}`,
  },
  {
    question: "Do you offer home visits?",
    answer: "Yes. We offer home visits for homebound patients in Kona.",
  },
] as const;

export const clinicJsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  name: practice.name,
  url: "https://westlundwellness.com",
  description: "Primary care and cardiology practice in Kailua-Kona, Hawaii.",
  telephone: "+1-808-895-8334",
  faxNumber: "+1-808-751-3260",
  email: practice.email,
  medicalSpecialty: ["PrimaryCare", "Cardiovascular"],
  address: {
    "@type": "PostalAddress",
    streetAddress: practice.street,
    addressLocality: "Kailua-Kona",
    addressRegion: "HI",
    postalCode: "96740",
    addressCountry: "US",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
      opens: "07:30",
      closes: "16:30",
    },
  ],
  sameAs: [practice.instagram, practice.facebook],
};

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};
