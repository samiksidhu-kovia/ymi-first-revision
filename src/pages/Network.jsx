import { useEffect } from "react";
import { Link } from "react-router-dom";
import { DollarSign, UtensilsCrossed, Star, Leaf, Sprout, Car } from "lucide-react";
import Navbar from "../components/ymi/Navbar";
import Footer from "../components/ymi/Footer";
import ScrollReveal from "../components/ymi/ScrollReveal";
import SectionLabel from "../components/ymi/SectionLabel";
import GoldButton from "../components/ymi/GoldButton";

const branches = [
  {
    name: "YuNI ADVANCE",
    imgSrc: "https://media.base44.com/images/public/69f8110de65b02bc73fdf885/0e180d0aa_image.png",
    imgAlt: "Logistics fleet and courier service",
    desc: "YuNI ADVANCE provides logistics, courier access, and transportation support for families and communities within the YMI network. Whether coordinating deliveries, connecting people with transportation resources, or supporting community mobility needs, YuNI ADVANCE keeps the ecosystem moving.",
    services: ["Logistics and Courier Access", "Transportation Support", "Community Mobility Coordination"],
    cta: "Request Connection",
    externalHref: "https://yuniadvance.com",
  },
  {
    name: "Mind Your Greens",
    imgSrc: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80",
    imgAlt: "Fresh organic produce and community garden",
    desc: "Mind Your Greens focuses on food, agriculture, and herbal resources. Through sustainable growing practices, marketplace access, and partnerships with local growers, this branch addresses food access and promotes wellness through natural, plant-based solutions.",
    services: ["Food and Agriculture Resources", "Marketplace and Produce Access", "EcoTrell Herbal Products", "Wellness and Nutrition Education"],
    cta: "Request Connection",
    externalHref: null,
  },
  {
    name: "SowJoyner Branch Alliance",
    imgSrc: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80",
    imgAlt: "Residential housing and family support",
    desc: "SowJoyner Branch Alliance connects individuals and families with housing and transitional support. Through referral partnerships and community-based housing initiatives, SowJoyner helps people find stable, safe, and affordable living situations.",
    services: ["Housing and Transitional Support Access", "Referral Partner Network", "Community Housing Initiatives"],
    cta: "Request Connection",
    externalHref: null,
  },
  {
    name: "TrueCover Assurance Agency",
    imgSrc: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80",
    imgAlt: "Family reviewing insurance documents",
    desc: "TrueCover Assurance Agency provides access to family and business protection through insurance education and coverage options. TrueCover helps individuals and families understand their protection needs and connects them with appropriate coverage solutions.",
    services: ["Family Protection Access", "Business Insurance Education", "Coverage Consultation and Referral"],
    cta: "Request Introduction",
    externalHref: "https://truecover.co",
  },
  {
    name: "FlowPoint Systems",
    imgSrc: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
    imgAlt: "Digital payment terminal and fintech",
    desc: "FlowPoint Systems delivers business payment solutions including traditional card processing and crypto payment rails. Designed for merchants and small business owners within the YMI ecosystem, FlowPoint simplifies how businesses accept and manage payments.",
    services: ["Business Payment Solutions", "Crypto and Card Payment Rails", "Merchant Onboarding and Support"],
    cta: "Merchant Introduction",
    externalHref: null,
  },
  {
    name: "SowGlobal Acquisitions",
    imgSrc: "https://media.base44.com/images/public/69f8110de65b02bc73fdf885/d452d4732_image.png",
    imgAlt: "International business and investment concept",
    desc: "SowGlobal Acquisitions focuses on business acquisition opportunities, international sourcing, and real estate investment education. Through strategic partnerships and educational resources, SowGlobal connects entrepreneurs and investors with growth opportunities across borders.",
    services: ["Business Acquisition Opportunities", "International Sourcing", "Real Estate Investment Education", "Strategic Growth Partnerships"],
    cta: "Request Connection",
    externalHref: "https://sowglobalacq.com",
  },
];

const partnerCategories = [
  { icon: DollarSign, title: "Capital & Funding Partners", desc: "Business-purpose funding introductions and real estate investor funding connections through partners like TIMEXA Capital LLC." },
  { icon: UtensilsCrossed, title: "Restaurant & Local Service Partners", desc: "Local restaurants and service providers offering discounted access and community voucher programs." },
  { icon: Star, title: "Senior & Veteran Discount Partners", desc: "Businesses offering special pricing and support for seniors and veterans in our network." },
  { icon: Leaf, title: "Wellness Partners", desc: "Health, wellness, and recovery partners providing holistic support to individuals and families." },
  { icon: Sprout, title: "Agriculture Partners", desc: "Farms, growers, and sustainable agriculture partners supporting food access and education initiatives." },
  { icon: Car, title: "Transportation Partners", desc: "Transportation providers offering discounted and accessible mobility solutions for community members." },
];

