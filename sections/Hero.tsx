"use client";

import { motion } from "framer-motion";
import { Sparkles, Brain, Code, Database, Play, ArrowRight, Users, BookOpen, Trophy } from "lucide-react";
import Button from "@/components/Button";

const floatingCards = [
  {
    icon: Code,
    title: "Web Dev",
    className: "top-16 right-8",
  },
  {
    icon: Brain,
    title: "AI / ML",
    className: "top-52 right-0",
  },
  {
    icon: Database,
    title: "Data Science",
    className: "bottom-20 right-10",
  },
];

const stats = [
  {
    icon: Users,
    value: "10K+",
    label: "Active Learners",
  },
  {
    icon: BookOpen,
    value: "200+",
    label: "Expert Courses",
  },
  {
    icon: Trophy,
    value: "95%",
    label: "Placement Rate",
  },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#050816]"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-indigo-500/10 blur-[100px] rounded-full" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-8"
            >
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span className="text-sm text-white/80 font-medium">
                #1 EdTech Platform in India
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[0.95] tracking-tight text-white"
            >
              Build Your
              <br />
              <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">
                Future
              </span>
              <br />
              With Industry-
              <br />
              <span className="bg-gradient-to-r from-cyan-300 via-blue-300 to-indigo-300 bg-clip-text text-transparent">
                Ready Skills
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mt-8 text-lg leading-relaxed text-white/70 max-w-xl"
            >
              Master cutting-edge technologies with expert mentors,
              real-world projects, and guaranteed placement support.
              Your journey to tech excellence starts here.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="flex flex-wrap gap-4 mt-10"
            >
              <Button variant="primary" size="lg">
                Explore Programs
                <ArrowRight className="w-5 h-5" />
              </Button>

              <Button variant="secondary" size="lg">
                <Play className="w-5 h-5" />
                Watch Demo
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
              className="grid grid-cols-3 gap-4 mt-14 max-w-xl"
            >
              {stats.map((item, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-4 hover:border-blue-400/30 transition-all duration-300"
                >
                  <item.icon className="w-5 h-5 text-blue-400 mb-3" />
                  <h3 className="text-2xl font-bold text-white">
                    {item.value}
                  </h3>
                  <p className="text-sm text-white/60 mt-1">
                    {item.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right */}
          <div className="relative h-[600px] hidden lg:flex items-center justify-center">
            {/* Orbit Rings */}
            <div className="absolute w-[420px] h-[420px] border border-white/10 rounded-full" />
            <div className="absolute w-[320px] h-[320px] border border-white/10 rounded-full" />
            <div className="absolute w-[220px] h-[220px] border border-white/10 rounded-full" />

            {/* Center Glow */}
            <motion.div
              animate={{
                scale: [1, 1.08, 1],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative w-28 h-28 rounded-full bg-gradient-to-br from-blue-400 via-cyan-300 to-indigo-500 flex items-center justify-center shadow-[0_0_80px_rgba(59,130,246,0.6)]"
            >
              <Sparkles className="w-10 h-10 text-white" />
            </motion.div>

            {/* Floating Cards */}
            {floatingCards.map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{
                  opacity: 1,
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 4 + i,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className={`absolute ${card.className} rounded-2xl border border-white/10 bg-white/[0.05] backdrop-blur-xl px-5 py-4 flex items-center gap-3 hover:border-blue-400/30 hover:bg-white/[0.08] transition-all duration-300`}
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-400/20 flex items-center justify-center border border-white/10">
                  <card.icon className="w-5 h-5 text-blue-300" />
                </div>

                <span className="text-white font-medium whitespace-nowrap">
                  {card.title}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
