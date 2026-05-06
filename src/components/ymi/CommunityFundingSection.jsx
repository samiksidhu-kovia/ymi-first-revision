import ScrollReveal from "./ScrollReveal";
import SectionLabel from "./SectionLabel";
import GoldButton from "./GoldButton";

const projects = [
  {
    title: "Community Garden — Atlanta, GA",
    funded: 67,
  },
  {
    title: "Youth Center Renovation — Houston, TX",
    funded: 45,
  },
  {
    title: "Emergency Food Drive — Chicago, IL",
    funded: 89,
  },
];

export default function CommunityFundingSection({ images }) {
  return (
    <section id="funding" className="bg-ymi-light py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <ScrollReveal>
            <SectionLabel>Community Funding</SectionLabel>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-ymi-dark mb-4">
              Fund What Matters Locally.
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <p className="font-sans text-ymi-dark-2/70 text-lg max-w-2xl mx-auto">
              Submit community projects, fund local initiatives, and support emergency relief
              campaigns across our network.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ScrollReveal key={project.title} delay={i * 0.1}>
              <div className="bg-white rounded-lg overflow-hidden border border-black/5 hover:shadow-lg transition-all duration-500">
                <div className="aspect-[3/2] overflow-hidden">
                  <img
                    src={images[i]}
                    alt={project.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-sans font-bold text-ymi-dark text-base mb-4">{project.title}</h3>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-sans text-ymi-muted text-xs">{project.funded}% funded</span>
                    <span className="font-sans text-ymi-gold text-xs font-semibold">${(project.funded * 50).toLocaleString()} raised</span>
                  </div>
                  <div className="w-full h-1.5 bg-black/5 rounded-full overflow-hidden mb-5">
                    <div
                      className="h-full bg-ymi-gold rounded-full transition-all duration-1000"
                      style={{ width: `${project.funded}%` }}
                    />
                  </div>
                  <GoldButton className="w-full text-xs py-2.5">Support This Project</GoldButton>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.3}>
          <div className="flex justify-center gap-8 mt-12">
            <a href="#" className="text-ymi-gold font-sans text-sm hover:underline">
              Submit a Project →
            </a>
            <a href="#" className="text-ymi-gold font-sans text-sm hover:underline">
              View All Campaigns →
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}