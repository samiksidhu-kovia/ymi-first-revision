import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Heart, Shield, RefreshCw, BookOpen, ArrowRight } from "lucide-react";
import Navbar from "../components/ymi/Navbar";
import Footer from "../components/ymi/Footer";
import ScrollReveal from "../components/ymi/ScrollReveal";
import SectionLabel from "../components/ymi/SectionLabel";
import GoldButton from "../components/ymi/GoldButton";

const themes = [
  { icon: Heart, title: "Healing", desc: "Restoring individuals and families through faith-based support, wellness resources, and community connection." },
  { icon: Shield, title: "Strength", desc: "Equipping communities with the tools, education, and partnerships needed to build lasting stability." },
  { icon: RefreshCw, title: "Restoration", desc: "Rebuilding lives through housing support, transitional programs, and holistic family services." },
  { icon: BookOpen, title: "Education", desc: "Empowering people with financial literacy, agricultural knowledge, stewardship principles, and practical life skills." },
];

const ecosystemSteps = [
  { num: "01", title: "You Connect With YMI", desc: "Reach out through our website, contact form, or community partner." },
  { num: "02", title: "YMI Routes You to the Right Branch or Partner", desc: "We assess your need and connect you with the branch or partner best suited to help." },
  { num: "03", title: "You Access Resources, Support, or Programs", desc: "Get connected to the specific service, program, or support that meets your need." },
  { num: "04", title: "A Portion Flows Back Into Community Impact", desc: "Through Yasha Motion and contribution circles, support circulates back into the communities who need it most." },
];

