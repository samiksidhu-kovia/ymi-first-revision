import { ArrowUpRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import SectionLabel from "./SectionLabel";

const branches = [
  {
    name: "YuNI ADVANCE",
    desc: "Logistics, courier access, and transportation support for families and communities.",
    href: "https://yuniadvance.com",
    external: true,
  },
  {
    name: "Mind Your Greens",
    desc: "Food, agriculture, herbal resources, and marketplace access through sustainable practices.",
    href: "/contact",
    external: false,
  },
  {
    name: "SowJoyner Branch Alliance",
    desc: "Housing and transitional support access with referral partner connections.",
    href: "/contact",
    external: false,
  },
  {
    name: "TrueCover Assurance Agency",
    desc: "Family and business protection access through insurance education and coverage.",
    href: "https://truecover.co",
    external: true,
  },
  {
    name: "FlowPoint Systems",
    desc: "Business payment solutions including crypto and card payment rails for merchants.",
    href: "/contact",
    external: false,
  },
  {
    name: "SowGlobal Acquisitions",
    desc: "Business acquisition opportunities, international sourcing, and real estate investment education.",
    href: "https://sowglobalacq.com",
    external: true,
  },
];

export default function BranchesSection({ images }) {
  return (
    <section id="network" className="bg-ymi-dark-2 py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <ScrollReveal>
            <SectionLabel>Our Network</SectionLabel>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">
              Our Ecosystem of Branches and Partners
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <p className="font-sans text-ymi-muted text-lg max-w-2xl mx-auto">
              A unified network of aligned branches and community partners working together to
              circulate care, opportunity, and support.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {branches.map((branch, i) => (
            <ScrollReveal key={branch.name} delay={i * 0.08}>
              <a
                href={branch.href}
                target={branch.external ? "_blank" : undefined}
                rel={branch.external ? "noopener noreferrer" : undefined}
                className="group block bg-ymi-dark-3 rounded-lg overflow-hidden border border-white/5 hover:border-ymi-gold/30 transition-all duration-500 hover:-translate-y-1"
              >
                <div className="relative aspect-[3/2] overflow-hidden">
                  <img
                    src={images[i]}
                    alt={branch.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <h3 className="absolute bottom-4 left-4 right-4 font-sans text-white font-bold text-lg">
                    {branch.name}
                  </h3>
                </div>
                <div className="p-5 flex items-start justify-between gap-3">
                  <div>
                    <p className="font-sans text-ymi-muted text-sm leading-relaxed mb-3">
                      {branch.desc}
                    </p>
                    <span className="text-ymi-gold font-sans text-xs uppercase tracking-wider hover:underline">
                      Request Connection
                    </span>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-ymi-gold/50 group-hover:text-ymi-gold flex-shrink-0 transition-colors mt-1" />
                </div>
              </a>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.3}>
          <div className="text-center mt-12">
            <a href="/network" className="inline-flex items-center gap-2 text-ymi-gold font-sans text-sm hover:gap-3 transition-all">
              View Strategic Partners →
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}