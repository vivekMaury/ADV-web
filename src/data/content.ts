export type Language = "en" | "hi";

export interface AdvocateProfile {
  id: string;
  image: string;
  name: { en: string; hi: string };
  designation: { en: string; hi: string };
  barCouncil: { en: string; hi: string };
  enrolmentNote: { en: string; hi: string };
  degrees: string;
  languages: { en: string; hi: string };
  focus: { en: string; hi: string };
}

export interface PracticeArea {
  id: string;
  title: { en: string; hi: string };
  summary: { en: string; hi: string };
  scope: { en: string[]; hi: string[] };
}

export interface CourtUtilityLink {
  id: string;
  title: { en: string; hi: string };
  description: { en: string; hi: string };
  url: string;
  portalName: string;
}

export const CHAMBER_INFO = {
  name: {
    en: "Sewa Legal Solutions",
    hi: "सेवा लीगल सॉल्यूशंस",
  },
  tagline: {
    en: "Serving you with excellence",
    hi: "उत्कृष्टता के साथ आपकी सेवा में",
  },
  court: {
    en: "High Court of Judicature at Allahabad",
    hi: "उच्च न्यायालय, इलाहाबाद",
  },
  shortCourt: {
    en: "High Court, Allahabad",
    hi: "उच्च न्यायालय, इलाहाबाद",
  },
  address: {
    en: "Chamber No. 15, Old Building, High Court, Allahabad (Prayagraj), Uttar Pradesh",
    hi: "चैंबर संख्या 15, पुराना भवन, उच्च न्यायालय, इलाहाबाद (प्रयागराज), उत्तर प्रदेश",
  },
  shortAddress: {
    en: "Ch. No. 15, Old Building, High Court, Allahabad",
    hi: "चैंबर सं. 15, पुराना भवन, उच्च न्यायालय, इलाहाबाद",
  },
  secondaryAddress: {
    en: "HIG 13, Devprayag Colony, Jhakawa, Prayagraj – 211012",
    hi: "एच.आई.जी. 13, देवप्रयाग कॉलोनी, झकवा, प्रयागराज – 211012",
  },
  phones: ["7355167548", "9794898705"],
  email: "ashutoshshuklabhu2017@gmail.com",
  hours: {
    en: "Monday to Saturday (High Court Working Days) · 9:30 AM – 5:00 PM IST",
    hi: "सोमवार से शनिवार (उच्च न्यायालय कार्य दिवस) · प्रातः 9:30 – सायं 5:00 बजे",
  },
};

export const NAV_LINKS = [
  { href: "/", label: { en: "Home", hi: "मुख्य पृष्ठ" } },
  { href: "/advocates", label: { en: "Advocates", hi: "अधिवक्ता" } },
  { href: "/practice", label: { en: "Practice", hi: "कार्य क्षेत्र" } },
  { href: "/court-links", label: { en: "Court Links", hi: "न्यायालय लिंक" } },
  { href: "/contact", label: { en: "Contact", hi: "संपर्क" } },
];

