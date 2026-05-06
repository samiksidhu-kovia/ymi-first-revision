import { ArrowUpRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import SectionLabel from "./SectionLabel";

const products = [
  {
    name: "Mind Your Greens Collection",
    desc: "Organic herbs, teas, and wellness products from our agriculture network.",
  },
  {
    name: "Heritage Apparel Line",
    desc: "Culturally inspired clothing that represents identity and community pride.",
  },
  {
    name: "Wellness & Recovery Kit",
    desc: "Curated wellness tools for personal and family care.",
  },
  {
    name: "Educational Resource Pack",
    desc: "Learning materials for youth and family development.",
  },
];

export default function ShopSection({ images }) {
  return (
    <section className="bg-ymi-dark py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <ScrollReveal>
            <SectionLabel>Partner Products</SectionLabel>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">
              Shop YMI.
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <p className="font-sans text-ymi-muted text-lg max-w-2xl mx-auto">
              Merchandise, branded products, and partner items. A portion of every purchase
              supports Yasharahla Ministries Inc. and our community programs.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, i) => (
            <ScrollReveal key={product.name} delay={i * 0.08}>
              <div className="group bg-ymi-dark-3 rounded-lg overflow-hidden border border-white/5 hover:border-ymi-gold/20 transition-all duration-500">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={images[i]}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-sans text-white font-bold text-sm mb-2">{product.name}</h3>
                  <p className="font-sans text-ymi-muted text-xs leading-relaxed mb-4">{product.desc}</p>
                  <a
                    href="https://mind-your-greens.myshopify.com?utm_source=ymi&utm_medium=website"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-ymi-gold font-sans text-xs uppercase tracking-wider hover:gap-2.5 transition-all"
                  >
                    Shop Now <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}