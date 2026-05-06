import { useState, useEffect } from "react";
import { Globe, UtensilsCrossed, Car, Ticket, Home, Users, Heart, Leaf, PiggyBank } from "lucide-react";
import Navbar from "../components/ymi/Navbar";
import Footer from "../components/ymi/Footer";
import ScrollReveal from "../components/ymi/ScrollReveal";
import SectionLabel from "../components/ymi/SectionLabel";
import GoldButton from "../components/ymi/GoldButton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const categories = [
  { icon: Globe, title: "General Ministry Support", desc: "Support the overall mission and operations of YMI." },
  { icon: UtensilsCrossed, title: "Food Insecurity Programs", desc: "Feed families through community gardens and food distribution." },
  { icon: Car, title: "Transportation for Seniors & Veterans", desc: "Fund discounted transportation access." },
  { icon: Ticket, title: "Restaurant & Service Vouchers", desc: "Provide meal and service vouchers to those in need." },
  { icon: Home, title: "Housing Restoration", desc: "Support transitional housing and restoration programs." },
  { icon: Users, title: "Youth & Family Support", desc: "Invest in mentoring, education, and family services." },
  { icon: Heart, title: "Elder Empowerment", desc: "Support programs dedicated to elder wellness and dignity." },
  { icon: Leaf, title: "Agriculture & Food Access", desc: "Fund sustainable growing and food education programs." },
  { icon: PiggyBank, title: "Community Funding Pool", desc: "Contribute to the general community funding pool for local projects." },
];

const amounts = ["$25", "$50", "$100", "$250", "$500"];

const inputDark = "w-full px-4 py-3.5 bg-ymi-dark-3 border border-white/10 rounded-sm text-white font-sans text-sm placeholder:text-ymi-muted/40 focus:outline-none focus:border-ymi-gold/50 transition-colors";

