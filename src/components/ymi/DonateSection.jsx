import { Link } from "react-router-dom";
import ScrollReveal from "./ScrollReveal";
import SectionLabel from "./SectionLabel";
import GoldButton from "./GoldButton";

const amounts = [
  { amount: "$25", impact: "Feeds a family for a week." },
  { amount: "$50", impact: "Sponsors a youth mentorship session." },
  { amount: "$100", impact: "Funds a community outreach event." },
];

export default function DonateSection() {
  return (
    <section id="donate" className="bg-ymi-dark py-24 md:py-32 relative overflow-hidden">
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-ymi-dark via-ymi-dark-3/50 to-ymi-dark" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <ScrollReveal>
          <SectionLabel>Generosity</SectionLabel>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">
            Support Our Mission.
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.15}>
          <p className="font-sans text-ymi-muted text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            Your generosity makes it possible to serve communities, empower families, and expand
            our network reach. Every gift, no matter the size, makes a real difference.
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <div className="flex flex-wrap justify-center gap-4 mb-14">
            <Link to="/donate"><GoldButton>Give a One-Time Gift</GoldButton></Link>
            <Link to="/donate"><GoldButton variant="outline">Become a Monthly Partner</GoldButton></Link>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8">
          {amounts.map((item, i) => (
            <ScrollReveal key={item.amount} delay={0.2 + i * 0.1}>
              <div className="text-center">
                <p className="font-serif text-ymi-gold text-5xl font-bold mb-3">{item.amount}</p>
                <p className="font-sans text-ymi-muted text-sm">{item.impact}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}