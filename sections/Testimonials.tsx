"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import SectionWrapper from "@/components/SectionWrapper";
import SectionHeading from "@/components/SectionHeading";

const testimonials = [
  { name: "Priya Sharma", role: "Full Stack Developer at Google", rating: 5, text: "JG Uni transformed my career completely. The hands-on projects and expert mentorship gave me the confidence to crack my dream job at Google.", avatar: "PS" },
  { name: "Rahul Verma", role: "ML Engineer at Microsoft", rating: 5, text: "The AI/ML program is world-class. The curriculum is industry-aligned and the mentors are incredibly supportive. Best decision I ever made.", avatar: "RV" },
  { name: "Ananya Patel", role: "Data Analyst at Amazon", rating: 5, text: "From zero coding knowledge to a data analyst role at Amazon in 8 months. The structured learning path and placement support made it possible.", avatar: "AP" },
  { name: "Vikram Singh", role: "iOS Developer at Apple", rating: 5, text: "The app development track exceeded all my expectations. Real projects, real mentors, real results. I couldn't recommend JG Uni enough.", avatar: "VS" },
  { name: "Sneha Reddy", role: "UX Designer at Figma", rating: 5, text: "The UI/UX program taught me design thinking at its core. The portfolio I built during the course directly helped me land my role at Figma.", avatar: "SR" },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const visibleCount = 3;

  const next = () => setCurrent((p) => (p + 1) % testimonials.length);
  const prev = () => setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length);

  const getVisible = () => {
    const items = [];
    for (let i = 0; i < visibleCount; i++) {
      items.push(testimonials[(current + i) % testimonials.length]);
    }
    return items;
  };

  return (
    <SectionWrapper id="testimonials">
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-brand-600/5 rounded-full blur-[120px] -z-10" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading badge="Testimonials" title="What Our Students Say" subtitle="Hear from thousands of successful graduates who transformed their careers with JG Uni." />

        {/* Desktop grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 mb-8">
          <AnimatePresence mode="popLayout">
            {getVisible().map((t, i) => (
              <motion.div
                key={`${t.name}-${current}`}
                className="glass rounded-2xl p-7 flex flex-col"
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <Quote className="w-8 h-8 text-brand-500/30 mb-4" />
                <p className="text-surface-200/80 leading-relaxed mb-6 flex-1 text-sm">{t.text}</p>
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-sm font-bold text-white">{t.avatar}</div>
                  <div>
                    <div className="text-sm font-semibold text-white">{t.name}</div>
                    <div className="text-xs text-surface-200/50">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Mobile single card */}
        <div className="md:hidden mb-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              className="glass rounded-2xl p-7"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.3 }}
            >
              <Quote className="w-8 h-8 text-brand-500/30 mb-4" />
              <p className="text-surface-200/80 leading-relaxed mb-6 text-sm">{testimonials[current].text}</p>
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonials[current].rating)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-sm font-bold text-white">{testimonials[current].avatar}</div>
                <div>
                  <div className="text-sm font-semibold text-white">{testimonials[current].name}</div>
                  <div className="text-xs text-surface-200/50">{testimonials[current].role}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-4">
          <motion.button onClick={prev} className="w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:bg-white/10 transition-colors" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} aria-label="Previous testimonial">
            <ChevronLeft className="w-5 h-5" />
          </motion.button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setCurrent(i)} className={`w-2 h-2 rounded-full transition-all duration-300 ${i === current ? "bg-brand-400 w-6" : "bg-white/20 hover:bg-white/40"}`} aria-label={`Go to testimonial ${i + 1}`} />
            ))}
          </div>
          <motion.button onClick={next} className="w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:bg-white/10 transition-colors" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} aria-label="Next testimonial">
            <ChevronRight className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </SectionWrapper>
  );
}