export default function Donate() {
  useEffect(() => { document.title = "Donate | Yasharahla Ministries Inc."; }, []);
  const [selectedAmount, setSelectedAmount] = useState("$25");
  const [isMonthly, setIsMonthly] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [category, setCategory] = useState("");

  const handleCategoryClick = (cat) => {
    setCategory(cat);
    document.getElementById("donate-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-ymi-dark font-sans">
      <Navbar />

      {/* Hero */}
      <section className="bg-ymi-dark py-32 md:py-44 pt-40 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <ScrollReveal><SectionLabel>Generosity</SectionLabel></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mt-4 mb-6">Support Our Mission.</h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="font-sans text-ymi-muted text-lg leading-relaxed max-w-2xl mx-auto">Your generosity makes it possible to serve communities, empower families, and expand our network reach. Every gift, no matter the size, makes a real difference.</p>
          </ScrollReveal>
        </div>
      </section>

      {/* Donation Categories */}
      <section className="bg-ymi-light py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <ScrollReveal><SectionLabel>Where Your Gift Goes</SectionLabel></ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-ymi-dark mb-4">Choose Where to Give.</h2>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <p className="font-sans text-ymi-dark-2/70 text-lg max-w-2xl mx-auto">Direct your donation to the area that matters most to you, or give to our general fund and let YMI allocate it where the need is greatest.</p>
            </ScrollReveal>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((cat, i) => {
              const Icon = cat.icon;
              return (
                <ScrollReveal key={cat.title} delay={i * 0.06}>
                  <button onClick={() => handleCategoryClick(cat.title)} className="w-full text-left bg-white rounded-lg p-6 border border-black/5 hover:border-ymi-gold/40 hover:shadow-md transition-all duration-300 group">
                    <div className="w-10 h-10 rounded-full bg-ymi-gold/10 flex items-center justify-center mb-4 group-hover:bg-ymi-gold/20 transition-colors">
                      <Icon className="w-5 h-5 text-ymi-gold" />
                    </div>
                    <h3 className="font-sans font-bold text-ymi-dark text-base mb-1">{cat.title}</h3>
                    <p className="font-sans text-ymi-dark-2/60 text-xs leading-relaxed">{cat.desc}</p>
                  </button>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Impact Amounts */}
      <section className="bg-ymi-dark py-24 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-ymi-dark via-ymi-dark-3/50 to-ymi-dark" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { amount: "$25", impact: "Feeds a family for a week." },
              { amount: "$50", impact: "Sponsors a youth mentorship session." },
              { amount: "$100", impact: "Funds a community outreach event." },
            ].map((item, i) => (
              <ScrollReveal key={item.amount} delay={i * 0.1}>
                <div className="text-center">
                  <p className="font-serif text-ymi-gold text-5xl font-bold mb-3">{item.amount}</p>
                  <p className="font-sans text-ymi-muted text-sm">{item.impact}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Local Impact */}
      <section className="bg-ymi-light py-24 md:py-32">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <ScrollReveal><SectionLabel>Local Impact</SectionLabel></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-ymi-dark mt-4 mb-6">Give Where You Live.</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <p className="font-sans text-ymi-dark-2/70 text-lg mb-10 leading-relaxed">When you donate, you can enter your city and state. YMI tracks the areas where our supporters live and actively seeks local partners in those areas to bring services, discounts, and support closer to your community.</p>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <input type="text" placeholder="City" className="w-full px-4 py-3.5 bg-white border border-black/10 rounded-sm text-ymi-dark font-sans text-sm placeholder:text-ymi-muted/60 focus:outline-none focus:border-ymi-gold/50 transition-colors" />
                <input type="text" placeholder="State" className="w-full px-4 py-3.5 bg-white border border-black/10 rounded-sm text-ymi-dark font-sans text-sm placeholder:text-ymi-muted/60 focus:outline-none focus:border-ymi-gold/50 transition-colors" />
              </div>
              <Select>
                <SelectTrigger className="w-full h-auto px-4 py-3.5 bg-white border-black/10 text-ymi-dark font-sans text-sm rounded-sm">
                  <SelectValue placeholder="I would like my donation to support:" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((c) => <SelectItem key={c.title} value={c.title} className="font-sans text-sm">{c.title}</SelectItem>)}
                </SelectContent>
              </Select>
              <GoldButton className="w-full sm:w-auto">See Local Impact</GoldButton>
            </form>
          </ScrollReveal>
        </div>
      </section>

      {/* Donation Form */}
      <section id="donate-form" className="bg-ymi-dark py-24 md:py-32">
        <div className="max-w-2xl mx-auto px-6">
          <div className="text-center mb-12">
            <ScrollReveal><SectionLabel>Make a Gift</SectionLabel></ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mt-4">Give Today.</h2>
            </ScrollReveal>
          </div>
          <ScrollReveal delay={0.2}>
            {submitted ? (
              <div className="text-center py-12"><p className="font-serif text-ymi-gold text-2xl mb-3">Thank You.</p><p className="font-sans text-ymi-muted">Your submission has been received. Our team will follow up shortly.</p></div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-5">
                <input type="text" placeholder="Full Name" className={inputDark} />
                <input type="email" placeholder="Email Address" className={inputDark} />
                <input type="tel" placeholder="Phone Number" className={inputDark} />
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger className="w-full h-auto px-4 py-3.5 bg-ymi-dark-3 border-white/10 text-white font-sans text-sm rounded-sm">
                    <SelectValue placeholder="Donation Category" />
                  </SelectTrigger>
                  <SelectContent className="bg-ymi-dark-3 border-white/10">
                    {[...categories.map(c => c.title), "Let YMI Decide"].map((o) => (
                      <SelectItem key={o} value={o} className="text-white/80 font-sans text-sm focus:bg-white/5 focus:text-ymi-gold">{o}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <div>
                  <p className="font-sans text-white/60 text-xs uppercase tracking-wider mb-3">Donation Amount</p>
                  <div className="flex flex-wrap gap-3">
                    {amounts.map((a) => (
                      <button key={a} type="button" onClick={() => setSelectedAmount(a)}
                        className={`px-5 py-2.5 rounded-sm font-sans text-sm font-semibold border transition-all duration-200 ${selectedAmount === a ? "bg-ymi-gold border-ymi-gold text-ymi-dark" : "border-white/20 text-white/70 hover:border-ymi-gold/50"}`}>
                        {a}
                      </button>
                    ))}
                    <input type="text" placeholder="Custom Amount" onChange={() => setSelectedAmount("")}
                      className="px-5 py-2.5 bg-ymi-dark-3 border border-white/20 rounded-sm text-white font-sans text-sm placeholder:text-ymi-muted/40 focus:outline-none focus:border-ymi-gold/50 transition-colors w-36" />
                  </div>
                </div>
                <div className="flex rounded-sm overflow-hidden border border-white/10">
                  <button type="button" onClick={() => setIsMonthly(false)} className={`flex-1 py-3 font-sans text-sm font-semibold transition-colors ${!isMonthly ? "bg-ymi-gold text-ymi-dark" : "bg-ymi-dark-3 text-white/60 hover:text-white"}`}>One-Time Gift</button>
                  <button type="button" onClick={() => setIsMonthly(true)} className={`flex-1 py-3 font-sans text-sm font-semibold transition-colors ${isMonthly ? "bg-ymi-gold text-ymi-dark" : "bg-ymi-dark-3 text-white/60 hover:text-white"}`}>Monthly Partner</button>
                </div>
                <textarea placeholder="Message or dedication (optional)" rows={3} className={`${inputDark} resize-none`} />
                <div className="space-y-3">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input type="checkbox" className="mt-1 accent-ymi-gold" />
                    <span className="font-sans text-ymi-muted text-sm">I would like a donation receipt emailed to me.</span>
                  </label>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input type="checkbox" className="mt-1 accent-ymi-gold" />
                    <span className="font-sans text-ymi-muted text-sm">I would like to receive updates about YMI programs and impact.</span>
                  </label>
                </div>
                <div>
                  <GoldButton className="w-full">Donate Now</GoldButton>
                  <p className="font-sans text-ymi-muted/50 text-xs mt-3 text-center">Donation processing will be available soon. For immediate giving, please contact us at live@yminc.org</p>
                </div>
              </form>
            )}
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}