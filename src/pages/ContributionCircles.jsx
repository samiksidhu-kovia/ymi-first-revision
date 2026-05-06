import { useState, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import Navbar from "../components/ymi/Navbar";
import Footer from "../components/ymi/Footer";
import ScrollReveal from "../components/ymi/ScrollReveal";
import SectionLabel from "../components/ymi/SectionLabel";
import GoldButton from "../components/ymi/GoldButton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const timelineSteps = [
  { title: "Join or Form a Circle", desc: "Find an existing circle that matches your goals, or apply to organize a new one." },
  { title: "Fixed Contribution Amount", desc: "Every participant contributes the same fixed amount. No surprises, no variable asks." },
  { title: "Fixed Number of Participants", desc: "Each circle has a set number of members determined before the circle begins." },
  { title: "Fixed Contribution Schedule", desc: "Contributions are made on a regular schedule (weekly, bi-weekly, or monthly) agreed upon before the circle starts." },
  { title: "Transparent Distribution Order", desc: "The order in which participants receive their distribution is set and visible to all members before the circle begins." },
  { title: "Yasha Motion Portion", desc: "A portion of each cycle is allocated to community impact. Participants may choose the impact category or allow YMI to select it." },
  { title: "Community Impact Allocation", desc: "The Yasha Motion portion must benefit another person, project, program, or community need. It cannot be directed back to the participant's own project or personal benefit." },
];

const circleTypes = [
  { title: "Family Support Circle", desc: "Designed for families pooling resources to support each other through major expenses, milestones, or needs." },
  { title: "Business Builder Circle", desc: "Entrepreneurs and small business owners contributing toward business growth and development goals." },
  { title: "Emergency Relief Circle", desc: "Rapid-response circles formed to support members facing unexpected emergencies or crises." },
  { title: "Agriculture / Food Access Circle", desc: "Members contributing toward community food programs, garden projects, and sustainable agriculture." },
  { title: "Housing Support Circle", desc: "Circles focused on supporting members with housing deposits, moving costs, or transitional housing needs." },
  { title: "International Outreach Circle", desc: "Members contributing toward international community projects, missions, and cross-border support." },
];

const yashacards = [
  { title: "Participant Chooses", desc: "Participants may select the impact category where their Yasha Motion portion is directed." },
  { title: "YMI Selects", desc: "Alternatively, participants may allow YMI to choose the most impactful allocation for their contribution." },
  { title: "No Self-Dealing", desc: "The Yasha Motion portion must support another person, project, or community need. It may not be directed back to the participant's own project, business, payout, or personal benefit." },
];

const faqs = [
  { q: "What is a Contribution Circle?", a: "A Contribution Circle is a community-based mutual support group where a fixed number of participants contribute a fixed amount on a regular schedule. Funds rotate to one member at a time. It is inspired by the sou-sou and ROSCA traditions." },
  { q: "Is this an investment?", a: "No. Contribution Circles are not investments, loans, securities, or guaranteed return programs. They are voluntary community support groups." },
  { q: "Are returns guaranteed?", a: "No. There are no guaranteed returns, profits, or financial gains. The funds you receive are the pooled contributions of other members in your circle, distributed according to the agreed schedule." },
  { q: "How is the distribution order determined?", a: "The distribution order is set and agreed upon by all participants before the circle begins. The method (rotating, lottery, or need-based) is determined by the circle organizer and approved by YMI administration." },
  { q: "What is Yasha Motion?", a: "Yasha Motion is the mission portion of each contribution cycle. It is directed toward community impact projects and cannot benefit the contributing participant directly." },
  { q: "Can I direct my Yasha Motion to my own project?", a: "No. The Yasha Motion portion must support another person, project, program, or community need. Self-dealing is not permitted." },
  { q: "Do I need approval to join or start a circle?", a: "Yes. All circle participation and all new circles require administrative review and approval before activation." },
  { q: "Can I leave a circle after it starts?", a: "Circle terms are fixed before the circle begins. Early withdrawal policies are outlined in the participant agreement. Contact YMI administration for specific questions." },
];

