"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { GraduationCap, Target, Globe, Award, Users, Zap } from "lucide-react";
import SectionWrapper from "@/components/SectionWrapper";
import SectionHeading from "@/components/SectionHeading";

const metrics = [
  { value: 10000, suffix: "+", label: "Students Enrolled", icon: Users },
  { value: 500, suffix: "+", label: "Expert Mentors", icon: GraduationCap },
  { value: 95, suffix: "%", label: "Placement Rate", icon: Target },
  { value: 50, suffix: "+", label: "Countries Reached", icon: Globe },
];

const highlights = [
  { icon: Award, title: "Industry-Aligned Curriculum", desc: "Courses co-designed with hiring managers from leading tech companies to match real job requirements." },
  { icon: Zap, title: "Project-Based Learning", desc: "Build portfolio-worthy projects from week one with code reviews and mentorship at every step." },
  { icon: Globe, title: "Global Community", desc: "Join a network of 10,000+ learners and alumni across 50+ countries collaborating and growing together." },
];

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else { setCount(Math.floor(start)); }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, target]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

export default function About() {
  return (
    <SectionWrapper id="about" className="relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-violet-700/[0.04] rounded-full blur-[120px] -z-10" />
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <SectionHeading badge="About Us" title="Empowering the Next Generation of Innovators" subtitle="Bridging the gap between academic learning and industry demands with structured, mentor-led programs." />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 mb-16">
          {metrics.map((metric, i) => (
            <motion.div
              key={i}
              className="glass rounded-2xl p-6 text-center group hover:border-white/[0.1] transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -3 }}
            >
              <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/[0.04] border border-white/[0.06] mb-4 group-hover:bg-white/[0.06] transition-colors duration-300">
                <metric.icon className="w-5 h-5 text-brand-400" />
              </div>
              <div className="text-2xl md:text-3xl font-bold text-white font-[family-name:var(--font-sora)] mb-1">
                <AnimatedCounter target={metric.value} suffix={metric.suffix} />
              </div>
              <div className="text-xs text-surface-300/50">{metric.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-5 md:gap-6">
          {highlights.map((item, i) => (
            <motion.div
              key={i}
              className="relative glass rounded-2xl p-7 group overflow-hidden hover:border-white/[0.1] transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 + i * 0.1 }}
              whileHover={{ y: -3 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-brand-500/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative">
                <div className="w-12 h-12 rounded-xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-center mb-5 group-hover:bg-white/[0.06] transition-all duration-300">
                  <item.icon className="w-6 h-6 text-brand-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2.5 font-[family-name:var(--font-sora)]">{item.title}</h3>
                <p className="text-sm text-surface-300/55 leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
