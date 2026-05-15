"use client";

import { motion } from "framer-motion";
import { UserCheck, Briefcase, HeadphonesIcon, Clock, BadgeCheck } from "lucide-react";
import SectionWrapper from "@/components/SectionWrapper";
import SectionHeading from "@/components/SectionHeading";

const benefits = [
  { icon: UserCheck, title: "Expert Mentors", desc: "Learn from industry veterans at top companies like Google, Amazon, and Microsoft.", step: "01" },
  { icon: Briefcase, title: "Industry Projects", desc: "Work on real-world projects that build your portfolio and practical experience.", step: "02" },
  { icon: HeadphonesIcon, title: "Placement Support", desc: "Dedicated career services with resume reviews, mock interviews, and job referrals.", step: "03" },
  { icon: Clock, title: "Flexible Learning", desc: "Self-paced curriculum with live sessions, recordings, and 24/7 community access.", step: "04" },
  { icon: BadgeCheck, title: "Certifications", desc: "Earn industry-recognized certificates that validate your skills to employers.", step: "05" },
];

export default function WhyChooseUs() {
  return (
    <SectionWrapper id="why-us">
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent-500/5 rounded-full blur-[120px] -z-10" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading badge="Why Choose Us" title="Your Success Is Our Mission" subtitle="We go beyond traditional education to provide a complete ecosystem for your career growth." />

        <div className="relative max-w-4xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-brand-500/40 via-brand-400/20 to-transparent hidden sm:block" />

          {benefits.map((item, i) => {
            const isLeft = i % 2 === 0;
            return (
              <motion.div
                key={i}
                className={`relative flex items-start gap-6 mb-12 last:mb-0 sm:gap-8 ${isLeft ? "md:flex-row" : "md:flex-row-reverse"}`}
                initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                {/* Content */}
                <div className={`flex-1 ${isLeft ? "md:text-right" : "md:text-left"}`}>
                  <div className={`glass rounded-2xl p-6 group hover:border-brand-500/30 transition-all duration-300 inline-block w-full`}>
                    <div className={`flex items-center gap-3 mb-3 ${isLeft ? "md:flex-row-reverse" : ""}`}>
                      <div className="w-10 h-10 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center shrink-0 group-hover:bg-brand-500/20 transition-colors">
                        <item.icon className="w-5 h-5 text-brand-400" />
                      </div>
                      <h3 className="text-lg font-bold text-white font-[family-name:var(--font-sora)]">{item.title}</h3>
                    </div>
                    <p className="text-sm text-surface-200/60 leading-relaxed">{item.desc}</p>
                  </div>
                </div>

                {/* Timeline dot */}
                <div className="hidden sm:flex items-center justify-center shrink-0 relative z-10">
                  <div className="w-12 h-12 rounded-full bg-surface-950 border-2 border-brand-500/40 flex items-center justify-center">
                    <span className="text-xs font-bold text-brand-400 font-[family-name:var(--font-sora)]">{item.step}</span>
                  </div>
                </div>

                {/* Spacer for opposite side */}
                <div className="flex-1 hidden md:block" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
