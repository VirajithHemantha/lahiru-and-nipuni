// Personalised links: {baseURL}/{guestName}, plus ?p=<prefix> when a title is needed.
// "Dear" adds no title, so its link is just {baseURL}/{guestName}.

import type { Lang } from "./wedding";

interface Prefix {
  label: string;
  param: string;
  // Name as it reads in an English sentence.
  en: (name: string) => string;
  // Name in the Sinhala dative ("to ..."), which is how the invitation uses it.
  si: (name: string) => string;
}

export const PREFIXES: Prefix[] = [
  { label: "Mr.", param: "mr", en: (n) => `Mr. ${n}`, si: (n) => `${n} මහතාට` },
  { label: "Mrs.", param: "mrs", en: (n) => `Mrs. ${n}`, si: (n) => `${n} මහත්මියට` },
  { label: "Miss", param: "miss", en: (n) => `Miss ${n}`, si: (n) => `${n} මෙනවියට` },
  { label: "Mr. & Mrs.", param: "couple", en: (n) => `Mr. & Mrs. ${n}`, si: (n) => `${n} මහතාට සහ මහත්මියට` },
  { label: "Family", param: "family", en: (n) => `${n} and Family`, si: (n) => `${n} ඇතුළු පවුලේ සැමට` },
  { label: "Dear", param: "", en: (n) => n, si: (n) => `${n} ඔබට` },
];

// Tidies spacing, and capitalises names written entirely in lower case.
export const normalizeName = (raw: string) => {
  const name = raw.trim().replace(/\s+/g, " ");
  return name === name.toLowerCase()
    ? name.replace(/(^|[\s.])([a-z])/g, (_, before, letter) => before + letter.toUpperCase())
    : name;
};

// encodeURIComponent leaves these alone, but chat apps can cut a link short at them.
const encodeName = (name: string) =>
  encodeURIComponent(name).replace(/[!'()*]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`);

export const buildGuestLink = (baseUrl: string, rawName: string, prefix: Prefix) => {
  const name = normalizeName(rawName);
  const lower = name.toLowerCase();
  // Use the neater lower-case link only when the original name can be recovered from it.
  const slug = normalizeName(lower) === name ? lower : name;
  return `${baseUrl}/${encodeName(slug)}${prefix.param ? `?p=${prefix.param}` : ""}`;
};

export const readGuest = (pathname: string, search: string): Record<Lang, string> | null => {
  let name: string;
  try {
    name = normalizeName(decodeURIComponent(pathname.replace(/^\/+|\/+$/g, "")));
  } catch {
    return null;
  }
  if (!name || name.toLowerCase() === "index.html") return null;

  const param = new URLSearchParams(search).get("p") ?? "";
  const prefix = PREFIXES.find((p) => p.param === param) ?? PREFIXES[PREFIXES.length - 1];
  return { en: prefix.en(name), si: prefix.si(name) };
};
