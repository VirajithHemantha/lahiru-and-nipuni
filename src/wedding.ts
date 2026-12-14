// Every wedding-specific detail lives here. Update this file only; the invitation,
// the admin message and the link preview all read from it.

export type Lang = "en" | "si";

export const WEDDING = {
  couple: {
    bride: { en: "Nipuni", si: "නිපුනි" },
    groom: { en: "Lahiru", si: "ලහිරු" },
    brideFull: { en: "Nipuni", si: "නිපුනි" },
    groomFull: { en: "Lahiru", si: "ලහිරු" },
  },
  // Line shown above each full name, e.g. "Daughter of Mr. & Mrs. ...". Empty = hidden.
  family: {
    bride: { en: "", si: "" },
    groom: { en: "", si: "" },
  },
  date: {
    // ISO date-time with +05:30, e.g. "2027-01-31T09:32:00+05:30". Empty = countdown hidden.
    countdownTarget: "",
    numeric: "",
    long: { en: "To be announced", si: "පසුව දැනුම් දෙනු ලැබේ" },
  },
  ceremony: { en: "To be announced", si: "පසුව දැනුම් දෙනු ලැබේ" },
  venue: {
    name: { en: "To be announced", si: "පසුව දැනුම් දෙනු ලැබේ" },
    address: { en: "", si: "" },
    // Optional photo in /public.
    image: "",
    // Text searched on Google Maps. Empty = map section hidden.
    mapQuery: "",
  },
};

// Web app URL from the Apps Script deployment (google-apps-script/Code.gs), ending in /exec.
export const GOOGLE_SCRIPT_URL = "";
