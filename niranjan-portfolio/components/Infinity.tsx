
"use client";

import { motion } from "framer-motion";

const infinityPath = `
  M 400 200
  C 310 70, 220 70, 155 115
  C 55 185, 105 315, 205 315
  C 300 315, 345 225, 400 200
  C 455 175, 500 85, 595 85
  C 695 85, 745 215, 645 285
  C 580 330, 490 330, 400 200
`;

export default function Infinity() {
  return (
    <motion.div
      className="relative mx-auto w-full max-w-[780px]"
      whileHover={{ scale: 1.04 }}
      transition={{ duration: 0.4 }}
    >
      <svg
        viewBox="0 0 800 400"
        className="h-auto w-full overflow-visible"
        role="img"
        aria-label="Animated DevOps and DevSecOps infinity loop"
      >
        <defs>
          <linearGradient
            id="infinityGradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#A855F7" />
            <stop offset="35%" stopColor="#4F46E5" />
            <stop offset="65%" stopColor="#06B6D4" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>

          <filter id="infinityGlow" x="-50%" y="-50%"
            width="200%" height="200%">
            <feGaussianBlur stdDeviation="10" />
          </filter>
        </defs>

        {/* Outer neon glow */}
        <path
          d={infinityPath}
          fill="none"
          stroke="#06B6D4"
          strokeWidth="75"
          opacity="0.25"
          filter="url(#infinityGlow)"
        />

        {/* Main infinity ribbon */}
        <path
          d={infinityPath}
          fill="none"
          stroke="url(#infinityGradient)"
          strokeWidth="62"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Moving light */}
        <motion.path
          d={infinityPath}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray="35 965"
          initial={{ pathLength: 1 }}
          animate={{ strokeDashoffset: [0, -1000] }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            filter: "drop-shadow(0 0 10px #22D3EE)",
          }}
        />

        {/* DevOps text */}
        <motion.text
          x="210"
          y="205"
          textAnchor="middle"
          fill="white"
          fontSize="37"
          fontWeight="bold"
          animate={{ opacity: [1, 0.75, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          DevOps
        </motion.text>

        {/* DevSecOps text */}
        <motion.text
          x="590"
          y="205"
          textAnchor="middle"
          fill="white"
          fontSize="35"
          fontWeight="bold"
          animate={{ opacity: [1, 0.75, 1] }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: 1,
          }}
        >
          DevSecOps
        </motion.text>

        <g fill="#E2E8F0" fontSize="18" textAnchor="middle">
          <text x="205" y="65">Plan · Code</text>
          <text x="205" y="370">Build · Test</text>
          <text x="595" y="65">Release · Deploy</text>
          <text x="595" y="370">Secure · Monitor</text>
        </g>
      </svg>
    </motion.div>
  );
}
