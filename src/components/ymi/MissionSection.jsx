import ScrollReveal from "./ScrollReveal";
import SectionLabel from "./SectionLabel";

export default function MissionSection() {
  return (
    <section id="mission" className="bg-ymi-light py-24 md:py-32">
      <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <ScrollReveal>
          <SectionLabel>Our Mission</SectionLabel>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-ymi-dark mb-8 leading-tight">
            One Mission. One Family.
            <br />
            One Love.
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <p className="font-sans text-ymi-dark-2/80 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            Yasharahla Ministries Incorporated connects individuals, families, communities,
            branches, and partners to trusted resources, services, education, and support.
            Through a unified ecosystem of aligned branches and community partners, YMI helps
            circulate care, opportunity, and practical support where it is needed most.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}