"use client";
import { T, Btn, useText, phoneDigits } from "../lib/site";

/**
 * Kontaktní box s telefonem a WhatsApp tlačítkem.
 * `p` = cesta k vlastnímu kontaktu sekce (např. "clubs.contact"),
 * takže každá sekce může mít jiný telefon / jiného člena klubu.
 */
export default function WhatsAppContact({ p, className = "" }: { p: string; className?: string }) {
  const phone = phoneDigits(useText(`${p}.phone`));
  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-3.5 bg-white border-[1.5px] border-[#2CB5CA]/35 rounded-2xl px-4 py-4 ${className}`}
    >
      <p className="text-gray-800 text-sm font-semibold">
        <T p={`${p}.text`} />
        <a href={`tel:${phone}`} className="block text-[#25a3b7] font-extrabold whitespace-nowrap">
          <T p={`${p}.phone`} />
        </a>
      </p>
      <Btn
        p={`${p}.button`}
        newTab
        className="inline-flex items-center gap-2 text-white font-bold text-xs px-4 py-2.5 rounded-full shadow-md whitespace-nowrap"
      />
    </div>
  );
}
