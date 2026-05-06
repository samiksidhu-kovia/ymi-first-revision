import ScrollReveal from "./ScrollReveal";
import SectionLabel from "./SectionLabel";
import GoldButton from "./GoldButton";

export default function FeaturedProgramSection({ bgImage }) {
  return (
    <section className="relative py-32 md:py-44 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={bgImage}
          alt="Muay Thai training gym in Thailand"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/20" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <ScrollReveal>
          <SectionLabel>International Programs</SectionLabel>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Train. Travel.
            <br />
            Transform.
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <p className="font-sans text-white/80 text-lg md:text-xl max-w-2xl leading-relaxed mb-10">
            Through YuNI Thai, YMI connects families and youth with elite Muay Thai training,
            cultural experiences, and international development opportunities in Thailand. From
            training camps and family travel packages to relocation guidance and wellness
            recovery, YuNI Thai bridges community empowerment with global experience.
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.3}>
          <div className="flex flex-wrap gap-4">
            <a href="https://yunithai.com" target="_blank" rel="noopener noreferrer">
              <GoldButton>Explore YuNI Thai</GoldButton>
            </a>
            <a href="https://yunithai.com" target="_blank" rel="noopener noreferrer">
              <GoldButton variant="outline">View Training Programs</GoldButton>
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}