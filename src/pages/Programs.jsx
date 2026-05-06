import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { UtensilsCrossed, Car, Users, Home, BookOpen, Leaf, Heart, Ticket } from "lucide-react";
import Navbar from "../components/ymi/Navbar";
import Footer from "../components/ymi/Footer";
import ScrollReveal from "../components/ymi/ScrollReveal";
import SectionLabel from "../components/ymi/SectionLabel";
import GoldButton from "../components/ymi/GoldButton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const programs = [
  { icon: UtensilsCrossed, title: "Food Insecurity Programs", desc: "YMI addresses food insecurity through community gardens, produce distribution networks, partner restaurant vouchers, and direct food support programs. Through partnerships with local growers and food service providers, we work to ensure that no family in our network goes without access to nutritious meals.", dark: false },
  { icon: Car, title: "Senior & Veteran Transportation Support", desc: "Through partner transportation networks, YMI provides discounted and accessible transportation options for seniors and veterans. These programs help ensure that age or service-related limitations do not prevent community members from accessing essential services, medical appointments, or social connections.", dark: true },
  { icon: Users, title: "Youth & Family Development", desc: "YMI invests in the next generation through mentoring programs, educational support, family counseling referrals, and youth leadership development. These programs are designed to strengthen family bonds, build confidence in young people, and create pathways to opportunity.", dark: false },
  { icon: Home, title: "Housing & Restoration", desc: "Through SowJoyner Branch Alliance and partner organizations, YMI connects individuals and families with transitional housing support, restoration pathways, and long-term housing solutions. The goal is stable, safe, and dignified living for every person in our network.", dark: true },
  { icon: BookOpen, title: "Financial Literacy & Stewardship", desc: "YMI equips community members with practical financial education covering budgeting, saving, investing, debt management, and community-minded stewardship. These programs are delivered through workshops, downloadable guides, and one-on-one mentoring connections.", dark: false },
  { icon: Leaf, title: "Agriculture & Food Education", desc: "Through Mind Your Greens and partner agriculture networks, YMI provides training and resources for sustainable growing, herbal education, food preservation, and food sovereignty. These programs empower individuals and communities to take control of their food systems.", dark: true },
  { icon: Heart, title: "Elder Empowerment", desc: "YMI supports elders in our community through dedicated programs focused on wellness, social connection, resource access, and dignity-centered care. Elder empowerment is a core pillar of our intergenerational approach to community building.", dark: false },
  { icon: Ticket, title: "Restaurant & Local Service Voucher Programs", desc: "Through partnerships with local restaurants and service providers, YMI distributes vouchers that give community members access to meals, services, and essential goods at discounted or no cost. These vouchers are funded through donations and partner commitments.", dark: true },
];

const yuniFeatures = [
  { title: "Training Programs", desc: "Youth fighter development, amateur and advanced training, family training experiences, and partnerships with elite gyms in Bangkok and Phuket." },
  { title: "Travel & Experience Packages", desc: "Training camps from 1 to 4 weeks, family travel packages, cultural excursions, wellness and recovery add-ons, and custom itineraries." },
  { title: "Relocation & Long-Term Stay", desc: "Short-term housing, long-term relocation guidance, visa and stay education (non-legal guidance), and lifestyle integration support." },
  { title: "Partner Gyms & Trainers", desc: "Vetted training facilities and certified trainers in Bangkok and Phuket with profiles, specializations, and availability." },
];

const parentInfo = [
  { title: "Safety", desc: "All training facilities are vetted and supervised." },
  { title: "Structure", desc: "Programs follow clear daily schedules and guidelines." },
  { title: "Expectations", desc: "Physical and behavioral standards are communicated upfront." },
  { title: "FAQs", desc: "Common questions answered before you commit." },
];

const programOptions = ["Food Insecurity Programs", "Senior & Veteran Transportation", "Youth & Family Development", "Housing & Restoration", "Financial Literacy", "Agriculture & Food Education", "Elder Empowerment", "YuNI Thai", "Other"];
// YuNI Thai is already included above

