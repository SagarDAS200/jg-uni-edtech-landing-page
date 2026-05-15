"use client";

import { type ReactNode } from "react";
import { motion } from "framer-motion";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  href?: string;
  onClick?: () => void;
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  href,
  onClick,
}: ButtonProps) {

  const baseClasses = `
    relative
    inline-flex
    items-center
    justify-center
    gap-2
    overflow-hidden
    rounded-2xl
    font-semibold
    transition-all
    duration-300
    ease-out
    cursor-pointer
    select-none
    group
    will-change-transform
  `;

  const sizeClasses = {
    sm: "px-5 py-2.5 text-sm",
    md: "px-6 py-3 text-[15px]",
    lg: "px-8 py-4 text-base",
  };

  const variantClasses = {
    primary: `
      text-white
      bg-gradient-to-r
      from-brand-700
      via-brand-600
      to-blue-500

      border
      border-white/[0.08]

      shadow-[0_10px_40px_rgba(59,130,246,0.22)]

      hover:shadow-[0_15px_55px_rgba(59,130,246,0.38)]
      hover:brightness-110
      hover:border-white/[0.14]
    `,

    secondary: `
      text-surface-200
      bg-white/[0.04]

      border
      border-white/[0.08]

      backdrop-blur-xl

      hover:text-white
      hover:bg-white/[0.08]
      hover:border-white/[0.14]
      hover:shadow-[0_10px_35px_rgba(255,255,255,0.08)]
    `,

    ghost: `
      text-surface-300
      hover:text-white
      hover:bg-white/[0.05]
    `,
  };

  const classes = `
    ${baseClasses}
    ${sizeClasses[size]}
    ${variantClasses[variant]}
    ${className}
  `;

  const MotionComponent = href ? motion.a : motion.button;

  return (
    <MotionComponent
      href={href}
      onClick={onClick}
      className={classes}
      whileHover={{
        y: -4,
        scale: 1.03,
      }}
      whileTap={{
        scale: 0.97,
      }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 18,
      }}
    >

      {/* Shine animation */}
      <span className="absolute inset-0 overflow-hidden rounded-2xl">
        <span
          className="
            absolute
            top-0
            left-[-120%]
            h-full
            w-[60%]
            rotate-12
            bg-gradient-to-r
            from-transparent
            via-white/20
            to-transparent
            transition-all
            duration-1000
            group-hover:left-[140%]
          "
        />
      </span>

      {/* Button content */}
      <span className="relative z-10 flex items-center gap-2">
        {children}
      </span>

    </MotionComponent>
  );
}