"use client";

import { motion } from "framer-motion";
import {
  Code,
  Brain,
  Database,
  Smartphone,
  Cloud,
  Palette,
  ArrowUpRight,
} from "lucide-react";

import SectionWrapper from "@/components/SectionWrapper";
import SectionHeading from "@/components/SectionHeading";

const programs = [
  {
    icon: Code,
    title: "Web Development",
    desc: "Master React, Next.js, Node.js and production-grade full-stack architecture.",
    color: "from-blue-500/25 via-cyan-400/10 to-transparent",
    glow: "group-hover:shadow-blue-500/25",
    iconColor: "text-cyan-300",
  },
  {
    icon: Brain,
    title: "AI & Machine Learning",
    desc: "Build intelligent systems using deep learning, NLP, computer vision and GenAI.",
    color: "from-violet-500/25 via-fuchsia-400/10 to-transparent",
    glow: "group-hover:shadow-fuchsia-500/25",
    iconColor: "text-fuchsia-300",
  },
  {
    icon: Database,
    title: "Data Science",
    desc: "Analyze, visualize and model data using Python, statistics and ML workflows.",
    color: "from-emerald-500/25 via-teal-400/10 to-transparent",
    glow: "group-hover:shadow-emerald-500/25",
    iconColor: "text-emerald-300",
  },
  {
    icon: Smartphone,
    title: "App Development",
    desc: "Create performant cross-platform applications using Flutter and React Native.",
    color: "from-orange-500/25 via-amber-400/10 to-transparent",
    glow: "group-hover:shadow-orange-500/25",
    iconColor: "text-orange-300",
  },
  {
    icon: Cloud,
    title: "Cloud Computing",
    desc: "Deploy scalable systems using AWS, Docker, Kubernetes and cloud-native tooling.",
    color: "from-sky-500/25 via-indigo-400/10 to-transparent",
    glow: "group-hover:shadow-sky-500/25",
    iconColor: "text-sky-300",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    desc: "Design premium interfaces, scalable design systems and intuitive experiences.",
    color: "from-rose-500/25 via-pink-400/10 to-transparent",
    glow: "group-hover:shadow-rose-500/25",
    iconColor: "text-rose-300",
  },
];

export default function Programs() {
  return (
    <SectionWrapper id="programs">

      {/* Background glow */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[140px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <SectionHeading
          badge="Our Programs"
          title="Industry-Ready Skill Tracks"
          subtitle="Specialized programs designed with modern industry standards, hands-on projects and expert mentorship."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">

          {programs.map((prog, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.55,
                delay: i * 0.08,
              }}
              whileHover={{
                y: -10,
                scale: 1.025,
              }}
              className={`
                relative
                overflow-hidden
                rounded-3xl
                border
                border-white/[0.07]
                bg-white/[0.03]
                backdrop-blur-xl
                p-7
                transition-all
                duration-500
                group
                shadow-[0_0_0_rgba(0,0,0,0)]
                hover:border-white/[0.12]
                hover:bg-white/[0.045]
                hover:shadow-2xl
                ${prog.glow}
              `}
            >

              {/* Animated gradient layer */}
              <div
                className={`
                  absolute
                  inset-0
                  opacity-0
                  group-hover:opacity-100
                  transition-opacity
                  duration-700
                  bg-gradient-to-br
                  ${prog.color}
                `}
              />

              {/* Top blur glow */}
              <div
                className="
                  absolute
                  -top-10
                  right-0
                  w-32
                  h-32
                  rounded-full
                  bg-white/5
                  blur-3xl
                  opacity-0
                  group-hover:opacity-100
                  transition-opacity
                  duration-700
                "
              />

              {/* Content */}
              <div className="relative z-10">

                {/* Icon */}
                <div
                  className="
                    w-16
                    h-16
                    rounded-2xl
                    border
                    border-white/[0.08]
                    bg-white/[0.04]
                    flex
                    items-center
                    justify-center
                    mb-6
                    transition-all
                    duration-500
                    group-hover:scale-110
                    group-hover:rotate-3
                    group-hover:bg-white/[0.08]
                  "
                >
                  <prog.icon
                    className={`w-8 h-8 ${prog.iconColor} transition-all duration-500 group-hover:scale-110`}
                  />
                </div>

                {/* Title */}
                <h3
                  className="
                    text-2xl
                    font-bold
                    text-white
                    mb-3
                    tracking-tight
                    font-[family-name:var(--font-sora)]
                  "
                >
                  {prog.title}
                </h3>

                {/* Description */}
                <p
                  className="
                    text-sm
                    leading-relaxed
                    text-surface-300/75
                  "
                >
                  {prog.desc}
                </p>

                {/* CTA */}
                <div
                  className="
                    mt-6
                    flex
                    items-center
                    gap-2
                    text-sm
                    font-medium
                    text-brand-300
                    opacity-70
                    transition-all
                    duration-300
                    group-hover:opacity-100
                  "
                >
                  <span>Explore Track</span>

                  <ArrowUpRight
                    className="
                      w-4
                      h-4
                      transition-transform
                      duration-300
                      group-hover:translate-x-1
                      group-hover:-translate-y-1
                    "
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
