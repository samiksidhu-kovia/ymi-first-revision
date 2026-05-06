import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import GoldButton from "./GoldButton";

export default function HeroSection({ heroImage }) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image with Ken Burns */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Diverse community gathering outdoors with string lights"
          className="w-full h-full object-cover animate-ken-burns"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/35 to-black/15" />
        <div className="absolute inset-0 bg-black/10" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full pt-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.05] mb-6">
            Yasharahla
            <br />
            Ministries
            <br />
            Incorporated.
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="font-serif italic text-ymi-gold text-xl md:text-2xl mb-4"
          >
            One Mission. One Family. One Love.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-ymi-muted font-sans text-base md:text-lg max-w-xl mb-8 leading-relaxed"
          >
            Connecting individuals, families, communities, branches, and partners to
            trusted resources, services, education, and support.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.7 }}
            className="space-y-4"
          >
            <div className="flex flex-wrap gap-4">
              <Link to="/get-connected"><GoldButton>Get Connected</GoldButton></Link>
              <Link to="/donate"><GoldButton variant="outline">Donate</GoldButton></Link>
            </div>
            <div className="flex flex-wrap gap-6">
              <Link to="/contribution-circles" className="inline-flex items-center gap-2 text-ymi-gold font-sans text-sm hover:gap-3 transition-all">
                Join a Contribution Circle <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/community-funding" className="inline-flex items-center gap-2 text-ymi-gold font-sans text-sm hover:gap-3 transition-all">
                Support a Community Project <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="w-6 h-10 rounded-full border-2 border-white/30 flex justify-center pt-2">
          <div className="w-1 h-2.5 bg-ymi-gold rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}