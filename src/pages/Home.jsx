import Navbar from "../components/ymi/Navbar";
import HeroSection from "../components/ymi/HeroSection";
import MissionSection from "../components/ymi/MissionSection";
import HowItWorksSection from "../components/ymi/HowItWorksSection";
import BranchesSection from "../components/ymi/BranchesSection";
import FeaturedProgramSection from "../components/ymi/FeaturedProgramSection";
import ProgramsSection from "../components/ymi/ProgramsSection";
import ContributionCirclesSection from "../components/ymi/ContributionCirclesSection";
import CommunityFundingSection from "../components/ymi/CommunityFundingSection";
import ShopSection from "../components/ymi/ShopSection";
import ImpactStatsSection from "../components/ymi/ImpactStatsSection";
import GetInvolvedSection from "../components/ymi/GetInvolvedSection";
import NewsletterSection from "../components/ymi/NewsletterSection";
import DonateSection from "../components/ymi/DonateSection";
import ContactSection from "../components/ymi/ContactSection";
import Footer from "../components/ymi/Footer";

// Image assets
const IMAGES = {
  hero: "https://media.base44.com/images/public/69f8110de65b02bc73fdf885/e19f48b89_generated_2d37436c.png",
  branches: [
    "https://media.base44.com/images/public/69f8110de65b02bc73fdf885/0e180d0aa_image.png",
    "https://media.base44.com/images/public/69f8110de65b02bc73fdf885/6d70550bc_generated_c5a81c9a.png",
    "https://media.base44.com/images/public/69f8110de65b02bc73fdf885/74decdc64_generated_9be0249e.png",
    "https://media.base44.com/images/public/69f8110de65b02bc73fdf885/2fcdce259_generated_22bbf5c1.png",
    "https://media.base44.com/images/public/69f8110de65b02bc73fdf885/bcc3327bb_generated_8c92d45f.png",
    "https://media.base44.com/images/public/69f8110de65b02bc73fdf885/d452d4732_image.png",
  ],
  yuniThai: "https://media.base44.com/images/public/69f8110de65b02bc73fdf885/7f536abd2_generated_69b3034b.png",
  fundingProjects: [
    "https://media.base44.com/images/public/69f8110de65b02bc73fdf885/3bd769818_generated_a7237836.png",
    "https://media.base44.com/images/public/69f8110de65b02bc73fdf885/c48beb1c8_generated_583a0680.png",
    "https://media.base44.com/images/public/69f8110de65b02bc73fdf885/ca03e1623_generated_08778da9.png",
  ],
  products: [
    "https://media.base44.com/images/public/69f8110de65b02bc73fdf885/717ebfd02_generated_135d6457.png",
    "https://media.base44.com/images/public/69f8110de65b02bc73fdf885/9525de947_generated_efab8c3a.png",
    "https://media.base44.com/images/public/69f8110de65b02bc73fdf885/b686a14e9_generated_c42308cb.png",
    "https://media.base44.com/images/public/69f8110de65b02bc73fdf885/9693f5338_generated_e9890329.png",
  ],
  impactBg: "https://media.base44.com/images/public/69f8110de65b02bc73fdf885/3b18dd09a_generated_6d019c75.png",
};

export default function Home() {
  return (
    <div className="min-h-screen bg-ymi-dark font-sans">
      <Navbar />
      <HeroSection heroImage={IMAGES.hero} />
      <MissionSection />
      <HowItWorksSection />
      <BranchesSection images={IMAGES.branches} />
      <FeaturedProgramSection bgImage={IMAGES.yuniThai} />
      <ProgramsSection />
      <ContributionCirclesSection />
      <CommunityFundingSection images={IMAGES.fundingProjects} />
      <ShopSection images={IMAGES.products} />
      <ImpactStatsSection bgImage={IMAGES.impactBg} />
      <GetInvolvedSection />
      <NewsletterSection />
      <DonateSection />
      <ContactSection />
      <Footer />
    </div>
  );
}