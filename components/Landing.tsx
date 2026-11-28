"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

type Language = "ne" | "en";
type FieldKey = "writerName" | "topic" | "memory";
type DraftStatus = "empty" | "loading" | "result";

type Copy = {
  htmlLang: string;
  title: string;
  description: string;
  skip: string;
  brandMark: string;
  brandName: string;
  brandSub: string;
  brandAria: string;
  menuLabel: string;
  nav: { label: string; href: string }[];
  languageLabel: string;
  navLabel: string;
  heroMeta: string;
  heroTitleTop: string;
  heroTitleBottom: string;
  heroLede: string;
  heroPrimary: string;
  heroSecondary: string;
  heroFacts: { label: string; value: string }[];
  letterLine1: string;
  letterLine2: string;
  letterDate: string;
  letterStatus: string;
  letterTitle: string;
  letterBody: string;
  secretary: string;
  chairperson: string;
  secretaryRole: string;
  chairpersonRole: string;
  aboutIndex: string;
  aboutTitle: string;
  aboutBody: string;
  foundingYear: string;
  foundingCaption: string;
  foundingPlace: string;
  aboutListTitle: string;
  aboutList: string[];
  darpanIndex: string;
  darpanTitle: string;
  darpanBody: string;
  bookKicker: string;
  bookSchool: string;
  bookFooter: string;
  pageCount: string;
  pageUnit: string;
  topicsTitle: string;
  topicsHint: string;
  topics: string[];
  topicSelectedLabel: string;
  topicPromptAction: string;
  committeeIndex: string;
  committeeTitle: string;
  committeeBody: string;
  committeeProvenance: string;
  chairMonogram: string;
  secretaryMonogram: string;
  chairMeta: string;
  secretaryMeta: string;
  contributeIndex: string;
  contributeTitle: string;
  contributeBody: string;
  fineprint: string;
  nameLabel: string;
  namePlaceholder: string;
  topicLabel: string;
  topicPlaceholder: string;
  memoryLabel: string;
  memoryPlaceholder: string;
  wordCountLabel: string;
  charCountLabel: string;
  submit: string;
  resetButton: string;
  manuscriptTitle: string;
  manuscriptTag: string;
  empty: string;
  loading: string;
  resultTitle: string;
  copyButton: string;
  downloadButton: string;
  printButton: string;
  copySuccess: string;
  copyError: string;
  downloadSuccess: string;
  errors: Record<FieldKey, string>;
  draftTopicLabel: string;
  draftAuthorLabel: string;
  draftSignature: string;
  draftSubject: string;
  footerBrand: string;
  addressLine1: string;
  addressLine2: string;
  contactTitle: string;
  contactBody: string;
  contactPlaceholder: string;
  footerLinksTitle: string;
  footerRight: string;
  backToTop: string;
};

