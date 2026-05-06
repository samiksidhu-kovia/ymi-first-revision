import { useState } from "react";
import { Send } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import SectionLabel from "./SectionLabel";
import GoldButton from "./GoldButton";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="bg-ymi-dark-2 py-24 md:py-32">
      <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
        <ScrollReveal>
          <SectionLabel>Stay Connected</SectionLabel>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">
            Join The YMI Community.
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.15}>
          <p className="font-sans text-ymi-muted text-lg mb-10">
            Get the latest news, events, and stories from across our network delivered to your inbox.
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          {submitted ? (
            <p className="font-sans text-ymi-gold text-base">Thank you. Your submission has been received. Our team will follow up shortly.</p>
          ) : (
            <form
              onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
              className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 px-5 py-3.5 bg-ymi-dark-3 border border-white/10 rounded-sm text-white font-sans text-sm placeholder:text-ymi-muted/50 focus:outline-none focus:border-ymi-gold/50 transition-colors"
              />
              <GoldButton className="gap-2 whitespace-nowrap">
                Subscribe <Send className="w-4 h-4" />
              </GoldButton>
            </form>
          )}
        </ScrollReveal>
      </div>
    </section>
  );
}