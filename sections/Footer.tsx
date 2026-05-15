"use client";

import { motion } from "framer-motion";
import {
  GraduationCap,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "Programs", href: "#programs" },
  { name: "About", href: "#about" },
  { name: "Testimonials", href: "#testimonials" },
];

const programs = [
  { name: "Web Development", href: "#programs" },
  { name: "AI & Machine Learning", href: "#programs" },
  { name: "Data Science", href: "#programs" },
  { name: "Cloud Computing", href: "#programs" },
];

const socials = [
  {
    name: "GitHub",
    href: "https://github.com/SagarDAS200",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/sagardas200/",
  },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[#050816] overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.18),transparent_55%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Logo + Description */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-brand-500 to-blue-600 flex items-center justify-center shadow-lg shadow-brand-500/20">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>

              <span className="text-2xl font-bold text-white font-[family-name:var(--font-sora)]">
                JG Uni
              </span>
            </div>

            <p className="text-surface-300 leading-relaxed text-sm">
              Empowering the next generation of tech leaders with
              industry-ready skills, mentorship, and real-world learning.
            </p>

            {/* Social Links */}
            <div className="flex gap-3 mt-6">
              {socials.map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3, scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  className="px-4 py-2 rounded-xl border border-white/10 bg-white/5 text-white text-sm hover:border-brand-400/40 hover:bg-brand-500/10 transition-all duration-300"
                >
                  {social.name}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-lg mb-5">
              Quick Links
            </h4>

            <ul className="space-y-3">
              {quickLinks.map((link, i) => (
                <li key={i}>
                  <a
                    href={link.href}
                    className="text-surface-300 hover:text-brand-400 transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="text-white font-semibold text-lg mb-5">
              Programs
            </h4>

            <ul className="space-y-3">
              {programs.map((item, i) => (
                <li key={i}>
                  <a
                    href={item.href}
                    className="text-surface-300 hover:text-brand-400 transition-colors duration-300 text-sm"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-lg mb-5">
              Contact
            </h4>

            <ul className="space-y-4 text-sm text-surface-300">
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-brand-400 shrink-0" />
                das29753@gmail.com
              </li>

              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-brand-400 shrink-0" />
                +91 XXXXX XXXXX
              </li>

              <li className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-brand-400 shrink-0" />
                Guwahati, India
              </li>
            </ul>

            {/* Newsletter */}
            <div className="mt-6">
              <p className="text-sm text-surface-300 mb-3">
                Subscribe for updates
              </p>

              <div className="flex items-center gap-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 outline-none focus:border-brand-400/40 transition-all duration-300"
                />

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-5 py-3 rounded-xl bg-gradient-to-r from-brand-500 to-blue-600 text-white font-medium shadow-lg shadow-brand-500/20"
                >
                  →
                </motion.button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 mt-14 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-surface-400 text-sm">
            © 2026 JG Uni. All rights reserved.
          </p>

          <div className="flex items-center gap-6 text-sm">
            <a
              href="#"
              className="text-surface-400 hover:text-brand-400 transition-colors duration-300"
            >
              Privacy Policy
            </a>

            <a
              href="#"
              className="text-surface-400 hover:text-brand-400 transition-colors duration-300"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}