const copy: Record<Language, Copy> = {
  ne: {
    htmlLang: "ne",
    title: "श्री पञ्चकन्या माध्यमिक विद्यालय पूर्व विद्यार्थी मञ्च",
    description:
      "श्री पञ्चकन्या माध्यमिक विद्यालय, भोजपुरका पूर्व विद्यार्थीहरूको मञ्च। विद्यालय दर्पण प्रकाशन र सहभागिताका लागि।",
    skip: "मुख्य सामग्रीमा जानुहोस्",
    brandMark: "पू",
    brandName: "पूर्व विद्यार्थी मञ्च",
    brandSub: "श्री पञ्चकन्या माध्यमिक विद्यालय · PKMBAA",
    brandAria: "पूर्व विद्यार्थी मञ्च, पृष्ठको माथिल्लो भागमा जानुहोस्",
    menuLabel: "मेनु",
    nav: [
      { label: "मञ्च", href: "#about" },
      { label: "विद्यालय दर्पण", href: "#darpan" },
      { label: "समिति", href: "#committee" },
      { label: "सहभागिता", href: "#contribute" },
      { label: "सम्पर्क", href: "#contact" },
    ],
    languageLabel: "भाषा",
    navLabel: "मुख्य नेभिगेसन",
    heroMeta: "गठन २०८० · पौवादुङमा ३, च्याङ्ग्रे, भोजपुर",
    heroTitleTop: "हाम्रो विद्यालयका कथा,",
    heroTitleBottom: "हाम्रै शब्दमा।",
    heroLede:
      "श्री पञ्चकन्या माध्यमिक विद्यालयका पूर्व विद्यार्थी, शिक्षक, अभिभावक र हितैषी एउटै मञ्चमा छन्। हामी विद्यालयको स्मरण र अहिलेको कामलाई विद्यालय दर्पणमा समेट्दै छौं।",
    heroPrimary: "दर्पणका लागि लेख्नुहोस्",
    heroSecondary: "मञ्चबारे जानकारी",
    heroFacts: [
      { label: "प्रकाशन", value: "विद्यालय दर्पण" },
      { label: "अनुमानित आकार", value: "करिब ३५० पृष्ठ" },
      { label: "विषय क्षेत्र", value: "८ विधा" },
    ],
    letterLine1: "श्री पञ्चकन्या माध्यमिक विद्यालय",
    letterLine2: "पूर्व विद्यार्थी मञ्च",
    letterDate: "मिति: २०८३/०८/०३",
    letterStatus: "प्रकाशन तयारी",
    letterTitle: "विषय: विद्यालय दर्पण प्रकाशनका लागि शुभकामना सन्देश",
    letterBody:
      "विद्यालयको ऐतिहासिक, भौतिक, शैक्षिक, आर्थिक, सांस्कृतिक, साहित्यिक, लोकसंस्कृति र पर्यटन सम्बन्धी विषयवस्तु समेट्दै करिब ३५० पृष्ठको दर्पण प्रकाशन गर्ने कार्यको तयारी अन्तिम चरणमा पुगेको छ।",
    secretary: "काजीमान थापा",
    chairperson: "लक्ष्मण कार्की",
    secretaryRole: "सचिव",
    chairpersonRole: "अध्यक्ष",
    aboutIndex: "०१ / मञ्च",
    aboutTitle: "विद्यालयसँगको सम्बन्ध यहाँ जारी छ।",
    aboutBody:
      "श्री पञ्चकन्या माध्यमिक विद्यालयद्वारा गठित पूर्व विद्यार्थी मञ्चले विद्यालयसँग प्रत्यक्ष वा अप्रत्यक्ष सरोकार राख्ने सबैलाई सामिल गर्दछ। लेखन समितिको बैठकको निर्णयअनुसार मञ्चले विद्यालय दर्पण प्रकाशनको काम अघि बढाइरहेको छ।",
    foundingYear: "२०८०",
    foundingCaption: "स्थापना वर्ष",
    foundingPlace: "पौवादुङमा ३, च्याङ्ग्रे, भोजपुर",
    aboutListTitle: "मञ्चमा सामिल हुनेहरू",
    aboutList: [
      "पूर्व विद्यार्थीहरू",
      "पूर्व तथा वर्तमान शिक्षक र कर्मचारीहरू",
      "वर्तमान विद्यार्थी र अभिभावकहरू",
      "शिक्षाप्रेमी, साहित्य अनुरागी र विद्यालयका हितैषीहरू",
    ],
    darpanIndex: "०२ / प्रकाशन",
    darpanTitle: "विद्यालय दर्पण",
    darpanBody:
      "विद्यालयबाट आह्वान भएबमोजिम मौलिक लेख-रचनाहरू प्राप्त भइ रहेका छन्। दर्पणले विद्यालयको इतिहास, दैनिकी र वरपरको समुदायलाई एउटै किताबमा राख्नेछ।",
    bookKicker: "पूर्व विद्यार्थी मञ्च · PKMBAA",
    bookSchool: "श्री पञ्चकन्या माध्यमिक विद्यालय",
    bookFooter: "पौवादुङमा ३, च्याङ्ग्रे, भोजपुर",
    pageCount: "करिब ३५०",
    pageUnit: "पृष्ठ",
    topicsTitle: "दर्पणले समेट्ने विषयहरू",
    topicsHint: "कुनै विषय छानेर सिधै लेख्न थाल्नुहोस्",
    topics: [
      "ऐतिहासिक",
      "भौतिक",
      "शैक्षिक",
      "आर्थिक",
      "सांस्कृतिक",
      "साहित्यिक",
      "लोकसंस्कृति",
      "पर्यटन",
    ],
    topicSelectedLabel: "छानिएको विषय:",
    topicPromptAction: "यो विषयमा लेख तयार गर्नुहोस्",
    committeeIndex: "०३ / समिति",
    committeeTitle: "लेखन समितिको नेतृत्व",
    committeeBody:
      "विद्यालय दर्पण र पूर्व विद्यार्थी मञ्चको काम लेखन समितिको बैठकबाट निर्धारण हुन्छ। पत्रमा हस्ताक्षर गर्ने दुई सदस्य यस प्रकार छन्।",
    committeeProvenance: "स्रोत पत्र मिति: २०८३/०८/०३",
    chairMonogram: "लक",
    secretaryMonogram: "कथ",
    chairMeta: "अध्यक्ष · लेखन समिति पत्र हस्ताक्षरकर्ता",
    secretaryMeta: "सचिव · लेखन समिति पत्र हस्ताक्षरकर्ता",
    contributeIndex: "०४ / सहभागिता",
    contributeTitle: "आफ्नो सम्झना दर्पणका लागि लेख्नुहोस्",
    contributeBody:
      "मञ्चले मौलिक लेख-रचनाहरूका लागि आह्वान गरेको छ। तल विवरण भरेर पठाउन तयार लेख आफ्नो उपकरणमा तयार गर्न सक्नुहुन्छ।",
    fineprint:
      "यो उपकरणले केही पनि स्वतः पठाउँदैन। तयार भएको पाठ कपी वा डाउनलोड गरेर विद्यालय मार्फत समितिलाई पुर्‍याउनुहोस्।",
    nameLabel: "तपाईंको नाम",
    namePlaceholder: "तपाईंको पूरा नाम",
    topicLabel: "विषय",
    topicPlaceholder: "विषय छान्नुहोस्",
    memoryLabel: "लेख वा सम्झना",
    memoryPlaceholder: "विद्यालयसँग जोडिएको आफ्नो कुरा यहाँ लेख्नुहोस्",
    wordCountLabel: "शब्द",
    charCountLabel: "अक्षर",
    submit: "लेख तयार गर्नुहोस्",
    resetButton: "खाली गर्नुहोस्",
    manuscriptTitle: "विद्यालय दर्पण पाण्डुलिपि",
    manuscriptTag: "प्रारूप दृश्य",
    empty: "अहिले केही लेखिएको छैन। देब्रेपट्टि विवरण भरेर लेख तयार गर्नुहोस्।",
    loading: "लेख तयार गर्दै...",
    resultTitle: "तयार भएको लेख",
    copyButton: "कपी गर्नुहोस्",
    downloadButton: "डाउनलोड (.txt)",
    printButton: "प्रिन्ट गर्नुहोस्",
    copySuccess: "कपी भयो। अब यसलाई विद्यालय मार्फत समितिलाई पुर्‍याउनुहोस्।",
    copyError: "कपी गर्न सकिएन। माथिको पाठ चयन गरेर कपी गर्नुहोस्।",
    downloadSuccess: "फाइल डाउनलोड भयो। अब यसलाई विद्यालय मार्फत समितिलाई पुर्‍याउनुहोस्।",
    errors: {
      writerName: "कृपया आफ्नो नाम लेख्नुहोस्।",
      topic: "कृपया विषय छान्नुहोस्।",
      memory: "कृपया केही लेख्नुहोस्।",
    },
    draftTopicLabel: "विषय:",
    draftAuthorLabel: "लेखक:",
    draftSignature: "श्री पञ्चकन्या माध्यमिक विद्यालय पूर्व विद्यार्थी मञ्च",
    draftSubject: "विद्यालय दर्पणका लागि",
    footerBrand: "श्री पञ्चकन्या माध्यमिक विद्यालय पूर्व विद्यार्थी मञ्च",
    addressLine1: "पौवादुङमा ३, च्याङ्ग्रे, भोजपुर",
    addressLine2: "कोशी प्रदेश",
    contactTitle: "मञ्चसँग सम्पर्क",
    contactBody:
      "विद्यालय दर्पणका लागि लेख, फोटो वा सुझाव विद्यालयको कार्यालय मार्फत समितिलाई पुर्‍याउनुहोस्।",
    contactPlaceholder: "सम्पर्क विवरण: [थप्नुहोस्]",
    footerLinksTitle: "पृष्ठ खण्डहरू",
    footerRight: "गठन २०८० · PKMBAA",
    backToTop: "माथि जानुहोस्",
  },
  en: {
    htmlLang: "en",
    title: "Shree Panchakanya Madhyamik Bidhyalaya Alumni Association",
    description:
      "Alumni of Shree Panchakanya Madhyamik Bidhyalaya in Bhojpur. The forum and its Vidhyalaya Darpan publication.",
    skip: "Skip to main content",
    brandMark: "PK",
    brandName: "Alumni Association",
    brandSub: "Shree Panchakanya Madhyamik Bidhyalaya · PKMBAA",
    brandAria: "Alumni Association, go to top of page",
    menuLabel: "Menu",
    nav: [
      { label: "Forum", href: "#about" },
      { label: "Vidhyalaya Darpan", href: "#darpan" },
      { label: "Committee", href: "#committee" },
      { label: "Participation", href: "#contribute" },
      { label: "Contact", href: "#contact" },
    ],
    languageLabel: "Language",
    navLabel: "Main navigation",
    heroMeta: "Established 2080 · Pauvadungma 3, Changre, Bhojpur",
    heroTitleTop: "Our school's stories,",
    heroTitleBottom: "in our own words.",
    heroLede:
      "Former students, teachers, parents and well-wishers of Shree Panchakanya Madhyamik Bidhyalaya are part of one forum. We are bringing memories and current work together in Vidhyalaya Darpan.",
    heroPrimary: "Write for Darpan",
    heroSecondary: "About the forum",
    heroFacts: [
      { label: "Publication", value: "Vidhyalaya Darpan" },
      { label: "Planned volume", value: "About 350 pages" },
      { label: "Subject areas", value: "8 topics" },
    ],
    letterLine1: "Shree Panchakanya Madhyamik Bidhyalaya",
    letterLine2: "Alumni Association",
    letterDate: "Date: 2083/08/03",
    letterStatus: "In preparation",
    letterTitle: "Subject: Greeting message for the publication of Vidhyalaya Darpan",
    letterBody:
      "The school is preparing to publish about 350 pages covering its history, buildings, education, economy, culture, literature, folk culture and tourism. Preparation has reached its final stage.",
    secretary: "Kajiman Thapa",
    chairperson: "Lakshman Karki",
    secretaryRole: "Secretary",
    chairpersonRole: "Chairperson",
    aboutIndex: "01 / Forum",
    aboutTitle: "The connection with the school continues here.",
    aboutBody:
      "The alumni forum was formed by Shree Panchakanya Madhyamik Bidhyalaya. It includes everyone directly or indirectly connected with the school. Following the decision of the writing committee meeting, the forum is taking the publication of Vidhyalaya Darpan forward.",
    foundingYear: "2080",
    foundingCaption: "Year established",
    foundingPlace: "Pauvadungma 3, Changre, Bhojpur",
    aboutListTitle: "Who joins the forum",
    aboutList: [
      "Former students",
      "Former and current teachers and staff",
      "Current students and parents",
      "Education lovers, literature enthusiasts and school well-wishers",
    ],
    darpanIndex: "02 / Publication",
    darpanTitle: "Vidhyalaya Darpan",
    darpanBody:
      "At the school's call, original writing is being received. Darpan will bring the school's history, daily life and surrounding community into one book.",
    bookKicker: "Alumni Association · PKMBAA",
    bookSchool: "Shree Panchakanya Madhyamik Bidhyalaya",
    bookFooter: "Pauvadungma 3, Changre, Bhojpur",
    pageCount: "About 350",
    pageUnit: "pages",
    topicsTitle: "Topics covered in Darpan",
    topicsHint: "Select a topic to jump straight to drafting",
    topics: [
      "Historical",
      "Physical",
      "Educational",
      "Economic",
      "Cultural",
      "Literary",
      "Folk culture",
      "Tourism",
    ],
    topicSelectedLabel: "Selected topic:",
    topicPromptAction: "Write on this topic",
    committeeIndex: "03 / Committee",
    committeeTitle: "Leadership of the writing committee",
    committeeBody:
      "The work of Vidhyalaya Darpan and the alumni forum is decided in writing committee meetings. The two members who signed the letter are listed here.",
    committeeProvenance: "Source letter dated: 2083/08/03",
    chairMonogram: "LK",
    secretaryMonogram: "KT",
    chairMeta: "Chairperson · Signatory on committee notice",
    secretaryMeta: "Secretary · Signatory on committee notice",
    contributeIndex: "04 / Participation",
    contributeTitle: "Write your memory for Darpan",
    contributeBody:
      "The forum has called for original writing. Fill in the details below to prepare a submission on your own device.",
    fineprint:
      "This tool does not send anything automatically. Copy or download the prepared text and hand it to the committee through the school.",
    nameLabel: "Your name",
    namePlaceholder: "Your full name",
    topicLabel: "Topic",
    topicPlaceholder: "Choose a topic",
    memoryLabel: "Article or memory",
    memoryPlaceholder: "Write about your connection with the school here",
    wordCountLabel: "words",
    charCountLabel: "chars",
    submit: "Prepare my writing",
    resetButton: "Clear form",
    manuscriptTitle: "Vidhyalaya Darpan Manuscript",
    manuscriptTag: "Draft sheet",
    empty: "Nothing has been written yet. Fill in the details on the left to prepare your writing.",
    loading: "Preparing your writing...",
    resultTitle: "Prepared writing",
    copyButton: "Copy",
    downloadButton: "Download (.txt)",
    printButton: "Print",
    copySuccess: "Copied. Please hand it to the committee through the school.",
    copyError: "Could not copy. Select the text above and copy it manually.",
    downloadSuccess: "File downloaded. Please hand it to the committee through the school.",
    errors: {
      writerName: "Please enter your name.",
      topic: "Please choose a topic.",
      memory: "Please write something.",
    },
    draftTopicLabel: "Topic:",
    draftAuthorLabel: "By:",
    draftSignature: "Shree Panchakanya Madhyamik Bidhyalaya Alumni Association",
    draftSubject: "For Vidhyalaya Darpan",
    footerBrand: "Shree Panchakanya Madhyamik Bidhyalaya Alumni Association",
    addressLine1: "Pauvadungma 3, Changre, Bhojpur",
    addressLine2: "Koshi Province",
    contactTitle: "Contact the forum",
    contactBody:
      "For articles, photos or suggestions for Vidhyalaya Darpan, please reach the committee through the school office.",
    contactPlaceholder: "Contact details: [add here]",
    footerLinksTitle: "Sections",
    footerRight: "Established 2080 · PKMBAA",
    backToTop: "Back to top",
  },
};

