
"use client";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import { useId } from "react";

const infinityPath = `
  M 400 200
  C 310 70, 220 70, 155 115
  C 55 185, 105 315, 205 315
  C 300 315, 345 225, 400 200
  C 455 175, 500 85, 595 85
  C 695 85, 745 215, 645 285
  C 580 330, 490 330, 400 200
`;

export default function InfinityGraphic() {
  const reduceMotion = useReducedMotion();

  // Unique IDs prevent SVG gradient/filter conflicts
  // if the component appears more than once.
  const id = useId().replace(/:/g, "");

  const gradientId = `infinityGradient-${id}`;
  const glowId = `infinityGlow-${id}`;
  const lightGlowId = `movingLightGlow-${id}`;

  return (
    <motion.div
      className="relative mx-auto w-full max-w-[780px]"
      whileHover={
        reduceMotion
          ? undefined
          : { scale: 1.04 }
      }
      transition={{ duration: 0.4 }}
    >
      <svg
        viewBox="0 0 800 400"
        className="h-auto w-full overflow-visible"
        role="img"
        aria-label="Animated DevOps and DevSecOps infinity loop"
      >
        <defs>
          {/* Original purple-blue-cyan gradient */}
          <linearGradient
            id={gradientId}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop
              offset="0%"
              stopColor="#A855F7"
            />

            <stop
              offset="35%"
              stopColor="#4F46E5"
            />

            <stop
              offset="65%"
              stopColor="#06B6D4"
            />

            <stop
              offset="100%"
              stopColor="#2563EB"
            />
          </linearGradient>

          {/* Infinity glow */}
          <filter
            id={glowId}
            x="-50%"
            y="-50%"
            width="200%"
            height="200%"
          >
            <feGaussianBlur stdDeviation="10" />
          </filter>

          {/* Moving ball glow */}
          <filter
            id={lightGlowId}
            x="-200%"
            y="-200%"
            width="500%"
            height="500%"
          >
            <feGaussianBlur stdDeviation="5" />
          </filter>
        </defs>

        {/* Outer neon glow */}
        <path
          d={infinityPath}
          fill="none"
          stroke="#06B6D4"
          strokeWidth="75"
          opacity="0.25"
          filter={`url(#${glowId})`}
        />

        {/* Main infinity ribbon */}
        <path
          d={infinityPath}
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth="62"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Animated glowing ball */}
        {!reduceMotion && (
          <g>
            {/* Outer glow */}
            <circle
              r="17"
              fill="#22D3EE"
              opacity="0.65"
              filter={`url(#${lightGlowId})`}
            >
              <animateMotion
                dur="5s"
                repeatCount="indefinite"
                path={infinityPath}
              />
            </circle>

            {/* Cyan halo */}
            <circle
              r="11"
              fill="#67E8F9"
              opacity="0.5"
            >
              <animateMotion
                dur="5s"
                repeatCount="indefinite"
                path={infinityPath}
              />
            </circle>

            {/* White center */}
            <circle
              r="6"
              fill="#FFFFFF"
              style={{
                filter:
                  "drop-shadow(0 0 8px #22D3EE)",
              }}
            >
              <animateMotion
                dur="5s"
                repeatCount="indefinite"
                path={infinityPath}
              />
            </circle>
          </g>
        )}

        {/* DevOps - left loop */}
        <motion.text
          className="infinity-label"
          x="205"
          y="205"
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize="29"
          fontWeight="bold"
          animate={
            reduceMotion
              ? undefined
              : {
                  opacity: [1, 0.85, 1],
                }
          }
          transition={{
            duration: 3,
            repeat: Infinity,
          }}
        >
          DevOps
        </motion.text>

        {/* DevSecOps - right loop */}
        <motion.text
          className="infinity-label"
          x="585"
          y="205"
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize="27"
          fontWeight="bold"
          animate={
            reduceMotion
              ? undefined
              : {
                  opacity: [1, 0.85, 1],
                }
          }
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: 1,
          }}
        >
          DevSecOps
        </motion.text>
      </svg>
    </motion.div>
  );
}
