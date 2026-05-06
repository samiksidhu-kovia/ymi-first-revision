import { Handshake, Users, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import ScrollReveal from "./ScrollReveal";
import SectionLabel from "./SectionLabel";
import GoldButton from "./GoldButton";

const items = [
  {
    icon: Handshake,
    title: "Volunteer",
    desc: "Give your time and skills to make a difference in communities that need it most.",
    cta: "Get Started",
    href: "/get-connected",
  },
  {
    icon: Users,
    title: "Partner",
    desc: "Bring your organization alongside ours for greater community impact.",
    cta: "Learn More",
    href: "/partner",
  },
  {
    icon: Heart,
    title: "Give",
    desc: "Your financial support fuels every program, event, and outreach we run.",
    cta: "Donate",
    href: "/donate",
  },
];

export default function GetInvolvedSection() {
  return (
    <section id="get-involved" className="bg-ymi-light py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <ScrollReveal>
            <SectionLabel>Join Us</SectionLabel>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-ymi-dark mb-4">
              Get Involved With YMI.
            </h2>
          </ScrollReveal>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <ScrollReveal key={item.title} delay={i * 0.1}>
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-ymi-gold/10 flex items-center justify-center mx-auto mb-6">
                    <Icon className="w-7 h-7 text-ymi-gold" />
                  </div>
                  <h3 className="font-sans font-bold text-ymi-dark text-xl mb-3">{item.title}</h3>
                  <p className="font-sans text-ymi-dark-2/60 text-sm leading-relaxed mb-6 max-w-xs mx-auto">
                    {item.desc}
                  </p>
                  <Link to={item.href}>
                    <GoldButton variant="outline" className="border-ymi-dark/20 text-ymi-dark hover:bg-ymi-gold hover:text-ymi-dark hover:border-ymi-gold text-xs">
                      {item.cta}
                    </GoldButton>
                  </Link>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}