export const ADVOCATES: AdvocateProfile[] = [
  {
    id: "ashutosh-kumar-shukla",
    image: "/advocates/ashutosh-kumar-shukla.jpg",
    name: {
      en: "Ashutosh Kumar Shukla",
      hi: "आशुतोष कुमार शुक्ला",
    },
    designation: {
      en: "Advocate, High Court of Judicature at Allahabad",
      hi: "अधिवक्ता, उच्च न्यायालय, इलाहाबाद",
    },
    barCouncil: {
      en: "Bar Council of Uttar Pradesh",
      hi: "बार काउंसिल ऑफ उत्तर प्रदेश",
    },
    enrolmentNote: {
      en: "Enrolment No. & Roll No. to be confirmed prior to public launch",
      hi: "नामांकन संख्या एवं रोल नंबर प्रकाशन से पूर्व सत्यापित किया जाएगा",
    },
    degrees: "B.Sc., LL.B. (Deen Dayal Upadhyaya Gorakhpur University)",
    languages: {
      en: "English, Hindi",
      hi: "अंग्रेजी, हिंदी",
    },
    focus: {
      en: "Constitutional Writs, Civil, Service, and Criminal Practice before the High Court of Judicature at Allahabad.",
      hi: "उच्च न्यायालय, इलाहाबाद के समक्ष संवैधानिक रिट, दीवानी, सेवा एवं आपराधिक मामलों का संचालन।",
    },
  },
  {
    id: "kshama-tripathi",
    image: "/advocates/kshama-tripathi.svg",
    name: {
      en: "Kshama Tripathi",
      hi: "क्षमा त्रिपाठी",
    },
    designation: {
      en: "Advocate, High Court of Judicature at Allahabad",
      hi: "अधिवक्ता, उच्च न्यायालय, इलाहाबाद",
    },
    barCouncil: {
      en: "Bar Council of Uttar Pradesh",
      hi: "बार काउंसिल ऑफ उत्तर प्रदेश",
    },
    enrolmentNote: {
      en: "Enrolment No. & Roll No. to be confirmed prior to public launch",
      hi: "नामांकन संख्या एवं रोल नंबर प्रकाशन से पूर्व सत्यापित किया जाएगा",
    },
    degrees: "LL.B.",
    languages: {
      en: "English, Hindi",
      hi: "अंग्रेजी, हिंदी",
    },
    focus: {
      en: "Writ Petitions, Family & Matrimonial Jurisdiction, and Administrative Law.",
      hi: "रिट याचिकाएं, पारिवारिक एवं वैवाहिक क्षेत्राधिकार तथा प्रशासनिक विधि।",
    },
  },
  {
    id: "vicky-yadav",
    image: "/advocates/vicky-yadav.svg",
    name: {
      en: "Vicky Yadav",
      hi: "विक्की यादव",
    },
    designation: {
      en: "Advocate, High Court of Judicature at Allahabad",
      hi: "अधिवक्ता, उच्च न्यायालय, इलाहाबाद",
    },
    barCouncil: {
      en: "Bar Council of Uttar Pradesh",
      hi: "बार काउंसिल ऑफ उत्तर प्रदेश",
    },
    enrolmentNote: {
      en: "Enrolment No. & Roll No. to be confirmed prior to public launch",
      hi: "नामांकन संख्या एवं रोल नंबर प्रकाशन से पूर्व सत्यापित किया जाएगा",
    },
    degrees: "B.A., LL.B.",
    languages: {
      en: "English, Hindi",
      hi: "अंग्रेजी, हिंदी",
    },
    focus: {
      en: "High Court Litigation, Civil, Criminal, and Statutory Proceedings.",
      hi: "उच्च न्यायालय वाद, दीवानी, आपराधिक एवं सांविधिक कार्यवाहियां।",
    },
  },
  {
    id: "kritika-sinha",
    image: "/advocates/kritika-sinha.svg",
    name: {
      en: "Kritika Sinha",
      hi: "कृतिका सिन्हा",
    },
    designation: {
      en: "Advocate, High Court of Judicature at Allahabad",
      hi: "अधिवक्ता, उच्च न्यायालय, इलाहाबाद",
    },
    barCouncil: {
      en: "Bar Council of Uttar Pradesh",
      hi: "बार काउंसिल ऑफ उत्तर प्रदेश",
    },
    enrolmentNote: {
      en: "Enrolment No. & Roll No. to be confirmed prior to public launch",
      hi: "नामांकन संख्या एवं रोल नंबर प्रकाशन से पूर्व सत्यापित किया जाएगा",
    },
    degrees: "B.Com., LL.B.",
    languages: {
      en: "English, Hindi",
      hi: "अंग्रेजी, हिंदी",
    },
    focus: {
      en: "Civil, Commercial, Service, and Writ Matters before the High Court.",
      hi: "उच्च न्यायालय के समक्ष दीवानी, वाणिज्यिक, सेवा एवं रिट मामले।",
    },
  },
];

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: "constitutional-writs",
    title: {
      en: "Constitutional & Writ Jurisdiction",
      hi: "संवैधानिक एवं रिट क्षेत्राधिकार",
    },
    summary: {
      en: "Representation in Writ Petitions under Articles 226 and 227 of the Constitution of India before the High Court.",
      hi: "भारत के संविधान के अनुच्छेद 226 एवं 227 के अंतर्गत उच्च न्यायालय के समक्ष रिट याचिकाओं में पैरवी।",
    },
    scope: {
      en: [
        "Civil and Miscellaneous Writ Petitions (Art. 226)",
        "Supervisory Jurisdiction Petitions (Art. 227)",
        "Challenges to administrative orders and statutory actions",
      ],
      hi: [
        "सिविल एवं विविध रिट याचिकाएं (अनुच्छेद 226)",
        "अधीक्षण क्षेत्राधिकार याचिकाएं (अनुच्छेद 227)",
        "प्रशासनिक आदेशों एवं सांविधिक कार्यवाहियों से संबंधित मामले",
      ],
    },
  },
  {
    id: "criminal-matters",
    title: {
      en: "Criminal Law & Bail Applications",
      hi: "आपराधिक विधि एवं जमानत आवेदन",
    },
    summary: {
      en: "Factual representation in criminal appeals, revisions, quashing petitions, and bail matters.",
      hi: "आपराधिक अपील, पुनरीक्षण, निरस्तीकरण याचिकाओं एवं जमानत आवेदनों में विधिक प्रतिनिधित्व।",
    },
    scope: {
      en: [
        "Regular and Anticipatory Bail Applications",
        "Applications under BNSS / Cr.P.C. inherent powers",
        "Criminal Appeals and Criminal Revisions",
      ],
      hi: [
        "नियमित एवं अग्रिम जमानत आवेदन",
        "बी.एन.एस.एस. / दंड प्रक्रिया संहिता के अंतर्गत आवेदन",
        "आपराधिक अपील एवं आपराधिक पुनरीक्षण",
      ],
    },
  },
  {
    id: "civil-appellate",
    title: {
      en: "Civil & Appellate Practice",
      hi: "दीवानी एवं अपीलीय अभ्यास",
    },
    summary: {
      en: "First appeals, second appeals, civil revisions, and property or contractual disputes before the High Court.",
      hi: "उच्च न्यायालय के समक्ष प्रथम अपील, द्वितीय अपील, सिविल पुनरीक्षण तथा संपत्ति व संविदा विवाद।",
    },
    scope: {
      en: [
        "First Appeals and Second Appeals (CPC)",
        "Civil Revisions and Transfer Applications",
        "Specific performance, injunction, and title proceedings",
      ],
      hi: [
        "प्रथम अपील एवं द्वितीय अपील (सिविल प्रक्रिया संहिता)",
        "सिविल पुनरीक्षण एवं स्थानांतरण आवेदन",
        "संपत्ति, व्यादेश एवं स्वत्व संबंधी कार्यवाहियां",
      ],
    },
  },
  {
    id: "service-labour",
    title: {
      en: "Service & Administrative Matters",
      hi: "सेवा एवं प्रशासनिक मामले",
    },
    summary: {
      en: "Matters concerning public employment, departmental proceedings, seniority, and pensionary entitlements.",
      hi: "लोक सेवा नियोजन, विभागीय कार्यवाहियों, वरिष्ठता एवं पेंशन संबंधी मामलों का संचालन।",
    },
    scope: {
      en: [
        "Departmental inquiry and disciplinary proceedings",
        "Appointment, promotion, transfer, and seniority disputes",
        "Retirement and pensionary benefit petitions",
      ],
      hi: [
        "विभागीय जांच एवं अनुशासनात्मक कार्यवाहियां",
        "नियुक्ति, पदोन्नति, स्थानांतरण एवं वरिष्ठता विवाद",
        "सेवानिवृत्ति एवं पेंशन लाभ से संबंधित याचिकाएं",
      ],
    },
  },
  {
    id: "revenue-property",
    title: {
      en: "Revenue & Land Proceedings",
      hi: "राजस्व एवं भूमि संबंधी कार्यवाहियां",
    },
    summary: {
      en: "High Court petitions arising from Uttar Pradesh Revenue Code proceedings and consolidation matters.",
      hi: "उत्तर प्रदेश राजस्व संहिता एवं चकबंदी कार्यवाहियों से उत्पन्न उच्च न्यायालय याचिकाएं।",
    },
    scope: {
      en: [
        "UP Revenue Code writ petitions",
        "Consolidation of Holdings Act matters",
        "Land acquisition and compensation proceedings",
      ],
      hi: [
        "उत्तर प्रदेश राजस्व संहिता के अंतर्गत रिट याचिकाएं",
        "चकबंदी अधिनियम से संबंधित मामले",
        "भूमि अधिग्रहण एवं प्रतिकर संबंधी कार्यवाहियां",
      ],
    },
  },
];