export default function Network() {
  useEffect(() => { document.title = "Our Network | Yasharahla Ministries Inc."; }, []);

  return (
    <div className="min-h-screen bg-ymi-dark font-sans">
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1600&q=80')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-black/45" />
        <div className="relative z-10 text-center max-w-3xl mx-auto px-6">
          <ScrollReveal><SectionLabel>Our Network</SectionLabel></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mt-4 mb-6">Our Ecosystem of Branches and Partners.</h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="font-sans text-white/70 text-lg max-w-2xl mx-auto leading-relaxed">A unified network of aligned branches and community partners working together to circulate care, opportunity, and support.</p>
          </ScrollReveal>
        </div>
      </section>

      {/* Branches Overview */}
      <section className="bg-ymi-light py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <ScrollReveal><SectionLabel>Branches</SectionLabel></ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-ymi-dark mb-4">The YMI Branch Network.</h2>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <p className="font-sans text-ymi-dark-2/70 text-lg max-w-2xl mx-auto">Each branch operates within its area of expertise while staying aligned with YMI's mission. Together, they form a comprehensive support ecosystem.</p>
            </ScrollReveal>
          </div>
          <div className="space-y-8">
            {branches.map((branch, i) => {
              const isEven = i % 2 === 1;
              return (
                <ScrollReveal key={branch.name} delay={0.1}>
                  <div className={`bg-ymi-dark-3 rounded-xl overflow-hidden border border-white/5 hover:border-ymi-gold/20 transition-all duration-500 flex flex-col ${isEven ? "lg:flex-row-reverse" : "lg:flex-row"}`}>
                    <div className="lg:w-2/5 aspect-[4/3] lg:aspect-auto flex-shrink-0 overflow-hidden">
                      <img src={branch.imgSrc} alt={branch.imgAlt} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 p-8 lg:p-10 flex flex-col justify-center">
                      <h3 className="font-serif text-white text-3xl font-bold mb-4">{branch.name}</h3>
                      <p className="font-sans text-ymi-muted text-sm leading-relaxed mb-5">{branch.desc}</p>
                      <ul className="mb-6 space-y-1.5">
                        {branch.services.map((s) => (
                          <li key={s} className="flex items-center gap-2 font-sans text-white/70 text-sm">
                            <span className="w-1.5 h-1.5 rounded-full bg-ymi-gold flex-shrink-0" />
                            {s}
                          </li>
                        ))}
                      </ul>
                      {branch.externalHref ? (
                        <a href={branch.externalHref} target="_blank" rel="noopener noreferrer">
                          <GoldButton className="self-start">{branch.cta}</GoldButton>
                        </a>
                      ) : (
                        <Link to="/contact">
                          <GoldButton className="self-start">{branch.cta}</GoldButton>
                        </Link>
                      )}
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Strategic Partners */}
      <section className="bg-ymi-dark py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <ScrollReveal><SectionLabel>Strategic Partners</SectionLabel></ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">Partners Aligned With Our Mission.</h2>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <p className="font-sans text-ymi-muted text-lg max-w-2xl mx-auto">Beyond our branches, YMI collaborates with strategic partners across multiple sectors to expand our reach and impact.</p>
            </ScrollReveal>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {partnerCategories.map((cat, i) => {
              const Icon = cat.icon;
              return (
                <ScrollReveal key={cat.title} delay={i * 0.08}>
                  <div className="bg-ymi-dark-3 border border-white/5 rounded-lg p-8 hover:border-ymi-gold/20 transition-all duration-500 h-full">
                    <div className="w-12 h-12 rounded-full bg-ymi-gold/10 flex items-center justify-center mb-5">
                      <Icon className="w-5 h-5 text-ymi-gold" />
                    </div>
                    <h3 className="font-sans font-bold text-white text-lg mb-3">{cat.title}</h3>
                    <p className="font-sans text-ymi-muted text-sm leading-relaxed">{cat.desc}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
          <ScrollReveal delay={0.3}>
            <div className="text-center mt-12">
              <Link to="/partner" className="inline-flex items-center gap-2 text-ymi-gold font-sans text-sm hover:gap-3 transition-all">
                Become a Strategic Partner →
              </Link>
          </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ymi-light py-24 md:py-28">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <ScrollReveal>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-ymi-dark mb-4">Want to Join Our Network?</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="font-sans text-ymi-dark-2/70 text-lg mb-8">Whether as a branch, strategic partner, or community collaborator, there is a place for your organization in the YMI ecosystem.</p>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/partner"><GoldButton>Submit Partner Application</GoldButton></Link>
              <Link to="/contact"><GoldButton variant="outline" className="border-ymi-dark/20 text-ymi-dark hover:bg-ymi-gold hover:text-ymi-dark hover:border-ymi-gold">Contact Us</GoldButton></Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}