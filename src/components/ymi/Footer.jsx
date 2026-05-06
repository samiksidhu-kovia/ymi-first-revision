import { Facebook, Instagram, Youtube } from "lucide-react";
import { Link } from "react-router-dom";

const quickLinks = [
  { label: "About", href: "/about" },
  { label: "Our Network", href: "/network" },
  { label: "Programs", href: "/programs" },
  { label: "Contribution Circles", href: "/contribution-circles" },
  { label: "Community Funding", href: "/community-funding" },
  { label: "Get Connected", href: "/get-connected" },
  { label: "Partner With Us", href: "/partner" },
];

export default function Footer() {
  return (
    <footer className="bg-ymi-footer pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Logo */}
        <div className="text-center mb-14">
          <img
            src="https://media.base44.com/images/public/69f8110de65b02bc73fdf885/757c93b6f_ymiofficiallogo.png"
            alt="Yasharahla Ministries Inc."
            className="h-20 w-auto mx-auto"
          />
        </div>

        {/* Columns */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          {/* About */}
          <div>
            <h4 className="font-sans text-white font-semibold text-sm uppercase tracking-wider mb-4">
              About
            </h4>
            <p className="font-sans text-ymi-muted/70 text-sm leading-relaxed">
              Yasharahla Ministries Incorporated is a unified network of faith-based organizations
              and community partners dedicated to connecting people to trusted resources, services,
              and support across the nation and globe.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-sans text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="font-sans text-ymi-muted/70 text-sm hover:text-ymi-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-sans text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Contact
            </h4>
            <div className="space-y-2.5 font-sans text-ymi-muted/70 text-sm">
              <p>(321) 621-3969</p>
              <p>live@yminc.org</p>
              <Link to="/contact" className="text-ymi-gold hover:underline inline-block mt-1">
                Send Us a Message
              </Link>
            </div>
          </div>

          {/* Follow Us */}
          <div>
            <h4 className="font-sans text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Follow Us
            </h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-ymi-gold/50 hover:bg-ymi-gold/10 transition-all">
                <Facebook className="w-4 h-4 text-ymi-muted hover:text-ymi-gold" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-ymi-gold/50 hover:bg-ymi-gold/10 transition-all">
                <Instagram className="w-4 h-4 text-ymi-muted hover:text-ymi-gold" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-ymi-gold/50 hover:bg-ymi-gold/10 transition-all">
                <Youtube className="w-4 h-4 text-ymi-muted hover:text-ymi-gold" />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-white/5 mb-8" />

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-ymi-muted/40 text-xs">
            © 2026 Yasharahla Ministries Inc. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="/legal" className="font-sans text-ymi-muted/40 text-xs hover:text-ymi-gold transition-colors">
              Terms & Conditions
            </Link>
            <Link to="/legal" className="font-sans text-ymi-muted/40 text-xs hover:text-ymi-gold transition-colors">
              Privacy Policy
            </Link>
            <Link to="/legal" className="font-sans text-ymi-muted/40 text-xs hover:text-ymi-gold transition-colors">
              Disclaimers
            </Link>
          </div>
        </div>

        {/* Powered by */}
        <div className="text-center mt-4">
          <p className="font-sans text-ymi-muted/40 text-xs">
            Powered by{" "}
            <a href="https://koviacreative.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-ymi-gold transition-colors">
              KOVIA
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}