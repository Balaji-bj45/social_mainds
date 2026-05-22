import React from "react";
import { motion } from "framer-motion";
import {
  Lightbulb,
  Target,
  PenTool,
  TrendingUp,
  Rocket,
} from "lucide-react";

const steps = [
  {
    step: "01",
    icon: Lightbulb,
    title: "Discovery",
    desc: "We deep-dive into your brand, audience, competitors, and business objectives.",
    color: "text-yellow-500",
    hoverBg: "group-hover:bg-yellow-100",
    hoverText: "group-hover:text-yellow-300",
    offsetUp: true,
  },
  {
    step: "02",
    icon: Target,
    title: "Strategy Planning",
    desc: "We craft a clear roadmap for social media, content, and digital growth.",
    color: "text-orange-500",
    hoverBg: "group-hover:bg-orange-200",
    hoverText: "group-hover:text-orange-300",
    offsetUp: false,
  },
  {
    step: "03",
    icon: PenTool,
    title: "Content Creation",
    desc: "High-quality posts, reels, captions, hashtags, and brand visuals are produced.",
    color: "text-cyan-500",
    hoverBg: "group-hover:bg-cyan-100",
    hoverText: "group-hover:text-cyan-300",
    offsetUp: true,
  },
  {
    step: "04",
    icon: TrendingUp,
    title: "Execution & Optimization",
    desc: "Content is published, analyzed, and optimized using real-time performance data.",
    color: "text-indigo-500",
    hoverBg: "group-hover:bg-indigo-100",
    hoverText: "group-hover:text-indigo-300",
    offsetUp: false,
  },
  {
    step: "05",
    icon: Rocket,
    title: "Growth & Scaling",
    desc: "We scale reach, engagement, and leads for sustainable long-term growth.",
    color: "text-pink-500",
    hoverBg: "group-hover:bg-pink-100",
    hoverText: "group-hover:text-pink-300",
    offsetUp: true,
  },
];

function Process() {
  return (
    <section className="relative py-12 sm:py-16 lg:py-20 bg-white overflow-hidden">
      
      {/* Curved dotted path - Desktop only */}
      <svg
        className="absolute top-1/2 left-0 w-full -translate-y-1/2 hidden lg:block"
        viewBox="0 0 1440 220"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d="M0 110 C 240 40, 480 180, 720 110 C 960 40, 1200 180, 1440 110"
          stroke="#E5E7EB"
          strokeWidth="2"
          strokeDasharray="6 6"
        />
      </svg>

      {/* Vertical dotted line - Mobile & Tablet */}
      <div className="absolute left-1/2 top-48 bottom-24 w-px border-l-2 border-dashed border-gray-200 -translate-x-1/2 lg:hidden" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 lg:mb-24"
        >
          <span className="inline-block w-10 sm:w-12 h-1 bg-orange-500 rounded-full mb-4 sm:mb-6" />
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
            Our Proven <span className="text-amber-500">Process</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-600 px-4 sm:px-0">
            A structured, transparent workflow that turns ideas into consistent
            digital growth.
          </p>
        </motion.div>

        {/* Steps - Mobile: 1 col, Tablet: 2 cols, Desktop: 5 cols */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-6 lg:gap-2 relative z-10">
          {steps.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className={`
                  relative flex justify-center
                  ${item.offsetUp ? "lg:mt-24" : "lg:mb-24"}
                  group
                `}
              >
                {/* Step number */}
                <span
                  className={`
                    absolute -top-12 sm:-top-14 lg:-top-20
                    text-5xl sm:text-6xl lg:text-7xl font-bold
                    text-gray-100 select-none
                    transition-colors duration-300
                    ${item.hoverText}
                  `}
                >
                  {item.step}
                </span>

                {/* Hexagon Card */}
                <motion.div
                  whileHover={{ y: -10, scale: 1.04 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className={`
                    hex-card
                    bg-gray-100/50
                    border 
                    shadow-orange-400
                    flex flex-col items-center justify-center
                    text-center px-4 sm:px-5 lg:px-6
                    transition-colors duration-300
                    ${item.hoverBg}
                  `}
                >
                  <div className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 mb-3 lg:mb-4 rounded-xl lg:rounded-2xl bg-white flex items-center justify-center shadow-sm">
                    <Icon className={`w-5 h-5 sm:w-6 sm:h-6 lg:w-8 lg:h-8 ${item.color}`} />
                  </div>

                  <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-1.5 lg:mb-2">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>

                {/* Connector dot - Mobile only (between cards) */}
                {index < steps.length - 1 && (
                  <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-gray-300 sm:hidden" />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Responsive Hexagon shape */}
      <style>
        {`
          /* Mobile - Small hexagons */
          .hex-card {
            width: 200px;
            height: 200px;
            clip-path: polygon(
              25% 6%,
              75% 6%,
              100% 50%,
              75% 94%,
              25% 94%,
              0% 50%
            );
          }
          
          /* Small tablets and up */
          @media (min-width: 640px) {
            .hex-card {
              width: 220px;
              height: 220px;
            }
          }
          
          /* Medium tablets */
          @media (min-width: 768px) {
            .hex-card {
              width: 240px;
              height: 240px;
            }
          }
          
          /* Desktop */
          @media (min-width: 1024px) {
            .hex-card {
              width: 220px;
              height: 220px;
            }
          }
          
          /* Large Desktop */
          @media (min-width: 1280px) {
            .hex-card {
              width: 260px;
              height: 260px;
            }
          }
        `}
      </style>
    </section>
  );
}

export default Process;