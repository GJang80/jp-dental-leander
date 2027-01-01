// Shared helpers: routing, localization, markdown and clinic formatting.
import { marked } from "marked";
import clinic from "../data/clinic.json";

export type Lang = "en" | "es" | "ko";
export type Page = "index" | "about" | "services" | "new-patients" | "insurance" | "contact" | "privacy-policy";

export const LANGS: Lang[] = ["en", "es", "ko"];
export const PAGES: Page[] = ["index", "about", "services", "new-patients", "insurance", "contact", "privacy-policy"];

export function href(lang: Lang, page: Page): string {
  const prefix = lang === "en" ? "" : lang;
  const parts = [prefix, page === "index" ? "" : page].filter(Boolean);
  return "/" + parts.map((p) => p + "/").join("");
}

export function pathParam(lang: Lang, page: Page): string | undefined {
  const p = href(lang, page).replace(/^\/|\/$/g, "");
  return p === "" ? undefined : p;
}

type Localized = { en: string; ko: string; es?: string };

function isLocalized(v: unknown): v is Localized {
  if (typeof v !== "object" || v === null || Array.isArray(v)) return false;
  const keys = Object.keys(v);
  return keys.length >= 2 && keys.length <= 3 && "en" in v && "ko" in v && keys.every((k) => k === "en" || k === "es" || k === "ko");
}

/** Replace every { en, es, ko } entry in a content object with the string for `lang`. */
export function localize<T>(value: T, lang: Lang): any {
  if (isLocalized(value)) return value[lang] ?? value.en;
  if (Array.isArray(value)) return value.map((v) => localize(v, lang));
  if (typeof value === "object" && value !== null) {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, localize(v, lang)]));
  }
  return value;
}

/**
 * Content links may name a page ("contact", "privacy-policy?lang=en") or a shortcut
 * ("directions", "booking"); point them at the page in this language.
 */
function resolveLinks(html: string, lang: Lang): string {
  const shortcuts: Record<string, string> = { directions: directionsUrl, booking: clinic.bookingUrl };
  return html.replace(/href="([a-z-]+)(?:\?lang=(en|es|ko))?"/g, (m, name: string, forced?: Lang) => {
    if ((PAGES as string[]).includes(name)) return `href="${href(forced ?? lang, name as Page)}"`;
    if (shortcuts[name]) return `href="${shortcuts[name]}" target="_blank" rel="noopener"`;
    return m;
  });
}

/** {phone} and {email} in content become links to the clinic details, so changing them once updates every page. */
function fillTokens(text: string): string {
  return (text ?? "")
    .replaceAll("{phone}", `[${clinic.phone}](${telHref})`)
    .replaceAll("{email}", `[${clinic.email}](mailto:${clinic.email})`);
}

export function md(text: string, lang: Lang): string {
  return resolveLinks(marked.parse(fillTokens(text), { async: false }) as string, lang);
}

export function mdInline(text: string, lang: Lang): string {
  return resolveLinks(marked.parseInline(fillTokens(text), { async: false }) as string, lang);
}

// ---------- Clinic details ----------

export const telHref = "tel:+1" + clinic.phone.replace(/\D/g, "");
export const directionsUrl =
  "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(clinic.mapsQuery);
/** The clinic's own page on Google Maps: address, reviews and directions in one place. */
export const mapsPlaceUrl =
  "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(clinic.mapsQuery);

function formatTime(hhmm: string, lang: Lang): string {
  const [h, m] = hhmm.split(":").map(Number);
  const pm = h >= 12;
  const h12 = ((h + 11) % 12) + 1;
  const mm = String(m).padStart(2, "0");
  return lang === "ko" ? `${pm ? "오후" : "오전"} ${h12}:${mm}` : `${h12}:${mm} ${pm ? "PM" : "AM"}`;
}

export function hoursRows(lang: Lang) {
  return clinic.hours.map((row: any) => ({
    days: row.days[lang] ?? row.days.en,
    short: row.short[lang] ?? row.short.en,
    time: row.open && row.close
      ? `${formatTime(row.open, lang)} - ${formatTime(row.close, lang)}`
      : lang === "ko" ? "휴진" : lang === "es" ? "Cerrado" : "Closed",
  }));
}

// ---------- Fixed interface labels (not edited in the CMS) ----------

/** Each language in its own words, with the flag shown beside it in the language menu. */
export const LANGUAGES: { code: Lang; name: string; flag: string }[] = [
  { code: "en", name: "English", flag: "flag-us" },
  { code: "es", name: "Español", flag: "flag-es" },
  { code: "ko", name: "한국어", flag: "flag-kr" },
];

