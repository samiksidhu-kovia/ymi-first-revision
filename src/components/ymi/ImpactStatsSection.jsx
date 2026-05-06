import ScrollReveal from "./ScrollReveal";

const stats = [
  { number: "12", label: "Ministries and Organizations" },
  { number: "1,200+", label: "Lives Impacted" },
  { number: "7", label: "Countries Reached" },
  { number: "18", label: "Years of Service" },
];

export default function ImpactStatsSection({ bgImage }) {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={bgImage}
          alt="Community gathering"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {stats.map((stat, i) => (
            <ScrollReveal key={stat.label} delay={i * 0.1}>
              <div className="text-center">
                <p className="font-serif text-ymi-gold text-5xl md:text-6xl font-bold mb-2">
                  {stat.number}
                </p>
                <p className="font-sans text-white/70 text-sm uppercase tracking-wider">
                  {stat.label}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}