import { useState, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import GoldButton from "./GoldButton";

const navLinks = [
  { label: "About", href: "/about" },
  { label: "Our Network", href: "/network" },
  { label: "Programs", href: "/programs" },
  {
    label: "Get Involved",
    href: "/get-connected",
    dropdown: [
      { label: "Donate", href: "/donate" },
      { label: "Get Connected", href: "/get-connected" },
      { label: "Contribution Circles", href: "/contribution-circles" },
      { label: "Community Funding", href: "/community-funding" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-ymi-dark/95 backdrop-blur-md shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-20">
        {/* Logo */}
        <Link to="/" className="flex items-center" aria-label="Home">
          <img
            src="https://media.base44.com/images/public/69f8110de65b02bc73fdf885/757c93b6f_ymiofficiallogo.png"
            alt="Yasharahla Ministries Inc."
            className="h-12 w-auto"
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) =>
            link.dropdown ? (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <Link
                  to={link.href}
                  className="flex items-center gap-1 text-white/80 hover:text-ymi-gold text-sm font-sans tracking-wide transition-colors"
                >
                  {link.label}
                  <ChevronDown className="w-3.5 h-3.5" />
                </Link>
                {dropdownOpen && (
                  <div className="absolute top-full left-0 w-52 pt-3">
                    <div className="bg-ymi-dark-3 border border-white/10 rounded-md shadow-2xl py-2 animate-in fade-in slide-in-from-top-2 duration-200">
                      {link.dropdown.map((sub) => (
                        <Link
                          key={sub.label}
                          to={sub.href}
                          className="block px-4 py-2.5 text-sm text-white/70 hover:text-ymi-gold hover:bg-white/5 font-sans transition-colors"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={link.label}
                to={link.href}
                className="text-white/80 hover:text-ymi-gold text-sm font-sans tracking-wide transition-colors"
              >
                {link.label}
              </Link>
            )
          )}
          <Link to="/partner">
            <GoldButton className="ml-2 text-xs py-2.5 px-5">Partner With Us</GoldButton>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden text-white p-2"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-ymi-dark/98 backdrop-blur-lg border-t border-white/5">
          <div className="px-6 py-6 space-y-1">
            {navLinks.map((link) => (
              <div key={link.label}>
                <Link
                  to={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-3 text-white/80 hover:text-ymi-gold font-sans text-base transition-colors"
                >
                  {link.label}
                </Link>
                {link.dropdown && (
                  <div className="pl-4 space-y-1">
                    {link.dropdown.map((sub) => (
                      <Link
                        key={sub.label}
                        to={sub.href}
                        onClick={() => setMobileOpen(false)}
                        className="block py-2 text-white/50 hover:text-ymi-gold font-sans text-sm transition-colors"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-4">
              <Link to="/partner" onClick={() => setMobileOpen(false)}>
                <GoldButton className="w-full text-xs">Partner With Us</GoldButton>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}