import { useState, useEffect } from "react";
import { MapPin, Tag, UtensilsCrossed, Car, Home, DollarSign, Sprout, Globe, HeartPulse, Network, Eye, Building, BarChart3 } from "lucide-react";
import Navbar from "../components/ymi/Navbar";
import Footer from "../components/ymi/Footer";
import ScrollReveal from "../components/ymi/ScrollReveal";
import SectionLabel from "../components/ymi/SectionLabel";
import GoldButton from "../components/ymi/GoldButton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const partnerTypes = [
  { icon: MapPin, title: "Local Partner", desc: "Join our network as a local business or service provider offering resources to community members." },
  { icon: Tag, title: "Discount Partner", desc: "Offer special pricing or discounts to YMI community members, seniors, and veterans." },
  { icon: UtensilsCrossed, title: "Restaurant Voucher Partner", desc: "Participate in our meal voucher program by accepting YMI-funded vouchers at your establishment." },
  { icon: Car, title: "Transportation Partner", desc: "Provide discounted or accessible transportation services to community members in need." },
  { icon: Home, title: "Housing Partner", desc: "Collaborate on transitional housing, relocation support, or community housing initiatives." },
  { icon: DollarSign, title: "Funding Partner", desc: "Support YMI programs and initiatives through financial partnership and sponsorship." },
  { icon: Sprout, title: "Agriculture Partner", desc: "Partner on sustainable growing initiatives, food distribution, and agricultural education." },
  { icon: Globe, title: "International Partner", desc: "Collaborate on cross-border programs, missions, and international community support." },
  { icon: HeartPulse, title: "Wellness Partner", desc: "Provide health, wellness, and recovery services to individuals and families in our network." },
];

const benefits = [
  { icon: Network, title: "Network Access", desc: "Connect with a growing ecosystem of branches, partners, and community members." },
  { icon: Eye, title: "Community Visibility", desc: "Your organization is featured across YMI platforms, events, and communications." },
  { icon: Building, title: "Mission Alignment", desc: "Partner with an established 508(c)(1)(A) organization with 18 years of community impact." },
  { icon: BarChart3, title: "Shared Impact", desc: "Every partnership creates measurable community benefit tracked through our impact reporting." },
];

const partnerTypeOptions = partnerTypes.map((p) => p.title);

export default function Partner() {
  useEffect(() => { document.title = "Partner With Us | Yasharahla Ministries Inc."; }, []);
  const [submitted, setSubmitted] = useState(false);

  const inputClass = "w-full px-4 py-3.5 bg-white border border-black/10 rounded-sm text-ymi-dark font-sans text-sm placeholder:text-ymi-muted/60 focus:outline-none focus:border-ymi-gold/50 transition-colors";

  return (
    <div className="min-h-screen bg-ymi-dark font-sans">
      <Navbar />

      {/* Hero */}
      <section className="bg-ymi-dark py-32 md:py-44 pt-40 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <ScrollReveal><SectionLabel>Partner With Us</SectionLabel></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mt-4 mb-6">Build With Us.</h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="font-sans text-ymi-muted text-lg leading-relaxed max-w-2xl mx-auto">Whether you are a local business, nonprofit, service provider, or community organization, there is a place for you in the YMI ecosystem. Partnerships are how we grow our impact.</p>
          </ScrollReveal>
        </div>
      </section>

      {/* Partner Types */}
      <section className="bg-ymi-light py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <ScrollReveal><SectionLabel>Partnership Opportunities</SectionLabel></ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-ymi-dark">Ways to Partner.</h2>
            </ScrollReveal>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {partnerTypes.map((pt, i) => {
              const Icon = pt.icon;
              return (
                <ScrollReveal key={pt.title} delay={i * 0.06}>
                  <div className="bg-white rounded-lg p-8 border border-black/5 hover:shadow-lg hover:border-ymi-gold/20 transition-all duration-500 h-full">
                    <div className="w-12 h-12 rounded-full bg-ymi-gold/10 flex items-center justify-center mb-5">
                      <Icon className="w-5 h-5 text-ymi-gold" />
                    </div>
                    <h3 className="font-sans font-bold text-ymi-dark text-lg mb-3">{pt.title}</h3>
                    <p className="font-sans text-ymi-dark-2/60 text-sm leading-relaxed">{pt.desc}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Partner */}
      <section className="bg-ymi-dark py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <ScrollReveal><SectionLabel>Why Partner</SectionLabel></ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-white">What You Get.</h2>
            </ScrollReveal>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b, i) => {
              const Icon = b.icon;
              return (
                <ScrollReveal key={b.title} delay={i * 0.1}>
                  <div className="bg-ymi-dark-3 border border-white/5 rounded-lg p-8 hover:border-ymi-gold/20 transition-all duration-500 h-full text-center">
                    <div className="w-12 h-12 rounded-full bg-ymi-gold/10 flex items-center justify-center mx-auto mb-5">
                      <Icon className="w-5 h-5 text-ymi-gold" />
                    </div>
                    <h3 className="font-sans font-bold text-white text-lg mb-3">{b.title}</h3>
                    <p className="font-sans text-ymi-muted text-sm leading-relaxed">{b.desc}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="bg-ymi-light py-24 md:py-32">
        <div className="max-w-2xl mx-auto px-6">
          <div className="text-center mb-12">
            <ScrollReveal><SectionLabel>Apply Now</SectionLabel></ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-ymi-dark mt-4 mb-4">Partner Application.</h2>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <p className="font-sans text-ymi-dark-2/70 text-lg">Fill out the form below and our partnership team will review your application and follow up within 5 business days.</p>
            </ScrollReveal>
          </div>
          <ScrollReveal delay={0.2}>
            {submitted ? (
              <div className="text-center py-12"><p className="font-serif text-ymi-gold text-2xl mb-3">Thank You.</p><p className="font-sans text-ymi-dark-2/70">Your submission has been received. Our team will follow up shortly.</p></div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-4">
                {[
                  { ph: "Organization Name" }, { ph: "Contact Name" }, { ph: "Email Address", t: "email" },
                  { ph: "Phone Number", t: "tel" }, { ph: "Website (optional)" }, { ph: "City, State" },
                ].map(({ ph, t }) => (
                  <input key={ph} type={t || "text"} placeholder={ph} className={inputClass} />
                ))}
                <Select>
                  <SelectTrigger className="w-full h-auto px-4 py-3.5 bg-white border-black/10 text-ymi-dark font-sans text-sm rounded-sm">
                    <SelectValue placeholder="Partnership Type" />
                  </SelectTrigger>
                  <SelectContent>
                    {partnerTypeOptions.map((o) => <SelectItem key={o} value={o} className="font-sans text-sm">{o}</SelectItem>)}
                  </SelectContent>
                </Select>
                <textarea placeholder="Tell us about your organization and how you would like to partner with YMI." rows={4} className={`${inputClass} resize-none`} />
                <textarea placeholder="What resources, services, or support can your organization offer?" rows={4} className={`${inputClass} resize-none`} />
                <label className="flex items-start gap-3 cursor-pointer">
                  <input type="checkbox" required className="mt-1 accent-ymi-gold" />
                  <span className="font-sans text-ymi-dark-2/70 text-sm leading-relaxed">I understand that submitting this application does not guarantee partnership. All applications are reviewed by YMI administration.</span>
                </label>
                <GoldButton>Submit Application</GoldButton>
              </form>
            )}
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}