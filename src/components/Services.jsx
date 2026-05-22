import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Megaphone,
  PenTool,
  Search,
  UserCheck,
  ArrowUpRight,
} from "lucide-react";

import socialImg from "../assets/social.jpg";

function Services() {
  const [active, setActive] = useState(0);
  const cardRefs = useRef([]);

  const services = [
    {
      icon: Megaphone,
      title: "Social Media Marketing",
      desc: "We manage and grow Instagram & social media accounts with monthly strategies, engaging posts, reels, stories, and consistent brand presence.",
      goal: "Increase visibility, followers & engagement",
      features: [
        "Instagram growth strategy",
        "Reels, stories & post planning",
        "Content calendar & consistency",
        "Community engagement & insights",
      ],
      image: socialImg,
    },
    {
      icon: PenTool,
      title: "Content Marketing",
      desc: "Creative content that attracts and retains audiences — including post designs, reels, captions, hashtags, and brand storytelling.",
      goal: "Build brand awareness & trust",
      features: [
        "Scroll-stopping creatives",
        "Brand storytelling",
        "Captions & hashtag strategy",
        "Visual consistency",
      ],
      image:
        "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&fit=crop",
    },
    {
      icon: Search,
      title: "SEO Optimization",
      desc: "We improve your website’s Google visibility through optimized content and SEO strategies that drive long-term organic traffic.",
      goal: "Increase online discovery & traffic",
      features: [
        "Keyword research",
        "On-page SEO optimization",
        "SEO-friendly content",
        "Performance tracking",
      ],
      image:
        "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=1200&fit=crop",
    },
    {
      icon: UserCheck,
      title: "Personal Branding",
      desc: "We help professionals, creators, and entrepreneurs build a strong personal identity with optimized profiles and expert positioning.",
      goal: "Turn profiles into powerful brands",
      features: [
        "Profile optimization",
        "Personal content strategy",
        "Authority positioning",
        "Audience trust building",
      ],
      image:
        "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1200&fit=crop",
    },
  ];

  /* Detect active card on scroll */
  useEffect(() => {
    const onScroll = () => {
      const center = window.innerHeight / 2;
      let closest = 0;
      let minDist = Infinity;

      cardRefs.current.forEach((el, index) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const dist = Math.abs(rect.top + rect.height / 2 - center);
        if (dist < minDist) {
          minDist = dist;
          closest = index;
        }
      });

      setActive(closest);
    };

    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="py-24 lg:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        {/* ===== Heading ===== */}
        <div className="max-w-3xl mb-16 lg:mb-24 ">
          <span className="text-xs tracking-[0.35em] text-orange-400 font-semibold">
            OUR SERVICES
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mt-4 mb-6">
            How We Help <span className="text-orange-400">Brands Grow</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
            Making brands grow and scale on Instagram and digital platforms
            through strategy, creativity, and performance-driven execution.
          </p>
        </div>

        {/* ===== Main Content ===== */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20">
          {/* Sticky Image */}
          <div className="hidden lg:block sticky top-28 h-[520px] rounded-3xl overflow-hidden shadow-2xl">
            <motion.img
              key={active}
              src={services[active].image}
              alt={services[active].title}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Cards */}
          <div className="space-y-14 sm:space-y-16 lg:space-y-20">
            {services.map((service, index) => {
              const Icon = service.icon;
              const isActive = active === index;

              return (
                <motion.div
                  key={index}
                  ref={(el) => (cardRefs.current[index] = el)}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-120px" }}
                  transition={{ duration: 0.6 }}
                  className={`rounded-3xl border overflow-hidden transition-all ${
                    isActive
                      ? "bg-white border-amber-300 shadow-xl"
                      : "bg-white/70 border-gray-200"
                  }`}
                >
                  {/* Mobile Image */}
                  <div className="block lg:hidden h-48 sm:h-56 w-full">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Card Content */}
                  <div className="p-6 sm:p-8">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-md">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-xl sm:text-2xl font-semibold text-gray-900">
                        {service.title}
                      </h3>
                    </div>

                    <p className="text-gray-600 leading-relaxed mb-5">
                      {service.desc}
                    </p>

                    {/* Features */}
                    <ul className="grid sm:grid-cols-2 gap-2 mb-5">
                      {service.features.map((item, i) => (
                        <li
                          key={i}
                          className="text-sm text-gray-600 flex items-center gap-2"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                          {item}
                        </li>
                      ))}
                    </ul>

                    <div className="inline-flex items-center gap-2 text-sm font-medium text-amber-600">
                      <ArrowUpRight className="w-4 h-4" />
                      {service.goal}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;
