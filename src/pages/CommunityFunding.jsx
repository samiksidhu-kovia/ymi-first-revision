import { useState, useEffect } from "react";
import Navbar from "../components/ymi/Navbar";
import Footer from "../components/ymi/Footer";
import ScrollReveal from "../components/ymi/ScrollReveal";
import SectionLabel from "../components/ymi/SectionLabel";
import GoldButton from "../components/ymi/GoldButton";

const steps = [
  { num: "01", title: "Submit a Project", desc: "Describe your community need, location, funding goal, timeline, and budget breakdown." },
  { num: "02", title: "Admin Review", desc: "YMI reviews every submission for alignment with our mission, feasibility, and community impact potential." },
  { num: "03", title: "Campaign Goes Live", desc: "Approved projects are published on our platform where donors and partners can contribute." },
  { num: "04", title: "Impact Delivered", desc: "Funds are distributed, projects are completed, and impact is reported back to donors and the community." },
];

const campaigns = [
  { name: "Community Garden — Atlanta, GA", pct: 67, raised: 3350, goal: 5000, img: "https://media.base44.com/images/public/69f8110de65b02bc73fdf885/3bd769818_generated_a7237836.png" },
  { name: "Youth Center Renovation — Houston, TX", pct: 45, raised: 2250, goal: 5000, img: "https://media.base44.com/images/public/69f8110de65b02bc73fdf885/c48beb1c8_generated_583a0680.png" },
  { name: "Emergency Food Drive — Chicago, IL", pct: 89, raised: 4450, goal: 5000, img: "https://media.base44.com/images/public/69f8110de65b02bc73fdf885/ca03e1623_generated_08778da9.png" },
];

const stats = [
  { num: "XX", label: "Total Raised" },
  { num: "XX", label: "Projects Funded" },
  { num: "XX", label: "Communities Reached" },
  { num: "XX", label: "Services Vouchered" },
  { num: "XX", label: "Local Partners Activated" },
];

const inputLight = "w-full px-4 py-3.5 bg-white border border-black/10 rounded-sm text-ymi-dark font-sans text-sm placeholder:text-ymi-muted/60 focus:outline-none focus:border-ymi-gold/50 transition-colors";

