import { useState, useEffect } from "react";
import { Phone, Mail, Clock, Facebook, Instagram, Youtube } from "lucide-react";
import Navbar from "../components/ymi/Navbar";
import Footer from "../components/ymi/Footer";
import ScrollReveal from "../components/ymi/ScrollReveal";
import SectionLabel from "../components/ymi/SectionLabel";
import GoldButton from "../components/ymi/GoldButton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const interestOptions = ["General Inquiry", "Volunteering", "Partnership", "Donation Questions", "Contribution Circles", "Community Funding", "Branch Connection", "YuNI Thai", "Prayer Request", "Other"];

export default function Contact() {
  useEffect(() => { document.title = "Contact | Yasharahla Ministries Inc."; }, []);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", phone: "", interest: "", message: "", subscribe: false });

  const inputClass = "w-full px-4 py-3.5 bg-white border border-black/10 rounded-sm text-ymi-dark font-sans text-sm placeholder:text-ymi-muted/60 focus:outline-none focus:border-ymi-gold/50 transition-colors";

  return (
    <div className="min-h-screen bg-ymi-dark font-sans">
      <Navbar />

      {/* Hero */}
      <section className="bg-ymi-dark py-32 md:py-44 pt-40 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <ScrollReveal><SectionLabel>Contact</SectionLabel></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mt-4 mb-6">Get in Touch.</h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="font-sans text-ymi-muted text-lg leading-relaxed max-w-2xl mx-auto">Have a question, comment, or inquiry? Reach out below and our team will respond as soon as possible.</p>
          </ScrollReveal>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="bg-ymi-light py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-[2fr_3fr] gap-16 items-start">
            {/* Left */}
            <ScrollReveal>
              <div className="space-y-8">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <Phone className="w-5 h-5 text-ymi-gold" />
                    <h4 className="font-sans font-bold text-ymi-dark text-sm uppercase tracking-wider">Phone</h4>
                  </div>
                  <p className="font-sans text-ymi-dark-2/70 text-base">(321) 621-3969</p>
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <Mail className="w-5 h-5 text-ymi-gold" />
                    <h4 className="font-sans font-bold text-ymi-dark text-sm uppercase tracking-wider">Email</h4>
                  </div>
                  <p className="font-sans text-ymi-dark-2/70 text-base">live@yminc.org</p>
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <Clock className="w-5 h-5 text-ymi-gold" />
                    <h4 className="font-sans font-bold text-ymi-dark text-sm uppercase tracking-wider">Office Hours</h4>
                  </div>
                  <p className="font-sans text-ymi-dark-2/70 text-base">Monday through Friday<br />9:00 AM – 5:00 PM EST</p>
                </div>
                <div>
                  <h4 className="font-sans font-bold text-ymi-dark text-sm uppercase tracking-wider mb-3">Follow Us</h4>
                  <div className="flex gap-3">
                    {[Facebook, Instagram, Youtube].map((SocialIcon, i) => (
                      <a key={i} href="#" className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center hover:border-ymi-gold/50 hover:bg-ymi-gold/10 transition-all">
                        <SocialIcon className="w-4 h-4 text-ymi-dark/60 hover:text-ymi-gold" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Right — Form */}
            <ScrollReveal delay={0.1}>
              {submitted ? (
                <div className="text-center py-12"><p className="font-serif text-ymi-gold text-2xl mb-3">Thank You.</p><p className="font-sans text-ymi-dark-2/70">Your submission has been received. Our team will follow up shortly.</p></div>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <input type="text" placeholder="First Name" value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} className={inputClass} />
                    <input type="text" placeholder="Last Name" value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} className={inputClass} />
                  </div>
                  <input type="email" placeholder="Email Address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputClass} />
                  <input type="tel" placeholder="Phone Number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={inputClass} />
                  <Select onValueChange={(v) => setForm({ ...form, interest: v })}>
                    <SelectTrigger className="w-full h-auto px-4 py-3.5 bg-white border-black/10 text-ymi-dark font-sans text-sm rounded-sm">
                      <SelectValue placeholder="I am interested in..." />
                    </SelectTrigger>
                    <SelectContent>
                      {interestOptions.map((opt) => <SelectItem key={opt} value={opt} className="text-ymi-dark font-sans text-sm">{opt}</SelectItem>)}
                    </SelectContent>
                  </Select>
                  <textarea placeholder="Message" rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={`${inputClass} resize-none`} />
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input type="checkbox" checked={form.subscribe} onChange={(e) => setForm({ ...form, subscribe: e.target.checked })} className="mt-1 accent-ymi-gold" />
                    <span className="font-sans text-ymi-dark-2/70 text-sm leading-relaxed">I would like to receive updates about our ministries and events via email.</span>
                  </label>
                  <GoldButton>Send Message</GoldButton>
                </form>
              )}
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-ymi-dark py-24 md:py-28">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <ScrollReveal>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">Prefer to Talk?</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <p className="font-sans text-ymi-muted text-lg mb-8">Schedule a call with our team to discuss your needs, partnership interest, or program inquiry.</p>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <a href="https://calendly.com/yasharahlaministries/30min" target="_blank" rel="noopener noreferrer">
              <GoldButton>Schedule a Call</GoldButton>
            </a>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}