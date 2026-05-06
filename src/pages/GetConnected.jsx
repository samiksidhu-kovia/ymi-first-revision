import { useState, useEffect } from "react";
import { MessageCircle, UtensilsCrossed, Car, Home, Briefcase, Shield, HandHeart } from "lucide-react";
import Navbar from "../components/ymi/Navbar";
import Footer from "../components/ymi/Footer";
import ScrollReveal from "../components/ymi/ScrollReveal";
import SectionLabel from "../components/ymi/SectionLabel";
import GoldButton from "../components/ymi/GoldButton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

function SupportForm({ fields, dark, onSubmit, submitted }) {
  const base = dark
    ? "w-full px-4 py-3.5 bg-ymi-dark-3 border border-white/10 rounded-sm text-white font-sans text-sm placeholder:text-ymi-muted/40 focus:outline-none focus:border-ymi-gold/50 transition-colors"
    : "w-full px-4 py-3.5 bg-white border border-black/10 rounded-sm text-ymi-dark font-sans text-sm placeholder:text-ymi-muted/60 focus:outline-none focus:border-ymi-gold/50 transition-colors";

  if (submitted) return (
    <div className="text-center py-8">
      <p className={`font-serif text-ymi-gold text-xl mb-2`}>Thank You.</p>
      <p className={`font-sans text-sm ${dark ? "text-ymi-muted" : "text-ymi-dark-2/70"}`}>Your submission has been received. Our team will follow up shortly.</p>
    </div>
  );

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      {fields.map((f, i) => {
        if (f.type === "select") return (
          <Select key={f.placeholder}>
            <SelectTrigger className={`w-full h-auto px-4 py-3.5 ${dark ? "bg-ymi-dark-3 border-white/10 text-white" : "bg-white border-black/10 text-ymi-dark"} font-sans text-sm rounded-sm`}>
              <SelectValue placeholder={f.placeholder} />
            </SelectTrigger>
            <SelectContent className={dark ? "bg-ymi-dark-3 border-white/10" : ""}>
              {f.options.map((o) => <SelectItem key={o} value={o} className={`font-sans text-sm ${dark ? "text-white/80 focus:bg-white/5 focus:text-ymi-gold" : ""}`}>{o}</SelectItem>)}
            </SelectContent>
          </Select>
        );
        if (f.type === "textarea") return <textarea key={f.placeholder} placeholder={f.placeholder} rows={4} className={`${base} resize-none`} />;
        if (f.type === "checkbox") return (
          <label key={f.placeholder} className="flex items-start gap-3 cursor-pointer">
            <input type="checkbox" className="mt-1 accent-ymi-gold" />
            <span className={`font-sans text-sm ${dark ? "text-ymi-muted" : "text-ymi-dark-2/70"}`}>{f.placeholder}</span>
          </label>
        );
        return <input key={f.placeholder} type={f.inputType || "text"} placeholder={f.placeholder} className={base} />;
      })}
      <GoldButton>{f => "Submit Request"}</GoldButton>
    </form>
  );
}

const sections = [
  {
    icon: MessageCircle, title: "General Support", desc: "Not sure where to start? Submit a general request and our team will route you to the right person.", dark: true,
    fields: [
      { placeholder: "Name", inputType: "text" }, { placeholder: "Email", inputType: "email" }, { placeholder: "Phone", inputType: "tel" },
      { type: "textarea", placeholder: "Message" },
    ],
  },
  {
    icon: UtensilsCrossed, title: "Food Support", desc: "Need access to food resources, community garden produce, or meal vouchers? Let us know.", dark: false,
    fields: [
      { placeholder: "Name" }, { placeholder: "Email", inputType: "email" }, { placeholder: "Phone", inputType: "tel" },
      { placeholder: "City / State" }, { placeholder: "Number of Household Members", inputType: "number" },
      { type: "textarea", placeholder: "Message" },
    ],
  },
  {
    icon: Car, title: "Transportation Support", desc: "Seniors and veterans can request discounted transportation access through our partner network.", dark: true,
    fields: [
      { placeholder: "Name" }, { placeholder: "Email", inputType: "email" }, { placeholder: "Phone", inputType: "tel" },
      { placeholder: "City / State" },
      { type: "select", placeholder: "Are you a:", options: ["Senior", "Veteran", "Caregiver", "Other"] },
      { type: "textarea", placeholder: "Message" },
    ],
  },
  {
    icon: Home, title: "Housing Support", desc: "Need help with transitional housing, relocation support, or housing referrals? Submit a request.", dark: false,
    fields: [
      { placeholder: "Name" }, { placeholder: "Email", inputType: "email" }, { placeholder: "Phone", inputType: "tel" },
      { placeholder: "City / State" },
      { type: "select", placeholder: "Housing need:", options: ["Transitional Housing", "Long-Term Housing", "Relocation Assistance", "Emergency Shelter", "Other"] },
      { type: "textarea", placeholder: "Message" },
    ],
  },
  {
    icon: Briefcase, title: "Business Support", desc: "Entrepreneurs and small business owners can request introductions to branches and partners that support business development.", dark: true,
    fields: [
      { placeholder: "Name" }, { placeholder: "Email", inputType: "email" }, { placeholder: "Phone", inputType: "tel" },
      { placeholder: "Business Name" },
      { type: "select", placeholder: "Area of interest:", options: ["Payment Solutions", "Business Acquisition", "Funding Introductions", "Insurance", "Other"] },
      { type: "textarea", placeholder: "Message" },
    ],
  },
  {
    icon: Shield, title: "Family Protection", desc: "Connect with TrueCover Assurance Agency for insurance education and family or business protection options.", dark: false,
    fields: [
      { placeholder: "Name" }, { placeholder: "Email", inputType: "email" }, { placeholder: "Phone", inputType: "tel" },
      { type: "select", placeholder: "Interested in:", options: ["Family Insurance", "Business Insurance", "General Education", "Other"] },
      { type: "textarea", placeholder: "Message" },
    ],
  },
  {
    icon: HandHeart, title: "Prayer Request", desc: "Submit a prayer request and our ministry team will lift you up. All requests are kept confidential.", dark: true,
    fields: [
      { placeholder: "Name (optional)" }, { placeholder: "Email (optional)", inputType: "email" },
      { type: "textarea", placeholder: "Prayer Request" },
      { type: "checkbox", placeholder: "I would like someone to follow up with me" },
    ],
  },
];

