// Every wedding-specific detail lives here. Update this file only; the invitation,
// the admin message and the link preview all read from it.

export type Lang = "en" | "si";

export const WEDDING = {
  couple: {
    bride: { en: "Nipuni", si: "නිපුනි" },
    groom: { en: "Lahiru", si: "ලහිරු" },
    brideFull: { en: "Nipuni Navodya", si: "නිපුනි නවෝද්‍යා" },
    groomFull: { en: "Lahiru Sandaruwan", si: "ලහිරු සඳරුවන්" },
  },
  // Lines shown above each full name. Empty = hidden.
  family: {
    groom: {
      en: "Beloved son of\nMr. & Mrs. A. A. Rathnayake Bandara",
      si: "ඒ. ඒ. රත්නායක බණ්ඩාරගේ සහ\nඑම මැතිණියගේ\nදායාබර පුතණුවන් වන",
    },
    bride: {
      en: "Beloved daughter of\nMr. & Mrs. Mudiyansege Thilakarathna",
      si: "මුදියන්සේගේ තිලකරත්නගේ සහ\nඑම මැතිණියගේ\nදායාබර දියණිය වන",
    },
  },
  date: {
    // ISO date-time with +05:30. Empty = countdown hidden.
    countdownTarget: "2027-01-30T18:00:00+05:30",
    numeric: "30 . 01 . 2027",
    long: { en: "Saturday, 30 January 2027", si: "2027 ජනවාරි මස 30 වෙනිදා" },
  },
  ceremony: { en: "6.00 PM onwards", si: "සවස 6.00 සිට" },
  venue: {
    name: { en: "At the Groom's Residence", si: "මනාලයාගේ නිවසේ දී" },
    address: { en: "", si: "" },
    // Optional photo in /public.
    image: "",
    // Address or coordinates ("7.123,80.456") for Google Maps. Empty = map section hidden.
    mapQuery: "8.245719909667969,80.14755249023438",
  },
};

// Web app URL from the Apps Script deployment (google-apps-script/Code.gs), ending in /exec.
export const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbxRYGNoKUXdExQ5m74aAt_3Iq40WoyeRDkxrYgaC-7bpEaSMyTHMRhCSwcVodBpNxtT0w/exec";
