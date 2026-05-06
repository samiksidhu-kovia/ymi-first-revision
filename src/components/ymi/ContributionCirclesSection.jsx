import ScrollReveal from "./ScrollReveal";
import SectionLabel from "./SectionLabel";

const cards = [
  {
    title: "Join a Circle",
    desc: "Find and join an existing Contribution Circle that matches your goals and capacity.",
  },
  {
    title: "Start a Circle",
    desc: "Organize a new circle around a shared purpose. Set the terms, invite participants, and submit for approval.",
  },
  {
    title: "Yasha Motion",
    desc: "Every circle directs a portion toward community impact. Participants choose the cause. No self-dealing.",
  },
];

export default function ContributionCirclesSection() {
  return (
    <section id="circles" className="bg-ymi-dark py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <ScrollReveal>
            <SectionLabel>Contribution Circles</SectionLabel>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">
              Community-Powered Support.
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <p className="font-sans text-ymi-muted text-lg max-w-2xl mx-auto leading-relaxed">
              Inspired by the sou-sou tradition, Contribution Circles bring together small groups
              who contribute fixed amounts on a set schedule. Funds rotate to each participant
              while a portion — the Yasha Motion — flows into community impact projects chosen by
              the circle.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {cards.map((card, i) => (
            <ScrollReveal key={card.title} delay={i * 0.1}>
              <div className="bg-ymi-dark-3 border border-white/5 rounded-lg p-8 hover:border-ymi-gold/20 transition-all duration-500 h-full">
                <h3 className="font-sans font-bold text-white text-xl mb-3">{card.title}</h3>
                <p className="font-sans text-ymi-muted text-sm leading-relaxed mb-5">
                  {card.desc}
                </p>
                <a href="#" className="text-ymi-gold font-sans text-sm hover:underline">
                  Learn More
                </a>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.3}>
          <p className="text-center mt-10 font-sans text-ymi-muted/60 text-xs max-w-3xl mx-auto leading-relaxed">
            Contribution Circles are not investments, loans, or securities. No returns are
            promised or guaranteed. Participation is voluntary. All circles require admin approval
            before activation.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}