export default function GetConnected() {
  useEffect(() => { document.title = "Get Connected | Yasharahla Ministries Inc."; }, []);
  const [submitted, setSubmitted] = useState({});

  const handleSubmit = (idx) => (e) => {
    e.preventDefault();
    setSubmitted((s) => ({ ...s, [idx]: true }));
  };

  return (
    <div className="min-h-screen bg-ymi-dark font-sans">
      <Navbar />

      {/* Hero */}
      <section className="bg-ymi-dark py-32 md:py-44 pt-40 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <ScrollReveal><SectionLabel>Get Connected</SectionLabel></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mt-4 mb-6">How Can We Help?</h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="font-sans text-ymi-muted text-lg leading-relaxed max-w-2xl mx-auto">Whatever your need, YMI is here to connect you with the right resource, branch, partner, or program. Fill out the appropriate form below and our team will follow up.</p>
          </ScrollReveal>
        </div>
      </section>

      {/* Support Sections */}
      {sections.map((section, idx) => {
        const Icon = section.icon;
        const bg = section.dark ? "bg-ymi-dark" : "bg-ymi-light";
        const isDark = section.dark;
        const inputBase = isDark
          ? "w-full px-4 py-3.5 bg-ymi-dark-3 border border-white/10 rounded-sm text-white font-sans text-sm placeholder:text-ymi-muted/40 focus:outline-none focus:border-ymi-gold/50 transition-colors"
          : "w-full px-4 py-3.5 bg-white border border-black/10 rounded-sm text-ymi-dark font-sans text-sm placeholder:text-ymi-muted/60 focus:outline-none focus:border-ymi-gold/50 transition-colors";

        return (
          <section key={section.title} className={`${bg} py-20 md:py-24`}>
            <div className="max-w-2xl mx-auto px-6">
              <ScrollReveal>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-ymi-gold/10 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-ymi-gold" />
                  </div>
                  <h2 className={`font-serif text-3xl font-bold ${isDark ? "text-white" : "text-ymi-dark"}`}>{section.title}</h2>
                </div>
                <p className={`font-sans text-sm leading-relaxed mb-8 ${isDark ? "text-ymi-muted" : "text-ymi-dark-2/70"}`}>{section.desc}</p>
              </ScrollReveal>
              <ScrollReveal delay={0.1}>
                {submitted[idx] ? (
                  <div className="text-center py-8">
                    <p className="font-serif text-ymi-gold text-xl mb-2">Thank You.</p>
                    <p className={`font-sans text-sm ${isDark ? "text-ymi-muted" : "text-ymi-dark-2/70"}`}>Your submission has been received. Our team will follow up shortly.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(idx)} className="space-y-4">
                    {section.fields.map((f, fi) => {
                      if (f.type === "select") return (
                        <Select key={fi}>
                          <SelectTrigger className={`w-full h-auto px-4 py-3.5 ${isDark ? "bg-ymi-dark-3 border-white/10 text-white" : "bg-white border-black/10 text-ymi-dark"} font-sans text-sm rounded-sm`}>
                            <SelectValue placeholder={f.placeholder} />
                          </SelectTrigger>
                          <SelectContent className={isDark ? "bg-ymi-dark-3 border-white/10" : ""}>
                            {f.options.map((o) => <SelectItem key={o} value={o} className={`font-sans text-sm ${isDark ? "text-white/80 focus:bg-white/5 focus:text-ymi-gold" : ""}`}>{o}</SelectItem>)}
                          </SelectContent>
                        </Select>
                      );
                      if (f.type === "textarea") return <textarea key={fi} placeholder={f.placeholder} rows={4} className={`${inputBase} resize-none`} />;
                      if (f.type === "checkbox") return (
                        <label key={fi} className="flex items-start gap-3 cursor-pointer">
                          <input type="checkbox" className="mt-1 accent-ymi-gold" />
                          <span className={`font-sans text-sm ${isDark ? "text-ymi-muted" : "text-ymi-dark-2/70"}`}>{f.placeholder}</span>
                        </label>
                      );
                      return <input key={fi} type={f.inputType || "text"} placeholder={f.placeholder} className={inputBase} />;
                    })}
                    <GoldButton>Submit Request</GoldButton>
                  </form>
                )}
              </ScrollReveal>
            </div>
          </section>
        );
      })}

      <Footer />
    </div>
  );
}