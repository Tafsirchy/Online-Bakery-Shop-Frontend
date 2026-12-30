'use client';

const items = [
  'Artisanal Breads',
  'Organic Flour',
  'Daily Fresh',
  'Hand-Kneaded',
  'Natural Leaven',
  'Slow Fermented',
  'Golden Crust',
  'Locally Sourced',
];

export default function ScrollingMarquee() {
  const repeated = [...items, ...items];

  return (
    <div
      className="bg-brown py-5 overflow-hidden border-y border-caramel/25"
      aria-label="Bakery craft highlights"
    >
      <div className="marquee-track items-center gap-16 pr-16">
        {repeated.map((item, i) => (
          <div key={`${item}-${i}`} className="flex items-center gap-8 shrink-0">
            <span className="text-cream text-xl md:text-2xl font-serif tracking-wide">
              {item}
            </span>
            <span className="w-2 h-2 bg-caramel rounded-full" aria-hidden="true" />
          </div>
        ))}
      </div>
    </div>
  );
}