export const COURT_UTILITIES: CourtUtilityLink[] = [
  {
    id: "cause-list",
    title: {
      en: "Allahabad HC Cause List",
      hi: "इलाहाबाद उच्च न्यायालय वाद सूची (Cause List)",
    },
    description: {
      en: "Official daily, supplementary, and fresh cause list portal of the High Court of Judicature at Allahabad.",
      hi: "उच्च न्यायालय इलाहाबाद का आधिकारिक दैनिक, पूरक एवं नवीन वाद सूची पोर्टल।",
    },
    url: "https://www.allahabadhighcourt.in/causelist/indexA.html",
    portalName: "allahabadhighcourt.in",
  },
  {
    id: "case-status",
    title: {
      en: "Case Status (CCMS)",
      hi: "वाद स्थिति (Case Status - CCMS)",
    },
    description: {
      en: "Check current listing, order dates, and case progress via the official Case Management System.",
      hi: "आधिकारिक केस मैनेजमेंट सिस्टम के माध्यम से वर्तमान सूचीकरण एवं आदेश की स्थिति देखें।",
    },
    url: "https://www.allahabadhighcourt.in/apps/status_ccms/",
    portalName: "allahabadhighcourt.in",
  },
  {
    id: "display-board",
    title: {
      en: "Court View Display Board",
      hi: "कोर्ट व्यू डिजिटल डिस्प्ले बोर्ड",
    },
    description: {
      en: "Live courtroom serial number tracking across benches at the Allahabad High Court.",
      hi: "इलाहाबाद उच्च न्यायालय की विभिन्न पीठों में चल रहे वादों की लाइव क्रम संख्या।",
    },
    url: "https://courtview2.allahabadhighcourt.in/courtview/CourtViewAllahabad.do",
    portalName: "courtview2.allahabadhighcourt.in",
  },
  {
    id: "efiling",
    title: {
      en: "Official e-Filing Portal",
      hi: "आधिकारिक ई-फाइलिंग पोर्टल",
    },
    description: {
      en: "Electronic filing portal for advocates and litigants at the High Court of Judicature at Allahabad.",
      hi: "उच्च न्यायालय इलाहाबाद में अधिवक्ताओं एवं वादकारियों हेतु आधिकारिक ई-फाइलिंग पोर्टल।",
    },
    url: "https://allahabadhighcourt.in/efiling_21042021_landing.html",
    portalName: "allahabadhighcourt.in",
  },
];

