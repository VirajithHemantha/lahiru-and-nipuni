import React, { useEffect, useState } from 'react';
import { Link2, Copy, Check } from 'lucide-react';
import { PREFIXES, buildGuestLink, normalizeName } from './guestLink';
import { WEDDING } from './wedding';

const buildGreeting = (displayName: string) => `Dear ${displayName} ❤️`;

const buildMessage = (displayName: string, link: string) =>
  `${buildGreeting(displayName)}

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${link}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ ${WEDDING.couple.groom.en} & ${WEDDING.couple.bride.en}`;

export default function Admin() {
  const [prefixIndex, setPrefixIndex] = useState(0);
  const [guestName, setGuestName] = useState('');
  const [generated, setGenerated] = useState<{ link: string; greeting: string; message: string } | null>(null);
  const [toast, setToast] = useState<{ text: string; ok: boolean } | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(timer);
  }, [toast]);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    const name = normalizeName(guestName);
    if (!name) return;

    const prefix = PREFIXES[prefixIndex];
    const displayName = prefix.en(name);
    const link = buildGuestLink(window.location.origin, name, prefix);
    setGenerated({ link, greeting: buildGreeting(displayName), message: buildMessage(displayName, link) });
  };

  const copy = async (text: string, success: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setToast({ text: success, ok: true });
    } catch (err) {
      console.error('Failed to copy', err);
      setToast({ text: 'Could not copy. Please select the text and copy it.', ok: false });
    }
  };

  const fieldClass =
    'w-full rounded-[10px] border border-[#b98a2f]/45 bg-[#fcf8ee] px-4 py-3 text-[#5a4a33] placeholder:text-[#b9a888] focus:border-[#8c6420] focus:outline-none focus:ring-1 focus:ring-[#b98a2f]/40 transition-colors';

  return (
    <div
      className="h-[100dvh] overflow-y-auto px-4 py-12"
      style={{ background: 'rgba(237, 223, 184, 0.4)', fontFamily: "'Abhaya Libre', Arial, sans-serif" }}
    >
      <div className="mx-auto max-w-xl rounded-[28px] bg-gradient-to-b from-[#e7cf8c] via-[#b98a2f] to-[#8c6420] p-[1.5px] shadow-[0_40px_80px_-40px_rgba(120,86,30,0.6)]">
        <div className="rounded-[26.5px] bg-[#fcf8ee] p-6 md:p-10">
          <h1
            className="mb-8 flex items-center justify-center gap-2 text-sm font-semibold uppercase tracking-[0.34em] text-[#8c6420]"
            style={{ fontFamily: "'Montserrat', Arial, sans-serif" }}
          >
            <Link2 className="h-5 w-5 text-[#b98a2f]" />
            Link Generator
          </h1>

          <form onSubmit={handleGenerate} className="space-y-5">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="prefix" className="text-[0.9rem] font-semibold text-[#8c6420]">
                Select Prefix
              </label>
              <select
                id="prefix"
                value={prefixIndex}
                onChange={(e) => {
                  setPrefixIndex(Number(e.target.value));
                  setGenerated(null);
                }}
                className={fieldClass}
              >
                {PREFIXES.map((p, i) => (
                  <option key={p.label} value={i}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="guest-name" className="text-[0.9rem] font-semibold text-[#8c6420]">
                Guest Name
              </label>
              <input
                id="guest-name"
                type="text"
                placeholder="e.g. Sanjaya"
                value={guestName}
                onChange={(e) => {
                  setGuestName(e.target.value);
                  setGenerated(null);
                }}
                className={fieldClass}
                required
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-br from-[#b98a2f] to-[#8c6420] py-4 text-[1.02rem] font-bold text-[#fdf8ec] shadow-[0_14px_30px_-12px_rgba(120,86,30,0.6)] transition-transform duration-200 hover:-translate-y-0.5 active:scale-95"
            >
              <Link2 className="h-4 w-4" />
              Generate Link
            </button>
          </form>

          {generated && (
            <div className="mt-8 space-y-4" aria-live="polite">
              <div>
                <p className="mb-1.5 text-[0.9rem] font-semibold text-[#8c6420]">Generated Link</p>
                <a
                  href={generated.link}
                  target="_blank"
                  rel="noreferrer"
                  className="block break-all rounded-[10px] border border-[#b98a2f]/35 bg-white/70 px-4 py-3 text-[#5a4a33] underline decoration-[#b98a2f]/40 underline-offset-4"
                >
                  {generated.link}
                </a>
              </div>
              <div>
                <p className="mb-1.5 text-[0.9rem] font-semibold text-[#8c6420]">Message Preview</p>
                <div className="rounded-2xl border border-[#b98a2f]/35 bg-white/70 p-5 text-[0.95rem] leading-[1.7] text-[#5a4a33]">
                  <p className="text-lg font-bold text-[#8c6420] [overflow-wrap:anywhere]">{generated.greeting}</p>
                  <p className="whitespace-pre-wrap [overflow-wrap:anywhere]">
                    {generated.message.slice(generated.greeting.length)}
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              disabled={!generated}
              onClick={() => generated && copy(generated.link, 'Link copied!')}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#b98a2f]/50 px-5 py-3 font-semibold text-[#8c6420] transition-colors enabled:hover:bg-[#b98a2f]/10 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Copy className="h-4 w-4" />
              Copy Link Only
            </button>
            <button
              type="button"
              disabled={!generated}
              onClick={() => generated && copy(generated.message, 'Message copied!')}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-br from-[#b98a2f] to-[#8c6420] px-5 py-3 font-semibold text-[#fdf8ec] transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Copy className="h-4 w-4" />
              Copy Full Message
            </button>
          </div>
        </div>
      </div>

      {toast && (
        <div
          role="status"
          className={`fixed bottom-6 left-1/2 z-50 flex w-max max-w-[90vw] -translate-x-1/2 items-center gap-2 rounded-full px-5 py-3 font-semibold text-white shadow-lg ${toast.ok ? 'bg-emerald-700' : 'bg-red-700'}`}
        >
          {toast.ok && <Check className="h-4 w-4" />}
          {toast.text}
        </div>
      )}
    </div>
  );
}
