"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Button from "@/components/Button";

export default function CTA() {
  return (
    <section id="cta" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-900/80 via-brand-800/60 to-surface-950 -z-10" />
      <div className="absolute inset-0 dot-pattern opacity-20 -z-10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-500/10 rounded-full blur-[150px] -z-10" />

      {/* Animated orbs */}
      <motion.div className="absolute top-10 left-10 w-20 h-20 rounded-full bg-brand-400/20 blur-xl" animate={{ y: [0, -30, 0], x: [0, 20, 0] }} transition={{ duration: 6, repeat: Infinity }} />
      <motion.div className="absolute bottom-10 right-10 w-16 h-16 rounded-full bg-accent-500/20 blur-xl" animate={{ y: [0, 20, 0], x: [0, -15, 0] }} transition={{ duration: 5, repeat: Infinity }} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/10 mb-6">
            <Sparkles className="w-4 h-4 text-brand-300" />
            <span className="text-sm font-medium text-brand-200">Limited Seats Available</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-white font-[family-name:var(--font-sora)] leading-tight mb-6">
            Ready to Transform<br />Your Career?
          </h2>

          <p className="text-lg text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed">
            Join thousands of students who&apos;ve already taken the leap. Start your journey today with our expert-led programs and 100% placement support.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="primary" size="lg" href="#programs" className="shadow-2xl shadow-brand-600/30">
              Enroll Now — It&apos;s Free
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="lg" href="#contact" className="text-white/70">
              Talk to a Counselor
            </Button>
          </div>

          <p className="mt-6 text-xs text-white/30">No credit card required • Free trial for 7 days • Cancel anytime</p>
        </motion.div>
      </div>
    </section>
  );
}
