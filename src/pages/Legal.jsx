import { useState, useEffect } from "react";
import Navbar from "../components/ymi/Navbar";
import Footer from "../components/ymi/Footer";
import ScrollReveal from "../components/ymi/ScrollReveal";
import SectionLabel from "../components/ymi/SectionLabel";

const policies = [
  {
    title: "Terms & Conditions",
    content: "These terms govern your use of the Yasharahla Ministries Incorporated website and services. By accessing this site, you agree to these terms. YMI reserves the right to update these terms at any time. Continued use of the site constitutes acceptance of any changes. All content on this site is provided for informational purposes and does not constitute professional advice. For specific legal, financial, or medical guidance, please consult a qualified professional.",
  },
  {
    title: "Privacy Policy",
    content: "YMI respects your privacy. Personal information collected through forms on this site (name, email, phone, etc.) is used solely for the purpose of connecting you with YMI resources, programs, and communications. We do not sell, share, or distribute your personal information to third parties without your consent. You may opt out of communications at any time by contacting us directly.",
  },
  {
    title: "Donation Disclaimer",
    content: "All donations to Yasharahla Ministries Incorporated are voluntary. YMI is a 508(c)(1)(A) faith-based organization. Donations may or may not be tax-deductible depending on your jurisdiction and circumstances. Please consult a tax professional for guidance. Donation receipts are available upon request. YMI does not guarantee that donations will be used for a specific program unless explicitly designated by the donor and confirmed by YMI administration.",
  },
  {
    title: "Contribution Circle Disclaimer",
    content: "Contribution Circles facilitated through YMI are not investments, loans, securities, or guaranteed return programs. No financial returns, profits, or guaranteed outcomes are promised or implied. Participation is entirely voluntary. All circle terms (contribution amount, participant count, schedule, distribution order, and Yasha Motion allocation) are fixed before any circle begins. All circles require administrative approval before activation. Participants must review and agree to the full participant agreement before joining. YMI does not guarantee the behavior or financial reliability of other circle participants.",
  },
  {
    title: "Crowdfunding / Community Funding Disclaimer",
    content: "Community Funding campaigns published on the YMI platform are submitted by community members and reviewed by YMI administration. YMI does not guarantee the success of any campaign, the delivery of any project, or the use of funds by project organizers. Donors contribute at their own discretion. YMI makes reasonable efforts to vet projects but cannot guarantee outcomes.",
  },
  {
    title: "Marketplace Disclaimer",
    content: "Products available through the YMI marketplace may be provided by partner organizations, affiliate vendors, or third-party sellers. YMI does not manufacture, warrant, or guarantee the quality of third-party products. Purchases are made at the buyer's discretion. For product-specific questions, contact the relevant partner or vendor.",
  },
  {
    title: "Affiliate / Referral Disclosure",
    content: "Some links on this site may be affiliate or referral links. When you make a purchase through these links, YMI may receive a commission or referral fee at no additional cost to you. These partnerships help support YMI programs and operations. All affiliate relationships are disclosed in accordance with applicable regulations.",
  },
  {
    title: "Wellness / Medical Disclaimer",
    content: "Information provided through YMI programs, branches, or partners related to wellness, herbal products, nutrition, or health is for educational purposes only and does not constitute medical advice. Always consult a qualified healthcare professional before making changes to your health, diet, or wellness routine. YMI does not diagnose, treat, cure, or prevent any disease or medical condition.",
  },
  {
    title: "Financial / Funding Referral Disclaimer",
    content: "Introductions to funding partners, capital providers, or financial service organizations through YMI are referrals only. YMI does not guarantee loan approval, funding amounts, interest rates, or financial outcomes. All financial decisions should be made with the guidance of a qualified financial professional.",
  },
  {
    title: "Participant Agreements",
    content: "Certain YMI programs, including Contribution Circles, community funding campaigns, and partner programs, require signed participant agreements before participation is confirmed. These agreements outline the specific terms, responsibilities, and expectations for each program. Copies of participant agreements are provided during the application process and must be reviewed and acknowledged before enrollment.",
  },
];

function PolicyItem({ title, content }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-black/10">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between py-6 text-left gap-6">
        <span className="font-sans font-bold text-ymi-dark text-lg">{title}</span>
        <span className={`text-ymi-gold font-bold text-2xl flex-shrink-0 transition-transform duration-300 ${open ? "rotate-45" : ""}`}>+</span>
      </button>
      {open && (
        <div className="pb-6">
          <p className="font-sans text-ymi-dark-2/70 text-sm leading-relaxed">{content}</p>
        </div>
      )}
    </div>
  );
}

export default function Legal() {
  useEffect(() => { document.title = "Legal & Policies | Yasharahla Ministries Inc."; }, []);

  return (
    <div className="min-h-screen bg-ymi-dark font-sans">
      <Navbar />

      {/* Hero */}
      <section className="bg-ymi-dark py-32 md:py-44 pt-40 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <ScrollReveal><SectionLabel>Legal</SectionLabel></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mt-4 mb-6">Policies & Disclaimers.</h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="font-sans text-ymi-muted text-lg leading-relaxed max-w-2xl mx-auto">Transparency is a core value of Yasharahla Ministries Incorporated. Please review our policies, terms, and disclaimers below.</p>
          </ScrollReveal>
        </div>
      </section>

      {/* Accordion */}
      <section className="bg-ymi-light py-24 md:py-32">
        <div className="max-w-3xl mx-auto px-6">
          <ScrollReveal>
            <div className="divide-y divide-black/5">
              {policies.map((p) => <PolicyItem key={p.title} title={p.title} content={p.content} />)}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}