import { UtensilsCrossed, Car, Users, Home, BookOpen, Leaf } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import SectionLabel from "./SectionLabel";

const programs = [
  {
    icon: UtensilsCrossed,
    title: "Food Insecurity Programs",
    desc: "Addressing food access through community gardens, produce distribution, and partner restaurant vouchers.",
  },
  {
    icon: Car,
    title: "Senior & Veteran Transportation",
    desc: "Discounted transportation access for seniors and veterans through partner networks.",
  },
  {
    icon: Users,
    title: "Youth & Family Development",
    desc: "Mentoring, education, and support programs for young people and families.",
  },
  {
    icon: Home,
    title: "Housing & Restoration",
    desc: "Transitional housing support and pathways to stable, long-term housing solutions.",
  },
  {
    icon: BookOpen,
    title: "Financial Literacy & Stewardship",
    desc: "Practical education on budgeting, saving, investing, and community-minded financial stewardship.",
  },
  {
    icon: Leaf,
    title: "Agriculture & Food Education",
    desc: "Training and resources for sustainable growing, herbal education, and food sovereignty.",
  },
];

export default function ProgramsSection() {
  return (
    <section id="programs" className="bg-ymi-light py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <ScrollReveal>
            <SectionLabel>Programs & Initiatives</SectionLabel>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-ymi-dark mb-4">
              Serving Communities at Every Level.
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <p className="font-sans text-ymi-dark-2/70 text-lg max-w-2xl mx-auto">
              From food access and transportation support to youth development and housing
              restoration, YMI programs address real needs through trusted local and national
              partnerships.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((program, i) => {
            const Icon = program.icon;
            return (
              <ScrollReveal key={program.title} delay={i * 0.08}>
                <div className="bg-white rounded-lg p-8 border border-black/5 hover:shadow-lg transition-all duration-500 h-full">
                  <div className="w-12 h-12 rounded-full bg-ymi-gold/10 flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5 text-ymi-gold" />
                  </div>
                  <h3 className="font-sans font-bold text-ymi-dark text-lg mb-3">{program.title}</h3>
                  <p className="font-sans text-ymi-dark-2/60 text-sm leading-relaxed">{program.desc}</p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        <ScrollReveal delay={0.3}>
          <div className="text-center mt-12">
            <a href="/programs" className="inline-flex items-center gap-2 text-ymi-gold font-sans text-sm hover:gap-3 transition-all">
              View All Programs →
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}