export const DISCLAIMER_TEXT = {
  title: {
    en: "Bar Council of India — Rule 36 Disclaimer",
    hi: "भारतीय विधिज्ञ परिषद — नियम 36 अस्वीकरण",
  },
  intro: {
    en: "Under the rules of the Bar Council of India, advocates are prohibited from soliciting work or advertising. By proceeding to access this website of Sewa Legal Solutions, you acknowledge and confirm that:",
    hi: "भारतीय विधिज्ञ परिषद (BCI) के नियमों के अंतर्गत अधिवक्ताओं द्वारा कार्य की याचना या विज्ञापन निषिद्ध है। सेवा लीगल सॉल्यूशंस की इस वेबसाइट पर आगे बढ़कर आप यह स्वीकार एवं पुष्टि करते हैं कि:",
  },
  points: {
    en: [
      "You are seeking information about Sewa Legal Solutions and its advocates of your own accord and for your personal informational use.",
      "There has been no form of solicitation, advertisement, invitation, or inducement of any sort whatsoever from the chambers or any of its advocates.",
      "The content provided on this website is strictly factual and informational and does not constitute legal advice or create an advocate-client relationship.",
      "The chambers are not liable for any consequence of any action taken by the user relying on material or information provided on this website.",
    ],
    hi: [
      "आप सेवा लीगल सॉल्यूशंस एवं इसके अधिवक्ताओं के बारे में अपनी स्वेच्छा से और केवल व्यक्तिगत जानकारी के उद्देश्य से विवरण प्राप्त कर रहे हैं।",
      "चैंबर या इसके किसी भी अधिवक्ता की ओर से किसी भी प्रकार की याचना, विज्ञापन, आमंत्रण या प्रलोभन नहीं दिया गया है।",
      "इस वेबसाइट पर दी गई सामग्री पूर्णतः तथ्यात्मक एवं सूचनात्मक है और यह विधिक सलाह नहीं है तथा इससे कोई अधिवक्ता-मुवक्किल संबंध स्थापित नहीं होता।",
      "इस वेबसाइट पर उपलब्ध किसी भी जानकारी के आधार पर उपयोगकर्ता द्वारा किए गए किसी भी कार्य के परिणामों के लिए चैंबर उत्तरदायी नहीं होगा।",
    ],
  },
  agree: { en: "I Agree", hi: "मैं सहमत हूँ" },
  disagree: { en: "I Disagree", hi: "मैं असहमत हूँ" },
};