export default function Programs() {
  useEffect(() => { document.title = "Programs & Initiatives | Yasharahla Ministries Inc."; }, []);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", program: "", message: "" });

  const handleSubmit = (e) => { e.preventDefault(); setSubmitted(true); };

  return (
    <div className="min-h-screen bg-ymi-dark font-sans">
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=1600&q=80')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-black/45" />
        <div className="relative z-10 text-center max-w-3xl mx-auto px-6">
          <ScrollReveal><SectionLabel>Programs & Initiatives</SectionLabel></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mt-4 mb-6">Serving Communities at Every Level.</h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="font-sans text-white/70 text-lg max-w-2xl mx-auto leading-relaxed">From food access and transportation support to youth development and international training programs, YMI initiatives address real needs through trusted partnerships.</p>
          </ScrollReveal>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="bg-ymi-light py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <ScrollReveal><SectionLabel>Our Programs</SectionLabel></ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-ymi-dark">Programs That Make a Difference.</h2>
            </ScrollReveal>
          </div>
          <div className="space-y-4">
            {programs.map((prog, i) => {
              const Icon = prog.icon;
              return (
                <ScrollReveal key={prog.title} delay={i * 0.06}>
                  <div className={`rounded-xl p-8 flex gap-6 items-start border ${prog.dark ? "bg-ymi-dark-3 border-white/5" : "bg-white border-black/5"}`}>
                    <div className={`w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 ${prog.dark ? "bg-ymi-gold/10" : "bg-ymi-gold/10"}`}>
                      <Icon className="w-6 h-6 text-ymi-gold" />
                    </div>
                    <div>
                      <h3 className={`font-sans font-bold text-xl mb-3 ${prog.dark ? "text-white" : "text-ymi-dark"}`}>{prog.title}</h3>
                      <p className={`font-sans text-sm leading-relaxed ${prog.dark ? "text-ymi-muted" : "text-ymi-dark-2/70"}`}>{prog.desc}</p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* YuNI Thai Featured */}
      <section className="relative py-32 md:py-44 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://media.base44.com/images/public/69f8110de65b02bc73fdf885/7f536abd2_generated_69b3034b.png')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal><SectionLabel>Featured Program</SectionLabel></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-serif text-5xl md:text-7xl font-bold text-white mb-2 mt-4">YuNI Thai.</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <p className="font-serif italic text-ymi-gold text-2xl mb-6">Train. Travel. Transform.</p>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="font-sans text-white/80 text-lg max-w-2xl leading-relaxed mb-10">Through YuNI Thai, YMI connects families and youth with elite Muay Thai training, cultural experiences, and international development opportunities in Thailand. This program bridges community empowerment with global experience through structured training camps, family travel packages, wellness and recovery add-ons, and relocation guidance.</p>
          </ScrollReveal>
          <ScrollReveal delay={0.25}>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
              {yuniFeatures.map((f) => (
                <div key={f.title} className="bg-black/50 backdrop-blur-sm border border-white/10 rounded-lg p-6">
                  <h3 className="font-sans font-bold text-ymi-gold text-base mb-2">{f.title}</h3>
                  <p className="font-sans text-white/70 text-sm leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.3}>
            <div className="flex flex-wrap gap-4">
              <a href="https://calendly.com/yasharahlaministries/30min" target="_blank" rel="noopener noreferrer">
                <GoldButton>Schedule a Consultation</GoldButton>
              </a>
              <a href="https://yunithai.com" target="_blank" rel="noopener noreferrer">
                <GoldButton variant="outline">View Training Packages</GoldButton>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Parent Info */}
      <section className="bg-ymi-light py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <ScrollReveal><SectionLabel>For Parents & Guardians</SectionLabel></ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-ymi-dark mb-4">Your Child's Safety Is Our Priority.</h2>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <p className="font-sans text-ymi-dark-2/70 text-lg max-w-2xl mx-auto">YuNI Thai programs involving minors are structured with safety, supervision, and clear expectations at the forefront. We provide detailed information for parents and guardians before any participation.</p>
            </ScrollReveal>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {parentInfo.map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 0.1}>
                <div className="bg-white rounded-lg p-6 border border-black/5 text-center">
                  <h3 className="font-sans font-bold text-ymi-gold text-xl mb-3">{item.title}</h3>
                  <p className="font-sans text-ymi-dark-2/70 text-sm">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry Form */}
      <section className="bg-ymi-dark py-24 md:py-32">
        <div className="max-w-2xl mx-auto px-6">
          <div className="text-center mb-12">
            <ScrollReveal><SectionLabel>Get Involved</SectionLabel></ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mt-4 mb-4">Interested in a Program?</h2>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <p className="font-sans text-ymi-muted text-lg">Submit an inquiry below and our team will connect you with the right program coordinator.</p>
            </ScrollReveal>
          </div>
          <ScrollReveal delay={0.2}>
            {submitted ? (
              <div className="text-center py-12">
                <p className="font-serif text-ymi-gold text-2xl mb-3">Thank You.</p>
                <p className="font-sans text-ymi-muted">Thank you for your inquiry. Our team will follow up with you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {[
                  { placeholder: "Full Name", field: "name", type: "text" },
                  { placeholder: "Email Address", field: "email", type: "email" },
                  { placeholder: "Phone Number", field: "phone", type: "tel" },
                ].map(({ placeholder, field, type }) => (
                  <input key={field} type={type} placeholder={placeholder} value={form[field]} onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                    className="w-full px-4 py-3.5 bg-ymi-dark-3 border border-white/10 rounded-sm text-white font-sans text-sm placeholder:text-ymi-muted/40 focus:outline-none focus:border-ymi-gold/50 transition-colors" />
                ))}
                <Select onValueChange={(v) => setForm({ ...form, program: v })}>
                  <SelectTrigger className="w-full h-auto px-4 py-3.5 bg-ymi-dark-3 border-white/10 text-white font-sans text-sm rounded-sm">
                    <SelectValue placeholder="Which program are you interested in?" />
                  </SelectTrigger>
                  <SelectContent className="bg-ymi-dark-3 border-white/10">
                    {programOptions.map((opt) => (
                      <SelectItem key={opt} value={opt} className="text-white/80 font-sans text-sm focus:bg-white/5 focus:text-ymi-gold">{opt}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <textarea placeholder="Message" rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3.5 bg-ymi-dark-3 border border-white/10 rounded-sm text-white font-sans text-sm placeholder:text-ymi-muted/40 focus:outline-none focus:border-ymi-gold/50 transition-colors resize-none" />
                <GoldButton className="w-full sm:w-auto">Submit Inquiry</GoldButton>
              </form>
            )}
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}