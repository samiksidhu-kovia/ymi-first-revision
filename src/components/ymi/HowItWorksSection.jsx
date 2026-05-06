import ScrollReveal from "./ScrollReveal";
import SectionLabel from "./SectionLabel";
import { Link2, GitBranch, BookOpen, RefreshCw } from "lucide-react";

const steps = [
  {
    num: "01",
    icon: Link2,
    title: "Connect",
    desc: "Individuals and families connect with YMI to access resources, support, and community across our network of branches and partners.",
  },
  {
    num: "02",
    icon: GitBranch,
    title: "Coordinate",
    desc: "YMI coordinates between branches, strategic partners, and programs to route each person to the right resource for their need.",
  },
  {
    num: "03",
    icon: BookOpen,
    title: "Educate",
    desc: "Through our Education Center, financial literacy programs, agriculture training, and community stewardship resources, YMI equips people with knowledge.",
  },
  {
    num: "04",
    icon: RefreshCw,
    title: "Circulate Support",
    desc: "Through Contribution Circles, community funding, donation programs, and partner networks, resources flow back into the communities that need them most.",
  },
];

export default function HowItWorksSection() {
  return (
    <section className="bg-ymi-dark py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <ScrollReveal>
            <SectionLabel>How It Works</SectionLabel>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">
              A Living Ecosystem of Support.
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <p className="font-sans text-ymi-muted text-lg max-w-2xl mx-auto">
              YMI connects people to trusted branches, partners, resources, programs, funding
              opportunities, education, and community support.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid md:grid-cols-4 gap-6 md:gap-4 relative">
          {/* Connecting line - desktop */}
          <div className="hidden md:block absolute top-16 left-[15%] right-[15%] h-px bg-gradient-to-r from-transparent via-ymi-gold/30 to-transparent" />

          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <ScrollReveal key={step.num} delay={i * 0.1} className="relative">
                <div className="text-center p-6 group">
                  {/* Gold number */}
                  <div className="relative inline-flex items-center justify-center w-14 h-14 rounded-full border border-ymi-gold/30 bg-ymi-dark-3 mb-5 group-hover:border-ymi-gold/60 transition-colors">
                    <Icon className="w-6 h-6 text-ymi-gold" />
                  </div>
                  <p className="font-sans text-ymi-gold text-xs tracking-widest mb-2">{step.num}</p>
                  <h3 className="font-sans text-white font-bold text-lg mb-3">{step.title}</h3>
                  <p className="font-sans text-ymi-muted text-sm leading-relaxed">{step.desc}</p>
                </div>

                {/* Mobile connecting line */}
                {i < steps.length - 1 && (
                  <div className="md:hidden w-px h-8 bg-ymi-gold/20 mx-auto" />
                )}
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}