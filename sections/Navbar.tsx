"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, GraduationCap } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Programs", href: "#programs" },
  { name: "About", href: "#about" },
  { name: "Why Us", href: "#why-us" },
  { name: "Testimonials", href: "#testimonials" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
            ? "bg-surface-950/75 backdrop-blur-2xl border-b border-white/[0.05] shadow-[0_1px_30px_rgba(0,0,0,0.35)]"
            : "bg-transparent"
          }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{
          duration: 0.4,
          ease: [0.25, 0.46, 0.45, 0.94],
        }}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[74px]">

            {/* Logo */}
            <a
              href="#home"
              className="flex items-center gap-3 group"
            >
              <div
                className="
                  relative
                  w-9
                  h-9
                  rounded-xl
                  bg-gradient-to-br
                  from-brand-600
                  to-blue-500
                  flex
                  items-center
                  justify-center
                  transition-all
                  duration-300
                  group-hover:scale-110
                  group-hover:shadow-[0_0_30px_rgba(59,130,246,0.45)]
                "
              >
                <GraduationCap className="w-4 h-4 text-white" />
              </div>

              <span className="text-lg font-bold font-[family-name:var(--font-sora)] tracking-tight text-white">
                JG <span className="text-brand-400">Uni</span>
              </span>
            </a>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="
                    px-4
                    py-2
                    text-[13px]
                    font-medium
                    text-surface-300
                    rounded-lg
                    transition-all
                    duration-300
                    hover:text-white
                    hover:bg-white/[0.06]
                    hover:shadow-[0_0_20px_rgba(59,130,246,0.12)]
                    hover:-translate-y-[1px]
                  "
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:block">
              <motion.a
                href="#cta"
                className="
                  inline-flex
                  items-center
                  px-5
                  py-2.5
                  text-[13px]
                  font-semibold
                  text-white
                  rounded-xl
                  bg-gradient-to-r
                  from-brand-600
                  to-blue-500
                  hover:from-brand-500
                  hover:to-cyan-400
                  shadow-[0_0_25px_rgba(59,130,246,0.25)]
                  hover:shadow-[0_0_40px_rgba(59,130,246,0.45)]
                  transition-all
                  duration-300
                "
                whileHover={{
                  scale: 1.03,
                  y: -2,
                }}
                whileTap={{
                  scale: 0.97,
                }}
              >
                Get Started
              </motion.a>
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="
                md:hidden
                p-2
                rounded-lg
                text-surface-300
                transition-all
                duration-300
                hover:text-white
                hover:bg-white/[0.08]
                hover:shadow-[0_0_20px_rgba(59,130,246,0.15)]
              "
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >

            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* Panel */}
            <motion.div
              className="
                absolute
                top-0
                right-0
                w-[290px]
                h-full
                bg-surface-950/95
                backdrop-blur-2xl
                border-l
                border-white/[0.05]
                p-6
                pt-24
                shadow-[-10px_0_40px_rgba(0,0,0,0.4)]
              "
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{
                type: "spring",
                damping: 24,
                stiffness: 220,
              }}
            >
              <div className="flex flex-col gap-1">

                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="
                      px-4
                      py-3
                      text-[15px]
                      font-medium
                      text-surface-300
                      rounded-xl
                      transition-all
                      duration-300
                      hover:text-white
                      hover:bg-white/[0.06]
                      hover:translate-x-1
                    "
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.08 + i * 0.04,
                    }}
                  >
                    {link.name}
                  </motion.a>
                ))}

                <div className="mt-6 pt-6 border-t border-white/[0.06]">
                  <a
                    href="#cta"
                    onClick={() => setMobileOpen(false)}
                    className="
                      block
                      w-full
                      text-center
                      px-5
                      py-3
                      text-[15px]
                      font-semibold
                      text-white
                      rounded-xl
                      bg-gradient-to-r
                      from-brand-600
                      to-blue-500
                      hover:from-brand-500
                      hover:to-cyan-400
                      shadow-[0_0_25px_rgba(59,130,246,0.25)]
                      hover:shadow-[0_0_40px_rgba(59,130,246,0.45)]
                      transition-all
                      duration-300
                    "
                  >
                    Get Started
                  </a>
                </div>

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