const UI = {
  en: {
    nav: { index: "Home", about: "About", services: "Services", "new-patients": "New Patients", insurance: "Insurance", contact: "Contact" },
    subnav: { expertise: "Dr. Pi’s background", philosophy: "Our philosophy", space: "Our space", steps: "What to expect", faq: "Common questions" },
    bookVisit: "Book a visit",
    call: "Call",
    callNumber: (n: string) => `Call ${n}`,
    sectionsOf: (page: string) => `Show sections of ${page}`,
    directions: "Directions",
    getDirections: "Get directions",
    newTab: "(opens in a new tab)",
    skip: "Skip to content",
    home: "JP Dental of Leander, home",
    mainNav: "Main",
    mobileNav: "Mobile",
    openMenu: "Open menu",
    quickActions: "Quick actions",
    visit: "Visit",
    contact: "Contact",
    hours: "Hours",
    officeHours: "Office hours",
    languages: "Languages",
    privacy: "Privacy Policy",
    seeAllServices: "See all services",
    readStory: "Read Dr. Pi’s story",
    viewOnMaps: "View on Google Maps",
    serviceCategories: "Service categories",
    insuranceLink: "Accepted plans & prices",
    prevPhoto: "Previous photo",
    nextPhoto: "Next photo",
    email: "Email",
    onlineBooking: "Online booking",
    instagram: "Instagram",
    address: "Address",
    requiredNote: 'Fields marked <span class="req">*</span> are required.',
    fullName: "Full name",
    phone: "Phone",
    message: "Message",
    namePh: "First and last name",
    emailPh: "name@example.com",
    phonePh: "(737) 555-0123",
    messagePh: "How can we help?",
    yes: "Yes",
    no: "No",
    send: "Send",
    viewPrivacy: "View our Privacy Policy",
    language: "Language",
    langCode: "EN",
    services: "Services",
  },
  es: {
    nav: { index: "Inicio", about: "Nosotros", services: "Servicios", "new-patients": "Nuevos pacientes", insurance: "Seguros", contact: "Contacto" },
    subnav: { expertise: "Formación del Dr. Pi", philosophy: "Nuestra filosofía", space: "Nuestra clínica", steps: "Qué esperar", faq: "Preguntas frecuentes" },
    bookVisit: "Reservar cita",
    call: "Llamar",
    callNumber: (n: string) => `Llamar ${n}`,
    sectionsOf: (page: string) => `Mostrar secciones de ${page}`,
    directions: "Cómo llegar",
    getDirections: "Cómo llegar",
    newTab: "(se abre en una nueva pestaña)",
    skip: "Ir al contenido",
    home: "JP Dental of Leander, inicio",
    mainNav: "Principal",
    mobileNav: "Móvil",
    openMenu: "Abrir menú",
    quickActions: "Acciones rápidas",
    visit: "Visítanos",
    contact: "Contacto",
    hours: "Horario",
    officeHours: "Horario de atención",
    languages: "Idiomas",
    privacy: "Política de privacidad",
    seeAllServices: "Ver todos los servicios",
    readStory: "Conoce al Dr. Pi",
    viewOnMaps: "Ver en Google Maps",
    serviceCategories: "Categorías de servicios",
    insuranceLink: "Seguros aceptados y precios",
    prevPhoto: "Foto anterior",
    nextPhoto: "Siguiente foto",
    email: "Correo electrónico",
    onlineBooking: "Reserva en línea",
    instagram: "Instagram",
    address: "Dirección",
    requiredNote: 'Los campos marcados con <span class="req">*</span> son obligatorios.',
    fullName: "Nombre completo",
    phone: "Teléfono",
    message: "Mensaje",
    namePh: "Nombre y apellido",
    emailPh: "nombre@ejemplo.com",
    phonePh: "(737) 555-0123",
    messagePh: "¿En qué podemos ayudarte?",
    yes: "Sí",
    no: "No",
    send: "Enviar",
    viewPrivacy: "Ver nuestra Política de privacidad",
    language: "Idioma",
    langCode: "ES",
    services: "Servicios",
  },
  ko: {
    nav: { index: "홈", about: "원장 소개", services: "진료 안내", "new-patients": "처음 오시는 분", insurance: "보험·비용", contact: "문의" },
    subnav: { expertise: "학력과 경력", philosophy: "진료 철학", space: "병원 둘러보기", steps: "첫 진료 순서", faq: "자주 묻는 질문" },
    bookVisit: "진료 예약",
    call: "전화",
    callNumber: (n: string) => `전화 ${n}`,
    sectionsOf: (page: string) => `${page} 하위 메뉴 펼치기`,
    directions: "길찾기",
    getDirections: "길찾기",
    newTab: "(새 탭에서 열림)",
    skip: "본문으로 건너뛰기",
    home: "JP Dental of Leander 홈",
    mainNav: "주요 메뉴",
    mobileNav: "모바일 메뉴",
    openMenu: "메뉴 열기",
    quickActions: "빠른 연결",
    visit: "오시는 길",
    contact: "연락처",
    hours: "진료 시간",
    officeHours: "진료 시간",
    languages: "진료 언어",
    privacy: "개인정보 처리방침",
    seeAllServices: "진료 안내 전체 보기",
    readStory: "원장 소개 더 보기",
    viewOnMaps: "구글 지도에서 보기",
    serviceCategories: "진료 분야",
    insuranceLink: "받는 보험과 비용 보기",
    prevPhoto: "이전 사진",
    nextPhoto: "다음 사진",
    email: "이메일",
    onlineBooking: "온라인 예약",
    instagram: "인스타그램",
    address: "주소",
    requiredNote: '<span class="req">*</span> 표시는 필수 항목입니다.',
    fullName: "성함",
    phone: "전화번호",
    message: "문의 내용",
    namePh: "성과 이름",
    emailPh: "name@example.com",
    phonePh: "(737) 555-0123",
    messagePh: "궁금한 점이나 불편한 곳을 적어 주세요",
    yes: "예",
    no: "아니요",
    send: "보내기",
    viewPrivacy: "개인정보 처리방침 보기",
    language: "언어",
    langCode: "KO",
    services: "진료 안내",
  },
};

export function ui(lang: Lang) {
  return UI[lang];
}

export { clinic };