export default function CommunityFunding() {
  useEffect(() => { document.title = "Community Funding | Yasharahla Ministries Inc."; }, []);
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen bg-ymi-dark font-sans">
      <Navbar />

      {/* Hero */}
      <section className="bg-ymi-dark py-32 md:py-44 pt-40 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <ScrollReveal><SectionLabel>Community Funding</SectionLabel></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mt-4 mb-6">Fund What Matters Locally.</h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="font-sans text-ymi-muted text-lg leading-relaxed">Submit community projects, fund local initiatives, and support emergency relief campaigns across our network.</p>
          </ScrollReveal>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-ymi-light py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <ScrollReveal><SectionLabel>How It Works</SectionLabel></ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-ymi-dark">From Idea to Impact.</h2>
            </ScrollReveal>
          </div>
          <div className="grid md:grid-cols-4 gap-6 relative">
            <div className="hidden md:block absolute top-16 left-[15%] right-[15%] h-px bg-gradient-to-r from-transparent via-ymi-gold/30 to-transparent" />
            {steps.map((step, i) => (
              <ScrollReveal key={step.num} delay={i * 0.1}>
                <div className="text-center p-6">
                  <div className="w-14 h-14 rounded-full border border-ymi-gold/30 bg-ymi-dark-3 flex items-center justify-center mx-auto mb-4">
                    <span className="font-sans text-ymi-gold font-bold text-sm">{step.num}</span>
                  </div>
                  <h3 className="font-sans font-bold text-ymi-dark text-lg mb-3">{step.title}</h3>
                  <p className="font-sans text-ymi-dark-2/60 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Campaigns */}
      <section className="bg-ymi-dark py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <ScrollReveal><SectionLabel>Featured Campaigns</SectionLabel></ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-white">Active Projects.</h2>
            </ScrollReveal>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {campaigns.map((c, i) => (
              <ScrollReveal key={c.name} delay={i * 0.1}>
                <div className="bg-ymi-dark-3 rounded-xl overflow-hidden border border-white/5 hover:border-ymi-gold/20 transition-all duration-500">
                  <div className="aspect-[3/2] overflow-hidden">
                    <img src={c.img} alt={c.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                  </div>
                  <div className="p-6">
                    <h3 className="font-sans font-bold text-white text-base mb-4">{c.name}</h3>
                    <div className="mb-2 flex justify-between">
                      <span className="font-sans text-ymi-muted text-xs">{c.pct}% funded</span>
                      <span className="font-sans text-ymi-gold text-xs font-semibold">${c.raised.toLocaleString()} raised</span>
                    </div>
                    <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden mb-5">
                      <div className="h-full bg-ymi-gold rounded-full" style={{ width: `${c.pct}%` }} />
                    </div>
                    <GoldButton className="w-full text-xs py-2.5">Support This Project</GoldButton>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal delay={0.3}>
            <div className="text-center mt-10">
              <a href="#" className="text-ymi-gold font-sans text-sm hover:underline">View All Campaigns →</a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Submit Form */}
      <section className="bg-ymi-light py-24 md:py-32">
        <div className="max-w-2xl mx-auto px-6">
          <div className="text-center mb-12">
            <ScrollReveal><SectionLabel>Submit a Project</SectionLabel></ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-ymi-dark mt-4 mb-4">Have a Community Need?</h2>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <p className="font-sans text-ymi-dark-2/70 text-lg">Submit your project for review. All submissions are evaluated by YMI administration for mission alignment and feasibility.</p>
            </ScrollReveal>
          </div>
          <ScrollReveal delay={0.2}>
            {submitted ? (
              <div className="text-center py-12"><p className="font-serif text-ymi-gold text-2xl mb-3">Thank You.</p><p className="font-sans text-ymi-dark-2/70">Your submission has been received. Our team will follow up shortly.</p></div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-4">
                {["Project Name", "Your Name", "Email Address", "Phone Number", "Project Location (City, State, Country)", "Estimated Timeline"].map((ph, i) => (
                  <input key={ph} type={i === 2 ? "email" : i === 3 ? "tel" : "text"} placeholder={ph} className={inputLight} />
                ))}
                <textarea placeholder="Describe the Community Need" rows={4} className={`${inputLight} resize-none`} />
                <input type="number" placeholder="Funding Goal ($)" className={inputLight} />
                <textarea placeholder="Budget Breakdown (how funds will be used)" rows={4} className={`${inputLight} resize-none`} />
                <label className="flex items-start gap-3 cursor-pointer">
                  <input type="checkbox" required className="mt-1 accent-ymi-gold" />
                  <span className="font-sans text-ymi-dark-2/70 text-sm leading-relaxed">I understand that project submission does not guarantee approval or funding. All projects require administrative review.</span>
                </label>
                <GoldButton className="w-full sm:w-auto">Submit Project</GoldButton>
              </form>
            )}
          </ScrollReveal>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="bg-ymi-dark py-24 md:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <ScrollReveal><SectionLabel>Our Impact</SectionLabel></ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-white">Community Funding by the Numbers.</h2>
            </ScrollReveal>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {stats.map((s, i) => (
              <ScrollReveal key={s.label} delay={i * 0.08}>
                <div className="text-center">
                  <p className="font-serif text-ymi-gold text-5xl font-bold mb-2">{s.num}</p>
                  <p className="font-sans text-white/60 text-xs uppercase tracking-wider">{s.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal delay={0.4}>
            <p className="text-center mt-10 font-sans text-ymi-muted/50 text-xs">Impact numbers are updated periodically. Check back for the latest data.</p>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}