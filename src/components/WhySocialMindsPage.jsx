import React from "react";
import { motion } from "framer-motion";
import { 
  TrendingUp, 
  Instagram, 
  BarChart3, 
  Palette, 
  FileText, 
  Users 
} from "lucide-react";

function WhySocialMindsPage() {
  const reasons = [
    {
      title: "Growth-Focused Strategy",
      desc: "We focus on real growth and lead generation that helps businesses scale.",
      icon: TrendingUp,
      color: {
        bg: "bg-orange-10",
        bgHover: "group-hover:from-orange-100 group-hover:to-orange-50",
        iconBg: "bg-orange-100",
        iconText: "text-orange-500",
        iconHoverBg: "group-hover:bg-orange-500",
        titleHover: "group-hover:text-orange-500",
        border: "from-orange-100 to-orange-50",
        glow: "bg-orange-400/20",
      }
    },
    {
      title: "Instagram-First Expertise",
      desc: "We specialize in Instagram strategies and reels that connect with audiences.",
      icon: Instagram,
      color: {
        bg: "bg-pink-50",
        bgHover: "group-hover:from-pink-100 group-hover:to-pink-50",
        iconBg: "bg-pink-100",
        iconText: "text-pink-500",
        iconHoverBg: "group-hover:bg-pink-500",
        titleHover: "group-hover:text-pink-500",
        border: "from-pink-100 to-pink-50",
        glow: "bg-pink-400/20",
      }
    },
    {
      title: "Creative + Data-Driven",
      desc: "Every campaign blends creativity with analytics for meaningful results.",
      icon: BarChart3,
      color: {
        bg: "bg-violet-50",
        bgHover: "group-hover:from-violet-100 group-hover:to-violet-50",
        iconBg: "bg-violet-100",
        iconText: "text-violet-500",
        iconHoverBg: "group-hover:bg-violet-500",
        titleHover: "group-hover:text-violet-500",
        border: "from-violet-100 to-violet-50",
        glow: "bg-violet-400/20",
      }
    },
    {
      title: "Strong Brand Consistency",
      desc: "We maintain consistent brand identity across all platforms.",
      icon: Palette,
      color: {
        bg: "bg-cyan-50",
        bgHover: "group-hover:from-cyan-100 group-hover:to-cyan-50",
        iconBg: "bg-cyan-100",
        iconText: "text-cyan-500",
        iconHoverBg: "group-hover:bg-cyan-500",
        titleHover: "group-hover:text-cyan-500",
        border: "from-cyan-100 to-cyan-50",
        glow: "bg-cyan-400/20",
      }
    },
    {
      title: "Transparent Reporting",
      desc: "Clear insights and simple performance reports — no confusing metrics.",
      icon: FileText,
      color: {
        bg: "bg-emerald-50",
        bgHover: "group-hover:from-emerald-100 group-hover:to-emerald-50",
        iconBg: "bg-emerald-100",
        iconText: "text-emerald-500",
        iconHoverBg: "group-hover:bg-emerald-500",
        titleHover: "group-hover:text-emerald-500",
        border: "from-emerald-100 to-emerald-50",
        glow: "bg-emerald-400/20",
      }
    },
    {
      title: "Trusted by Growing Brands",
      desc: "Startups and businesses trust us to grow their digital presence.",
      icon: Users,
      color: {
        bg: "bg-amber-50",
        bgHover: "group-hover:from-amber-100 group-hover:to-amber-50",
        iconBg: "bg-amber-100",
        iconText: "text-amber-500",
        iconHoverBg: "group-hover:bg-amber-200",
        titleHover: "group-hover:text-amber-500",
        border: "from-amber-100 to-amber-50",
        glow: "bg-amber-400/20",
      }
    },
  ];

  const row1 = reasons.slice(0, 3);
  const row2 = reasons.slice(3, 5);
  const row3 = reasons.slice(5, 6);

  const HexagonCard = ({ reason, delay }) => {
    const IconComponent = reason.icon;
    const c = reason.color;

    return (
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.9 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, delay: delay }}
        viewport={{ once: true }}
        whileHover={{ 
          y: -10,
          scale: 1.05,
          transition: { duration: 0.3 }
        }}
        className="group relative cursor-pointer"
      >
        {/* Hexagon Container */}
        <div 
          className="relative w-44 h-52 sm:w-52 sm:h-60 md:w-56 md:h-64 lg:w-64 lg:h-72"
          style={{
            clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
          }}
        >
          {/* Colored Border */}
          <div 
            className={`absolute inset-0 bg-gradient-to-br ${c.border} transition-all duration-300`}
          />
          
          {/* Background with hover effect */}
          <div 
            className={`absolute inset-[3px] bg-gradient-to-br from-white to-${c.bg} ${c.bgHover}
                       transition-all duration-300`}
            style={{
              clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
            }}
          />

          {/* Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center p-4 sm:p-5 md:p-6 text-center z-10">
            {/* Icon Badge */}
            <div className={`w-11 h-11 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full 
                            ${c.iconBg} ${c.iconText}
                            flex items-center justify-center mb-2 sm:mb-3
                            ${c.iconHoverBg} group-hover:text-white 
                            group-hover:scale-110 group-hover:rotate-12
                            transition-all duration-300 shadow-md group-hover:shadow-lg`}>
              <IconComponent className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7" />
            </div>

            {/* Title */}
            <h3 className={`text-sm sm:text-base md:text-lg font-bold mb-1 sm:mb-2 
                           ${c.titleHover} transition-colors duration-300 
                           leading-tight px-1 sm:px-2 text-gray-800`}>
              {reason.title}
            </h3>

            {/* Description */}
            <p className="text-gray-600 text-xs md:text-sm leading-relaxed px-1 sm:px-2 line-clamp-3">
              {reason.desc}
            </p>
          </div>
        </div>

        {/* Glow Effect */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10">
          <div 
            className={`w-full h-full ${c.glow} blur-xl`}
            style={{
              clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
            }}
          />
        </div>
      </motion.div>
    );
  };

  return (
    <section className="bg-white text-black py-16 sm:py-20 md:py-24 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 md:mb-20"
        >
          <span className="text-orange-400 font-semibold text-xs sm:text-sm uppercase tracking-widest">
            Why Us
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2">
            Why Choose <span className="text-orange-400">Social Minds</span>
          </h2>
          <p className="mt-3 sm:mt-4 text-base sm:text-lg text-gray-700 px-4">
            Because growth needs strategy, creativity, and consistency — not
            guesswork.
          </p>
        </motion.div>

        {/* Desktop: Pyramid Layout (lg+) */}
        <div className="hidden lg:flex flex-col items-center">
          {/* Row 1 - 3 cards */}
          <div className="flex justify-center gap-6 xl:gap-8">
            {row1.map((reason, index) => (
              <HexagonCard 
                key={index} 
                reason={reason} 
                delay={index * 0.1}
              />
            ))}
          </div>

          {/* Row 2 - 2 cards */}
          <div className="flex justify-center gap-6 xl:gap-8 -mt-8 xl:-mt-10">
            {row2.map((reason, index) => (
              <HexagonCard 
                key={index + 3} 
                reason={reason} 
                delay={(index + 3) * 0.1}
              />
            ))}
          </div>

          {/* Row 3 - 1 card */}
          <div className="flex justify-center -mt-8 xl:-mt-10">
            {row3.map((reason, index) => (
              <HexagonCard 
                key={index + 5} 
                reason={reason} 
                delay={(index + 5) * 0.1}
              />
            ))}
          </div>
        </div>

        {/* Tablet: 3-3 Layout (md to lg) */}
        <div className="hidden md:flex lg:hidden flex-col items-center">
          <div className="flex justify-center gap-4">
            {reasons.slice(0, 3).map((reason, index) => (
              <HexagonCard 
                key={index} 
                reason={reason} 
                delay={index * 0.1}
              />
            ))}
          </div>
          <div className="flex justify-center gap-4 -mt-6">
            {reasons.slice(3, 6).map((reason, index) => (
              <HexagonCard 
                key={index + 3} 
                reason={reason} 
                delay={(index + 3) * 0.1}
              />
            ))}
          </div>
        </div>

        {/* Mobile: 2-2-2 Layout (sm to md) */}
        <div className="hidden sm:flex md:hidden flex-col items-center">
          <div className="flex justify-center gap-2">
            {reasons.slice(0, 2).map((reason, index) => (
              <HexagonCard 
                key={index} 
                reason={reason} 
                delay={index * 0.1}
              />
            ))}
          </div>
          <div className="flex justify-center gap-2 -mt-5">
            {reasons.slice(2, 4).map((reason, index) => (
              <HexagonCard 
                key={index + 2} 
                reason={reason} 
                delay={(index + 2) * 0.1}
              />
            ))}
          </div>
          <div className="flex justify-center gap-2 -mt-5">
            {reasons.slice(4, 6).map((reason, index) => (
              <HexagonCard 
                key={index + 4} 
                reason={reason} 
                delay={(index + 4) * 0.1}
              />
            ))}
          </div>
        </div>

        {/* Extra Small: Single Column */}
        <div className="flex sm:hidden flex-col items-center gap-2">
          {reasons.map((reason, index) => (
            <HexagonCard 
              key={index} 
              reason={reason} 
              delay={index * 0.08}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhySocialMindsPage;