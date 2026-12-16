import { marqueePhrases } from "@/content/site";

export function Marquee() {
  const items = [...marqueePhrases, ...marqueePhrases];

  return (
    <section
      aria-label="Key themes"
      className="marquee-wrap relative overflow-hidden border-y border-rose-gold/25 bg-berry/55 py-5"
    >
      <div className="animate-marquee flex items-center gap-10 whitespace-nowrap">
        {items.map((phrase, idx) => (
          <div key={`${phrase}-${idx}`} className="flex items-center gap-10">
            <span className="font-serif text-xl sm:text-2xl tracking-wide text-light-text/92 italic">
              {phrase}
            </span>
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-hot-pink shadow-[0_0_8px_rgba(255,95,162,0.8)]"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
