import { useState } from "react";
import ScrollReveal from "./ScrollReveal";
import SectionLabel from "./SectionLabel";
import GoldButton from "./GoldButton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const interestOptions = [
  "General Inquiry",
  "Volunteering",
  "Partnership",
  "Donation Questions",
  "Contribution Circles",
  "Community Funding",
  "Branch Connection",
  "YuNI Thai",
  "Prayer Request",
  "Other",
];

export default function ContactSection() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    interest: "",
    message: "",
    subscribe: false,
  });

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const inputClass =
    "w-full px-4 py-3.5 bg-ymi-dark-3 border border-white/10 rounded-sm text-white font-sans text-sm placeholder:text-ymi-muted/40 focus:outline-none focus:border-ymi-gold/50 transition-colors";

  return (
    <section id="contact" className="bg-ymi-dark-2 py-24 md:py-32">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-14">
          <ScrollReveal>
            <SectionLabel>Reach Out</SectionLabel>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">
              Connect With YMI.
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <p className="font-sans text-ymi-muted text-lg">
              Whether you are looking to connect, partner, or learn more about our network, reach out below.
            </p>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.2}>
          <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <input
                type="text"
                placeholder="First Name"
                value={form.firstName}
                onChange={(e) => handleChange("firstName", e.target.value)}
                className={inputClass}
              />
              <input
                type="text"
                placeholder="Last Name"
                value={form.lastName}
                onChange={(e) => handleChange("lastName", e.target.value)}
                className={inputClass}
              />
            </div>
            <input
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={(e) => handleChange("email", e.target.value)}
              className={inputClass}
            />
            <input
              type="tel"
              placeholder="Phone Number"
              value={form.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              className={inputClass}
            />
            <Select onValueChange={(v) => handleChange("interest", v)}>
              <SelectTrigger className="w-full h-auto px-4 py-3.5 bg-ymi-dark-3 border-white/10 text-white font-sans text-sm rounded-sm data-[placeholder]:text-ymi-muted/40">
                <SelectValue placeholder="I am interested in..." />
              </SelectTrigger>
              <SelectContent className="bg-ymi-dark-3 border-white/10">
                {interestOptions.map((opt) => (
                  <SelectItem key={opt} value={opt} className="text-white/80 font-sans text-sm focus:bg-white/5 focus:text-ymi-gold">
                    {opt}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <textarea
              placeholder="Message"
              rows={5}
              value={form.message}
              onChange={(e) => handleChange("message", e.target.value)}
              className={`${inputClass} resize-none`}
            />
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={form.subscribe}
                onChange={(e) => handleChange("subscribe", e.target.checked)}
                className="mt-1 accent-ymi-gold"
              />
              <span className="font-sans text-ymi-muted text-sm leading-relaxed">
                I would like to receive updates about our ministries and events via email.
              </span>
            </label>
            <GoldButton className="w-full sm:w-auto">Connect With Us</GoldButton>
          </form>
        </ScrollReveal>
      </div>
    </section>
  );
}