const DISCLAIMER = "I understand that Contribution Circles are not investments, loans, or securities. No returns are promised or guaranteed. Participation is voluntary. All terms are fixed before any circle begins. All circles require administrative approval before payments or distributions are enabled. By participating, I agree to the full participant agreement and acknowledge that YMI does not guarantee any financial outcome.";
const circleTypeOptions = ["Family Support", "Business Builder", "Emergency Relief", "Agriculture / Food Access", "Housing Support", "International Outreach"];

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-black/10">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between py-5 text-left gap-4">
        <span className="font-sans font-semibold text-ymi-dark text-base">{q}</span>
        <span className={`text-ymi-gold font-bold text-xl transition-transform ${open ? "rotate-45" : ""}`}>+</span>
      </button>
      {open && <p className="font-sans text-ymi-dark-2/70 text-sm leading-relaxed pb-5">{a}</p>}
    </div>
  );
}

export default function ContributionCircles() {
  useEffect(() => { document.title = "Contribution Circles | Yasharahla Ministries Inc."; }, []);
  const [joinSubmitted, setJoinSubmitted] = useState(false);
  const [startSubmitted, setStartSubmitted] = useState(false);

  const inputClass = "w-full px-4 py-3.5 bg-ymi-dark-3 border border-white/10 rounded-sm text-white font-sans text-sm placeholder:text-ymi-muted/40 focus:outline-none focus:border-ymi-gold/50 transition-colors";
  const inputLightClass = "w-full px-4 py-3.5 bg-white border border-black/10 rounded-sm text-ymi-dark font-sans text-sm placeholder:text-ymi-muted/60 focus:outline-none focus:border-ymi-gold/50 transition-colors";

  return (
    <div className="min-h-screen bg-ymi-dark font-sans">
      <Navbar />

      {/* Hero */}
      <section className="bg-ymi-dark py-32 md:py-44 pt-40 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <ScrollReveal><SectionLabel>Contribution Circles</SectionLabel></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mt-4 mb-6">Community-Powered Support.</h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="font-sans text-ymi-muted text-lg leading-relaxed">Inspired by the sou-sou tradition, Contribution Circles bring together small groups who contribute fixed amounts on a set schedule. Funds rotate to each participant while a portion flows into community impact.</p>
          </ScrollReveal>
        </div>
      </section>

      {/* What Are They */}
      <section className="bg-ymi-light py-24 md:py-32">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <ScrollReveal><SectionLabel>What Are Contribution Circles?</SectionLabel></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-ymi-dark mt-4 mb-6">A Modern Take on a Timeless Tradition.</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="font-sans text-ymi-dark-2/80 text-lg leading-relaxed">Contribution Circles are community-based mutual support groups rooted in the ROSCA (Rotating Savings and Credit Association) and sou-sou traditions practiced around the world. In a Contribution Circle, a fixed number of participants each contribute a fixed amount on a set schedule. The collected funds rotate to one participant at a time until every member has received their distribution. A portion of each cycle, called the Yasha Motion, is directed toward community impact projects.</p>
          </ScrollReveal>
        </div>
      </section>

      {/* How It Works - Timeline */}
      <section className="bg-ymi-dark py-24 md:py-32">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-14">
            <ScrollReveal><SectionLabel>How It Works</SectionLabel></ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mt-4">Simple, Transparent, Community-Driven.</h2>
            </ScrollReveal>
          </div>
          <div className="relative pl-8 border-l border-ymi-gold/20 space-y-8">
            {timelineSteps.map((step, i) => (
              <ScrollReveal key={step.title} delay={i * 0.08}>
                <div className="relative">
                  <div className="absolute -left-[2.85rem] top-0 w-8 h-8 rounded-full bg-ymi-dark-3 border border-ymi-gold/40 flex items-center justify-center">
                    <span className="font-sans text-ymi-gold text-xs font-bold">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="font-sans font-bold text-white text-lg mb-2">{step.title}</h3>
                  <p className="font-sans text-ymi-muted text-sm leading-relaxed">{step.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Circle Types */}
      <section className="bg-ymi-light py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <ScrollReveal><SectionLabel>Circle Types</SectionLabel></ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-ymi-dark">Find the Right Circle for You.</h2>
            </ScrollReveal>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {circleTypes.map((c, i) => (
              <ScrollReveal key={c.title} delay={i * 0.08}>
                <div className="bg-ymi-dark-3 border-l-4 border-ymi-gold rounded-lg p-8 h-full hover:border-l-ymi-gold/80 transition-all duration-300">
                  <h3 className="font-sans font-bold text-white text-xl mb-3">{c.title}</h3>
                  <p className="font-sans text-ymi-muted text-sm leading-relaxed">{c.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Yasha Motion */}
      <section className="bg-ymi-dark py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <ScrollReveal><SectionLabel>Yasha Motion</SectionLabel></ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mt-4 mb-6">Every Circle Gives Back.</h2>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <p className="font-sans text-ymi-muted text-lg max-w-2xl mx-auto">Each Contribution Circle includes a mission portion called Yasha Motion (or YMotion). This portion is directed toward community impact and cannot benefit the contributing participant directly.</p>
            </ScrollReveal>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {yashacards.map((card, i) => (
              <ScrollReveal key={card.title} delay={i * 0.1}>
                <div className="bg-ymi-dark-3 border border-white/5 rounded-lg p-8 hover:border-ymi-gold/20 transition-all h-full">
                  <h3 className="font-sans font-bold text-ymi-gold text-xl mb-3">{card.title}</h3>
                  <p className="font-sans text-ymi-muted text-sm leading-relaxed">{card.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Join Form */}
      <section className="bg-ymi-light py-24 md:py-32">
        <div className="max-w-2xl mx-auto px-6">
          <div className="text-center mb-12">
            <ScrollReveal><SectionLabel>Join a Circle</SectionLabel></ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-ymi-dark mt-4 mb-4">Ready to Join?</h2>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <p className="font-sans text-ymi-dark-2/70 text-lg">Fill out the form below to express interest in joining an existing Contribution Circle. All applications are reviewed by an administrator before participation is confirmed.</p>
            </ScrollReveal>
          </div>
          <ScrollReveal delay={0.2}>
            {joinSubmitted ? (
              <div className="text-center py-12"><p className="font-serif text-ymi-gold text-2xl mb-3">Thank You.</p><p className="font-sans text-ymi-dark-2/70">Thank you for your application. All applications are reviewed by an administrator before participation is confirmed. We will be in touch.</p></div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setJoinSubmitted(true); }} className="space-y-4">
                {["Full Name", "Email Address", "Phone Number"].map((ph, idx) => (
                  <input key={ph} type={idx === 1 ? "email" : idx === 2 ? "tel" : "text"} placeholder={ph} className={inputLightClass} />
                ))}
                {[
                  { placeholder: "Preferred Circle Type", options: circleTypeOptions },
                  { placeholder: "Preferred Contribution Frequency", options: ["Weekly", "Bi-Weekly", "Monthly"] },
                ].map(({ placeholder, options }) => (
                  <Select key={placeholder}>
                    <SelectTrigger className="w-full h-auto px-4 py-3.5 bg-white border-black/10 text-ymi-dark font-sans text-sm rounded-sm">
                      <SelectValue placeholder={placeholder} />
                    </SelectTrigger>
                    <SelectContent>
                      {options.map((o) => <SelectItem key={o} value={o} className="font-sans text-sm">{o}</SelectItem>)}
                    </SelectContent>
                  </Select>
                ))}
                <textarea placeholder="Why do you want to join a Contribution Circle?" rows={4} className={`${inputLightClass} resize-none`} />
                <label className="flex items-start gap-3 cursor-pointer">
                  <input type="checkbox" required className="mt-1 accent-ymi-gold" />
                  <span className="font-sans text-ymi-dark-2/70 text-sm leading-relaxed">{DISCLAIMER}</span>
                </label>
                <GoldButton className="w-full sm:w-auto">Submit Application</GoldButton>
              </form>
            )}
          </ScrollReveal>
        </div>
      </section>

      {/* Start Form */}
      <section className="bg-ymi-dark py-24 md:py-32">
        <div className="max-w-2xl mx-auto px-6">
          <div className="text-center mb-12">
            <ScrollReveal><SectionLabel>Start a Circle</SectionLabel></ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mt-4 mb-4">Organize a New Circle.</h2>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <p className="font-sans text-ymi-muted text-lg">Want to start your own Contribution Circle? Submit an organizer application below. All new circles require admin review and approval before going live.</p>
            </ScrollReveal>
          </div>
          <ScrollReveal delay={0.2}>
            {startSubmitted ? (
              <div className="text-center py-12"><p className="font-serif text-ymi-gold text-2xl mb-3">Thank You.</p><p className="font-sans text-ymi-muted">Thank you for your organizer application. All new circles require admin review and approval. We will follow up within 5 business days.</p></div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setStartSubmitted(true); }} className="space-y-4">
                {["Full Name", "Email Address", "Phone Number", "Proposed Circle Name"].map((ph, idx) => (
                  <input key={ph} type={idx === 1 ? "email" : idx === 2 ? "tel" : "text"} placeholder={ph} className={inputClass} />
                ))}
                {[
                  { placeholder: "Circle Type", options: circleTypeOptions },
                  { placeholder: "Contribution Schedule", options: ["Weekly", "Bi-Weekly", "Monthly"] },
                  { placeholder: "Proposed Distribution Method", options: ["Rotating (fixed order)", "Lottery (random each cycle)", "Need-Based (admin discretion)"] },
                ].map(({ placeholder, options }) => (
                  <Select key={placeholder}>
                    <SelectTrigger className="w-full h-auto px-4 py-3.5 bg-ymi-dark-3 border-white/10 text-white font-sans text-sm rounded-sm">
                      <SelectValue placeholder={placeholder} />
                    </SelectTrigger>
                    <SelectContent className="bg-ymi-dark-3 border-white/10">
                      {options.map((o) => <SelectItem key={o} value={o} className="text-white/80 font-sans text-sm focus:bg-white/5 focus:text-ymi-gold">{o}</SelectItem>)}
                    </SelectContent>
                  </Select>
                ))}
                <input type="number" placeholder="Number of Participants" className={inputClass} />
                <input type="text" placeholder="Contribution Amount Per Participant" className={inputClass} />
                <textarea placeholder="Purpose of This Circle" rows={4} className={`${inputClass} resize-none`} />
                <label className="flex items-start gap-3 cursor-pointer">
                  <input type="checkbox" required className="mt-1 accent-ymi-gold" />
                  <span className="font-sans text-ymi-muted text-sm leading-relaxed">{DISCLAIMER}</span>
                </label>
                <GoldButton className="w-full sm:w-auto">Submit Organizer Application</GoldButton>
              </form>
            )}
          </ScrollReveal>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-ymi-light py-24 md:py-32">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-12">
            <ScrollReveal><SectionLabel>Frequently Asked Questions</SectionLabel></ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-ymi-dark mt-4">Common Questions About Contribution Circles.</h2>
            </ScrollReveal>
          </div>
          <ScrollReveal delay={0.2}>
            <div className="divide-y divide-black/10">
              {faqs.map((faq) => <FAQItem key={faq.q} q={faq.q} a={faq.a} />)}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Disclaimer Banner */}
      <section className="bg-ymi-dark py-16 border-t-2 border-b-2 border-ymi-gold/40">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="font-sans text-white/80 text-base leading-relaxed">
            Contribution Circles are not investments, loans, or securities. No returns are promised or guaranteed. Participation is voluntary. All terms are fixed before any circle begins. All circles require administrative approval before payments or distributions are enabled. By participating, you agree to the full participant agreement and acknowledge that YMI does not guarantee any financial outcome.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}