const devanagariDigits = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];

function formatNumber(n: number, lang: Language): string {
  const s = String(n);
  if (lang !== "ne") return s.padStart(2, "0");
  return s
    .padStart(2, "0")
    .split("")
    .map((ch) => devanagariDigits[Number(ch)] ?? ch)
    .join("");
}

export default function Landing() {
  const [language, setLanguage] = useState<Language>("ne");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [selectedDarpanIndex, setSelectedDarpanIndex] = useState<number>(0);
  const [values, setValues] = useState<Record<FieldKey, string>>({
    writerName: "",
    topic: "",
    memory: "",
  });
  const [fieldErrors, setFieldErrors] = useState<Record<FieldKey, string | null>>({
    writerName: null,
    topic: null,
    memory: null,
  });
  const [status, setStatus] = useState<DraftStatus>("empty");
  const [draft, setDraft] = useState("");
  const [copyStatus, setCopyStatus] = useState("");

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const t = copy[language];

  const wordCount = values.memory.trim() ? values.memory.trim().split(/\s+/).length : 0;
  const charCount = values.memory.length;

  useEffect(() => {
    const saved = window.localStorage.getItem("pkmbaa-language");
    if (saved === "en" || saved === "ne") setLanguage(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
    document.title = t.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", t.description);
  }, [t]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const root = document.documentElement;
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    root.classList.add("motion-ready");

    if (!("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return () => root.classList.remove("motion-ready");
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.08 },
    );

    nodes.forEach((node) => observer.observe(node));

    return () => {
      observer.disconnect();
      root.classList.remove("motion-ready");
    };
  }, []);

  useEffect(() => {
    const bar = progressRef.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;

    const sectionIds = ["about", "darpan", "committee", "contribute", "contact"];

    function update() {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 16);

      if (bar && !reduced) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = max > 0 ? y / max : 0;
        bar.style.transform = `scaleX(${Math.min(1, Math.max(0, ratio))})`;
      }

      const probe = y + 160;
      let current = "";
      for (let i = sectionIds.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= probe) {
          current = `#${sectionIds[i]}`;
          break;
        }
      }
      if (y > 80 && window.innerHeight + y >= document.documentElement.scrollHeight - 24) {
        current = "#contact";
      }
      setActiveSection(current);
    }

    function onScroll() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  function selectLanguage(next: Language) {
    if (next === language) return;
    const oldTopics = copy[language].topics;
    const newTopics = copy[next].topics;
    const currentTopicIdx = oldTopics.indexOf(values.topic);

    setLanguage(next);
    window.localStorage.setItem("pkmbaa-language", next);

    if (currentTopicIdx !== -1) {
      setValues((current) => ({ ...current, topic: newTopics[currentTopicIdx] }));
    }
  }

  function updateField(key: FieldKey, value: string) {
    setValues((current) => ({ ...current, [key]: value }));
    setFieldErrors((current) => ({ ...current, [key]: null }));
  }

  function selectTopicAndJump(topicName: string) {
    updateField("topic", topicName);
    const target = document.getElementById("contribute");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    setTimeout(() => {
      document.getElementById("writerName")?.focus({ preventScroll: true });
    }, reduced ? 20 : 350);
  }

  function handleReset() {
    if (timerRef.current) clearTimeout(timerRef.current);
    setValues({ writerName: "", topic: "", memory: "" });
    setFieldErrors({ writerName: null, topic: null, memory: null });
    setStatus("empty");
    setDraft("");
    setCopyStatus("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors: Record<FieldKey, string | null> = {
      writerName: values.writerName.trim() ? null : t.errors.writerName,
      topic: values.topic ? null : t.errors.topic,
      memory: values.memory.trim() ? null : t.errors.memory,
    };

    setFieldErrors(nextErrors);

    const firstInvalid = (Object.keys(nextErrors) as FieldKey[]).find(
      (key) => nextErrors[key],
    );

    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    setStatus("loading");
    setCopyStatus("");

    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setDraft(
        [
          `${t.draftTopicLabel} ${values.topic}`,
          `${t.draftAuthorLabel} ${values.writerName.trim()}`,
          "",
          values.memory.trim(),
          "",
          t.draftSignature,
          t.draftSubject,
        ].join("\n"),
      );
      setStatus("result");
    }, 240);
  }

  async function handleCopy() {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(draft);
      } else {
        const area = document.getElementById("draftText") as HTMLTextAreaElement | null;
        area?.focus();
        area?.select();
        if (!document.execCommand("copy")) throw new Error("copy failed");
      }
      setCopyStatus(t.copySuccess);
    } catch {
      setCopyStatus(t.copyError);
    }
  }

  function handleDownload() {
    const blob = new Blob([draft], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = language === "ne" ? "vidhyalaya-darpan-lekh.txt" : "vidhyalaya-darpan-draft.txt";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setCopyStatus(t.downloadSuccess);
  }

  function handlePrint() {
    window.print();
  }

  const selectedTopic = t.topics[selectedDarpanIndex] ?? t.topics[0];

  return (
    <>
      <div className="scroll-progress" ref={progressRef} aria-hidden="true" />
      <a className="skip-link" href="#main">
        {t.skip}
      </a>

      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="shell header-inner">
          <a className="brand" href="#top" aria-label={t.brandAria}>
            <span className="brand-mark" aria-hidden="true">
              {t.brandMark}
            </span>
            <span className="brand-text">
              <strong>{t.brandName}</strong>
              <small>{t.brandSub}</small>
            </span>
          </a>

          <nav
            className={`primary-nav${menuOpen ? " is-open" : ""}`}
            id="primaryNav"
            aria-label={t.navLabel}
            onClick={(event) => {
              if ((event.target as HTMLElement).closest("a")) setMenuOpen(false);
            }}
          >
            {t.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                aria-current={activeSection === item.href ? "location" : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-controls">
            <div className="language-switch" role="group" aria-label={t.languageLabel}>
              <button
                type="button"
                aria-pressed={language === "ne"}
                onClick={() => selectLanguage("ne")}
              >
                नेपाली
              </button>
              <button
                type="button"
                aria-pressed={language === "en"}
                onClick={() => selectLanguage("en")}
              >
                English
              </button>
            </div>

            <button
              className="menu-toggle"
              id="menuToggle"
              ref={menuButtonRef}
              type="button"
              aria-expanded={menuOpen}
              aria-controls="primaryNav"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span>{t.menuLabel}</span>
              <span className="menu-lines" aria-hidden="true">
                <i />
                <i />
              </span>
            </button>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top" aria-labelledby="heroTitle">
          <span className="hero-ghost" aria-hidden="true">२०८०</span>
          <div className="shell hero-grid">
            <div className="hero-copy" data-reveal style={{ transitionDelay: "40ms" }}>
              <p className="meta-line">{t.heroMeta}</p>
              <h1 id="heroTitle">
                {t.heroTitleTop}
                <br />
                <span className="hero-title-accent">{t.heroTitleBottom}</span>
              </h1>
              <p className="lede">{t.heroLede}</p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#contribute">
                  {t.heroPrimary}
                </a>
                <a className="btn btn-quiet" href="#about">
                  {t.heroSecondary}
                </a>
              </div>
              <dl className="hero-facts">
                {t.heroFacts.map((fact) => (
                  <div className="hero-fact" key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="folio-stack" data-reveal style={{ transitionDelay: "130ms" }}>
              <aside className="letter-card" aria-labelledby="letterTitle">
                <div className="letter-head">
                  <p>
                    {t.letterLine1}
                    <br />
                    {t.letterLine2}
                  </p>
                  <span className="letter-stamp">PKMBAA</span>
                </div>
                <div className="letter-meta">
                  <span>{t.letterDate}</span>
                  <span className="letter-status">{t.letterStatus}</span>
                </div>
                <h2 id="letterTitle">{t.letterTitle}</h2>
                <p className="letter-quote">{t.letterBody}</p>
                <div className="letter-sign">
                  <span>
                    {t.secretary}
                    <small>{t.secretaryRole}</small>
                  </span>
                  <span>
                    {t.chairperson}
                    <small>{t.chairpersonRole}</small>
                  </span>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section className="section about" id="about" aria-labelledby="aboutTitle">
          <div className="shell about-grid">
            <div className="about-copy" data-reveal style={{ transitionDelay: "40ms" }}>
              <p className="section-index">{t.aboutIndex}</p>
              <h2 id="aboutTitle">{t.aboutTitle}</h2>
              <p>{t.aboutBody}</p>

              <div className="founding-plaque">
                <span className="founding-year">{t.foundingYear}</span>
                <div className="founding-details">
                  <strong>{t.foundingCaption}</strong>
                  <span>{t.foundingPlace}</span>
                </div>
              </div>
            </div>

            <div className="about-people" data-reveal style={{ transitionDelay: "120ms" }}>
              <h3>{t.aboutListTitle}</h3>
              <ol>
                {t.aboutList.map((item, index) => (
                  <li key={item} className={index === 0 ? "is-featured" : undefined}>
                    <span>{formatNumber(index + 1, language)}</span>
                    <p>{item}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <div className="dhaka-band" aria-hidden="true" />

        <section className="darpan" id="darpan" aria-labelledby="darpanTitle">
          <div className="shell darpan-inner">
            <div className="darpan-grid">
              <div className="darpan-lead" data-reveal style={{ transitionDelay: "40ms" }}>
                <p className="section-index">{t.darpanIndex}</p>
                <h2 id="darpanTitle">{t.darpanTitle}</h2>
                <p>{t.darpanBody}</p>

                <div className="book-stage">
                  <div className="darpan-book" aria-hidden="true">
                    <span className="book-kicker">{t.bookKicker}</span>
                    <div className="book-title-wrap">
                      <strong>{t.darpanTitle}</strong>
                      <span>{t.bookSchool}</span>
                    </div>
                    <span className="book-footer">{t.bookFooter}</span>
                  </div>

                  <p className="page-count">
                    <strong>{t.pageCount}</strong>
                    <span>{t.pageUnit}</span>
                  </p>
                </div>
              </div>

              <div className="darpan-topics" data-reveal style={{ transitionDelay: "120ms" }}>
                <div className="darpan-topics-head">
                  <h3>{t.topicsTitle}</h3>
                  <span className="darpan-topics-hint">{t.topicsHint}</span>
                </div>

                <div className="topics-grid" role="group" aria-label={t.topicsTitle}>
                  {t.topics.map((topic, index) => (
                    <button
                      key={topic}
                      type="button"
                      className="topic-btn"
                      aria-pressed={selectedDarpanIndex === index}
                      onClick={() => setSelectedDarpanIndex(index)}
                    >
                      <span className="topic-num">{formatNumber(index + 1, language)}</span>
                      <span>{topic}</span>
                    </button>
                  ))}
                </div>

                <div className="darpan-action-bar">
                  <p className="darpan-selection-text">
                    {t.topicSelectedLabel} <strong>{selectedTopic}</strong>
                  </p>
                  <button
                    type="button"
                    className="btn btn-gold"
                    onClick={() => selectTopicAndJump(selectedTopic)}
                  >
                    {t.topicPromptAction}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="dhaka-band" aria-hidden="true" />

        <section
          className="section committee"
          id="committee"
          aria-labelledby="committeeTitle"
        >
          <div className="shell committee-grid">
            <div className="committee-intro" data-reveal style={{ transitionDelay: "40ms" }}>
              <p className="section-index">{t.committeeIndex}</p>
              <h2 id="committeeTitle">{t.committeeTitle}</h2>
              <p>{t.committeeBody}</p>
              <span className="committee-provenance">{t.committeeProvenance}</span>
            </div>

            <div className="people" data-reveal style={{ transitionDelay: "120ms" }}>
              <article className="person is-chair">
                <span className="person-mark" aria-hidden="true">
                  {t.chairMonogram}
                </span>
                <div className="person-body">
                  <span className="person-role">{t.chairpersonRole}</span>
                  <h3>{t.chairperson}</h3>
                  <p className="person-meta">{t.chairMeta}</p>
                </div>
              </article>

              <article className="person">
                <span className="person-mark" aria-hidden="true">
                  {t.secretaryMonogram}
                </span>
                <div className="person-body">
                  <span className="person-role">{t.secretaryRole}</span>
                  <h3>{t.secretary}</h3>
                  <p className="person-meta">{t.secretaryMeta}</p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section
          className="section contribute"
          id="contribute"
          aria-labelledby="contributeTitle"
        >
          <div className="shell contribute-grid">
            <div className="contribute-copy" data-reveal style={{ transitionDelay: "40ms" }}>
              <p className="section-index">{t.contributeIndex}</p>
              <h2 id="contributeTitle">{t.contributeTitle}</h2>
              <p>{t.contributeBody}</p>
              <p className="fineprint">{t.fineprint}</p>
            </div>

            <form
              className="draft-form"
              id="draftForm"
              noValidate
              onSubmit={handleSubmit}
              data-reveal
              style={{ transitionDelay: "120ms" }}
            >
              <div className="field">
                <label htmlFor="writerName">{t.nameLabel}</label>
                <input
                  id="writerName"
                  name="writerName"
                  type="text"
                  autoComplete="name"
                  placeholder={t.namePlaceholder}
                  value={values.writerName}
                  aria-describedby={fieldErrors.writerName ? "nameError" : undefined}
                  aria-invalid={fieldErrors.writerName ? true : undefined}
                  onChange={(event) => updateField("writerName", event.target.value)}
                />
                <p className="field-error" id="nameError" role="alert" hidden={!fieldErrors.writerName}>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M8 4.5V8.5M8 11.2V11.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                  <span>{t.errors.writerName}</span>
                </p>
              </div>

              <div className="field">
                <label htmlFor="topic">{t.topicLabel}</label>
                <select
                  id="topic"
                  name="topic"
                  value={values.topic}
                  aria-describedby={fieldErrors.topic ? "topicError" : undefined}
                  aria-invalid={fieldErrors.topic ? true : undefined}
                  onChange={(event) => updateField("topic", event.target.value)}
                >
                  <option value="">{t.topicPlaceholder}</option>
                  {t.topics.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <div className="quick-topics" role="group" aria-label={t.topicLabel}>
                  {t.topics.map((option) => (
                    <button
                      key={option}
                      type="button"
                      className="quick-chip"
                      aria-pressed={values.topic === option}
                      onClick={() => updateField("topic", option)}
                    >
                      {option}
                    </button>
                  ))}
                </div>
                <p className="field-error" id="topicError" role="alert" hidden={!fieldErrors.topic}>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M8 4.5V8.5M8 11.2V11.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                  <span>{t.errors.topic}</span>
                </p>
              </div>

              <div className="field">
                <div className="field-head">
                  <label htmlFor="memory">{t.memoryLabel}</label>
                  <span className="field-count" aria-live="polite">
                    {wordCount} {t.wordCountLabel} · {charCount} {t.charCountLabel}
                  </span>
                </div>
                <textarea
                  id="memory"
                  name="memory"
                  rows={5}
                  value={values.memory}
                  aria-describedby={fieldErrors.memory ? "memoryError" : undefined}
                  aria-invalid={fieldErrors.memory ? true : undefined}
                  placeholder={t.memoryPlaceholder}
                  onChange={(event) => updateField("memory", event.target.value)}
                />
                <p className="field-error" id="memoryError" role="alert" hidden={!fieldErrors.memory}>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M8 4.5V8.5M8 11.2V11.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                  <span>{t.errors.memory}</span>
                </p>
              </div>

              <div className="form-actions">
                <button className="btn btn-primary" type="submit">
                  {t.submit}
                </button>
                <button className="btn btn-quiet" type="button" onClick={handleReset}>
                  {t.resetButton}
                </button>
              </div>
            </form>

            <div className="draft-output" aria-live="polite" data-reveal style={{ transitionDelay: "200ms" }}>
              <div className="manuscript-head">
                <h3>{t.manuscriptTitle}</h3>
                <span className="manuscript-tag">{t.manuscriptTag}</span>
              </div>

              <div className="draft-state" id="draftEmpty" hidden={status !== "empty"}>
                <div className="draft-lines" aria-hidden="true">
                  <div className="draft-rule" />
                  <div className="draft-rule" />
                  <div className="draft-rule" />
                </div>
                <p>{t.empty}</p>
              </div>

              <div className="draft-state" id="draftLoading" hidden={status !== "loading"}>
                <p>{t.loading}</p>
              </div>

              <div id="draftResult" hidden={status !== "result"}>
                <textarea
                  id="draftText"
                  rows={9}
                  readOnly
                  value={draft}
                  aria-label={t.resultTitle}
                />
                <div className="result-actions">
                  <button
                    className="btn btn-secondary"
                    id="copyDraft"
                    type="button"
                    onClick={handleCopy}
                  >
                    {t.copyButton}
                  </button>
                  <button
                    className="btn btn-quiet"
                    id="downloadDraft"
                    type="button"
                    onClick={handleDownload}
                  >
                    {t.downloadButton}
                  </button>
                  <button
                    className="btn btn-quiet"
                    id="printDraft"
                    type="button"
                    onClick={handlePrint}
                  >
                    {t.printButton}
                  </button>
                </div>
                <p className="copy-status" id="copyStatus" role="status">
                  {copyStatus}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer" id="contact">
        <div className="shell footer-grid">
          <div data-reveal style={{ transitionDelay: "40ms" }}>
            <p className="footer-brand">{t.footerBrand}</p>
            <p>
              {t.addressLine1}
              <br />
              {t.addressLine2}
            </p>
          </div>

          <div data-reveal style={{ transitionDelay: "110ms" }}>
            <h2>{t.contactTitle}</h2>
            <p>{t.contactBody}</p>
            <p className="placeholder-note">{t.contactPlaceholder}</p>
          </div>

          <div data-reveal style={{ transitionDelay: "180ms" }}>
            <h2>{t.footerLinksTitle}</h2>
            <ul className="footer-links">
              {t.nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="shell footer-bottom">
          <span>{t.footerRight}</span>
          <a className="back-top-link" href="#top">
            {t.backToTop}
          </a>
        </div>
      </footer>
    </>
  );
}
