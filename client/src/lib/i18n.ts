/**
 * Style: Midnight Architecture — minimal EN/UR language support.
 * Urdu uses Noto Nastaliq Urdu (serif, RTL-friendly). Keep keys flat and
 * add new translations here as more sections get localized.
 */
import { createContext, useContext } from "react";

export type Lang = "en" | "ur";

const translations = {
  nav_solutions: { en: "Solutions", ur: "حل" },
  nav_lead_qualification: { en: "Lead Qual.", ur: "لیڈ کوالیفکیشن" },
  nav_workflows: { en: "Workflows", ur: "ورک فلوز" },
  nav_case_studies: { en: "Case Studies", ur: "کامیابی کی کہانیاں" },
  nav_demos: { en: "Demos", ur: "ڈیموز" },
  nav_roi: { en: "ROI", ur: "فائدہ" },
  nav_pricing: { en: "Pricing", ur: "قیمتیں" },
  nav_faq: { en: "FAQ", ur: "سوالات" },
  nav_cta: { en: "Book a Demo", ur: "ڈیمو بک کریں" },
  hero_badge: { en: "AI Automation for Real Estate Agencies", ur: "ریل اسٹیٹ ایجنسیز کے لیے AI آٹومیشن" },
  hero_title_1: { en: "Automate Everything.", ur: "ہر چیز کو آٹومیٹ کریں۔" },
  hero_title_2: { en: "Close More Deals.", ur: "زیادہ ڈیلز بند کریں۔" },
  hero_subtitle: {
    en: "We design and implement complete AI automation systems that qualify leads in minutes, schedule viewings automatically, and eliminate the manual work killing your sales team's productivity.",
    ur: "ہم مکمل AI آٹومیشن سسٹمز ڈیزائن اور نافذ کرتے ہیں جو منٹوں میں لیڈز کوالیفائی کرتے ہیں، ویونگز خودکار طریقے سے شیڈول کرتے ہیں، اور آپ کی سیلز ٹیم کی پروڈکٹیویٹی کو مارنے والے دستی کام کو ختم کرتے ہیں۔",
  },
  hero_cta_primary: { en: "Book Your Free Demo", ur: "مفت ڈیمو بک کریں" },
  hero_cta_secondary: { en: "See How It Works", ur: "دیکھیں یہ کیسے کام کرتا ہے" },
  hero_stat_1_label: { en: "Faster Lead Response", ur: "تیز لیڈ جواب" },
  hero_stat_2_label: { en: "More Conversions", ur: "زیادہ کنورژنز" },
  hero_stat_3_label: { en: "Saved Per Month", ur: "ماہانہ بچت" },
  lang_en: { en: "English", ur: "English" },
  lang_ur: { en: "اردو", ur: "اردو" },
} as const;

export type TKey = keyof typeof translations;

export function t(key: TKey, lang: Lang): string {
  return translations[key][lang];
}

export const LanguageContext = createContext<{
  lang: Lang;
  setLang: (l: Lang) => void;
}>({ lang: "en", setLang: () => {} });

export function useLang() {
  return useContext(LanguageContext);
}
