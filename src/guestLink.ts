// Personalised links: {baseURL}/{guestName}, plus ?p=<prefix> when a title is needed.
// "Dear" adds no title, so its link is just {baseURL}/{guestName}.

interface Prefix {
  label: string;
  param: string;
  // Name as it reads in an English sentence.
  en: (name: string) => string;
  si: (name: string) => string;
  // How the Sinhala invitation says "you" to this guest.
  youSi: string;
}

const YOU = { one: "ඔයා", two: "ඔයාලා දෙන්නා", all: "ඔයාලා ඔක්කොම" };

// Used when the link has no guest name.
export const EVERYONE_SI = YOU.all;

export const PREFIXES: Prefix[] = [
  { label: "Mr.", param: "mr", en: (n) => `Mr. ${n}`, si: (n) => `${n} මහතා`, youSi: YOU.one },
  { label: "Mrs.", param: "mrs", en: (n) => `Mrs. ${n}`, si: (n) => `${n} මහත්මිය`, youSi: YOU.one },
  { label: "Miss", param: "miss", en: (n) => `Miss ${n}`, si: (n) => `${n} මෙනවිය`, youSi: YOU.one },
  { label: "Mr. & Mrs.", param: "couple", en: (n) => `Mr. & Mrs. ${n}`, si: (n) => `${n} මහතා සහ මහත්මිය`, youSi: YOU.two },
  { label: "Family", param: "family", en: (n) => `${n} and Family`, si: (n) => `${n} ඇතුළු පවුලේ සැම`, youSi: YOU.all },
  { label: "Dear", param: "", en: (n) => n, si: (n) => n, youSi: YOU.one },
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

export const readGuest = (pathname: string, search: string): { en: string; si: string; youSi: string } | null => {
  let name: string;
  try {
    name = normalizeName(decodeURIComponent(pathname.replace(/^\/+|\/+$/g, "")));
  } catch {
    return null;
  }
  if (!name || name.toLowerCase() === "index.html") return null;

  const param = new URLSearchParams(search).get("p") ?? "";
  const prefix = PREFIXES.find((p) => p.param === param) ?? PREFIXES[PREFIXES.length - 1];
  return { en: prefix.en(name), si: prefix.si(name), youSi: prefix.youSi };
};