export default function About() {
  useEffect(() => { document.title = "About | Yasharahla Ministries Inc."; }, []);

  return (
    <div className="min-h-screen bg-ymi-dark font-sans">
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1600&q=80')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 text-center max-w-3xl mx-auto px-6">
          <ScrollReveal><SectionLabel>About YMI</SectionLabel></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mt-4 mb-6">Who We Are.</h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="font-sans text-white/70 text-lg max-w-2xl mx-auto leading-relaxed">
              A unified network of faith-based organizations and community partners dedicated to connecting people to trusted resources, services, and support across the nation and globe.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Our Story */}
      <section className="bg-ymi-light py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <ScrollReveal><SectionLabel>Our Story</SectionLabel></ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-ymi-dark">Built on Faith. Driven by Purpose.</h2>
            </ScrollReveal>
          </div>
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <ScrollReveal delay={0.1}>
              <div className="space-y-5 font-sans text-ymi-dark-2/80 text-base leading-relaxed">
                <p>Yasharahla Ministries Incorporated was founded with a singular vision: to create a living ecosystem where faith, community, and practical support work together. What began as a small ministry effort has grown into a network of branches, programs, and partnerships that span multiple countries and touch thousands of lives.</p>
                <p>As a 508(c)(1)(A) faith-based organization, YMI operates with a commitment to transparency, stewardship, and community-first principles. Every branch, every program, and every partnership is designed to circulate care, opportunity, and support to the people and communities who need it most.</p>
                <p>Our approach is simple: connect people to trusted resources, coordinate between aligned partners, educate through accessible programs, and circulate support back into communities through contribution circles, funding initiatives, and hands-on service.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="rounded-lg overflow-hidden aspect-[4/3] bg-ymi-dark-3">
                <img src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800&q=80" alt="YMI leadership and community gathering" className="w-full h-full object-cover" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="bg-ymi-dark py-24 md:py-32">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <ScrollReveal><SectionLabel>Our Mission</SectionLabel></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mt-4 mb-6">One Mission. One Family. One Love.</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="font-sans text-ymi-muted text-lg leading-relaxed">
              Yasharahla Ministries Incorporated connects individuals, families, communities, branches, and partners to trusted resources, services, education, and support. Through a unified ecosystem of aligned branches and community partners, YMI helps circulate care, opportunity, and practical support where it is needed most.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Core Themes */}
      <section className="bg-ymi-light py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <ScrollReveal><SectionLabel>Core Themes</SectionLabel></ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-ymi-dark">The Pillars of Our Work.</h2>
            </ScrollReveal>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {themes.map((theme, i) => {
              const Icon = theme.icon;
              return (
                <ScrollReveal key={theme.title} delay={i * 0.1}>
                  <div className="bg-ymi-dark-3 border border-white/5 rounded-lg p-8 text-center hover:border-ymi-gold/20 transition-all duration-500 h-full">
                    <div className="w-14 h-14 rounded-full bg-ymi-gold/10 flex items-center justify-center mx-auto mb-5">
                      <Icon className="w-6 h-6 text-ymi-gold" />
                    </div>
                    <h3 className="font-sans font-bold text-white text-xl mb-3">{theme.title}</h3>
                    <p className="font-sans text-ymi-muted text-sm leading-relaxed">{theme.desc}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Ecosystem Steps */}
      <section className="bg-ymi-dark py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <ScrollReveal><SectionLabel>The Ecosystem</SectionLabel></ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">How It All Works Together.</h2>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <p className="font-sans text-ymi-muted text-lg max-w-2xl mx-auto">YMI is not a single service provider. It is a network that connects people to the right branch, partner, program, or resource for their specific need.</p>
            </ScrollReveal>
          </div>
          <div className="grid md:grid-cols-4 gap-6 relative">
            <div className="hidden md:block absolute top-16 left-[15%] right-[15%] h-px bg-gradient-to-r from-transparent via-ymi-gold/30 to-transparent" />
            {ecosystemSteps.map((step, i) => (
              <ScrollReveal key={step.num} delay={i * 0.1}>
                <div className="text-center p-6">
                  <div className="w-14 h-14 rounded-full border border-ymi-gold/30 bg-ymi-dark-3 flex items-center justify-center mx-auto mb-4">
                    <span className="font-sans text-ymi-gold font-bold text-sm">{step.num}</span>
                  </div>
                  <h3 className="font-sans text-white font-bold text-base mb-3">{step.title}</h3>
                  <p className="font-sans text-ymi-muted text-sm leading-relaxed">{step.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stewardship */}
      <section className="bg-ymi-light py-24 md:py-32">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <ScrollReveal><SectionLabel>Stewardship</SectionLabel></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-ymi-dark mt-4 mb-6">Community Impact, Not Corporate Profit.</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <p className="font-sans text-ymi-dark-2/80 text-lg leading-relaxed mb-12">
              Every donation, contribution circle allocation, and program fee is stewarded with care. YMI operates on a community impact model where resources are directed toward the programs, people, and partnerships that create the most measurable good. Transparency and accountability are at the core of everything we do.
            </p>
          </ScrollReveal>
          <div className="grid grid-cols-3 gap-6">
            {[
              { num: "100%", label: "Mission-Aligned Spending" },
              { num: "Every Dollar", label: "Tracked and Reported" },
              { num: "Annual", label: "Impact Reports Published" },
            ].map((stat, i) => (
              <ScrollReveal key={stat.label} delay={i * 0.1}>
                <div className="bg-ymi-dark-3 rounded-lg p-6">
                  <p className="font-serif text-ymi-gold text-3xl font-bold mb-2">{stat.num}</p>
                  <p className="font-sans text-white/60 text-xs uppercase tracking-wider">{stat.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ymi-dark py-24 md:py-28 border-l-4 border-ymi-gold relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-ymi-gold/5 to-transparent" />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <ScrollReveal>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">Ready to Get Connected?</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="font-sans text-ymi-muted text-lg mb-8">Whether you want to volunteer, partner, donate, or access resources, there is a place for you in the YMI ecosystem.</p>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/get-connected"><GoldButton>Get Connected</GoldButton></Link>
              <Link to="/partner"><GoldButton variant="outline">Partner With Us</GoldButton></Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}