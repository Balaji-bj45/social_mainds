import React from 'react'
import { useState } from "react";
import { motion } from "framer-motion";

function Services2() {
  const [activeService, setActiveService] = useState(0);

  const services = [
    {
      id: 1,
      title: "Social Media Marketing",
      shortTitle: "Social Media Marketing",
      description:
        "Complete Instagram management with content strategy, posting schedule, hashtag research, engagement management, and monthly analytics reports.",
      features: [
        "Content Calendar Creation",
        "Daily Posting & Scheduling",
        "Hashtag Strategy",
        "Community Management",
        "Monthly Analytics",
      ],
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M7 4V20M17 4V20M3 8H7M17 8H21M3 12H21M3 16H7M17 16H21M4 20H20C20.5523 20 21 19.5523 21 19V5C21 4.44772 20.5523 4 20 4H4C3.44772 4 3 4.44772 3 5V19C3 19.5523 3.44772 20 4 20Z"
          />
        </svg>
      ),
      image:
        "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 2,
      title: "Content Creation Studio",
      shortTitle: "Content Creation",
      description:
        "Professional content creation including high-quality reels, carousel posts, stories, and graphics that capture attention and drive engagement.",
      features: [
        "Professional Reels Production",
        "Carousel Design",
        "Story Templates",
        "Brand Visual Identity",
        "Trending Audio Integration",
      ],
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M15 10L19.5528 7.72361C19.8343 7.58281 20.1843 7.72361 20.3 8.02786C20.3633 8.18571 20.3633 8.36047 20.3 8.51833L18.5 13L20.3 17.4817C20.4157 17.7859 20.2828 18.1359 20.0003 18.2767L15.4472 20.5528C15.2843 20.6343 15.1095 20.6343 14.9517 20.5528L10 18V6L14.9517 3.44721C15.1095 3.36571 15.2843 3.36571 15.4472 3.44721L20.0003 5.72329C20.2828 5.86409 20.4157 6.21409 20.3 6.51833C20.2367 6.67618 20.1095 6.80329 19.9517 6.86666L15 9V10Z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M10 6L4 9V18L10 21V6Z"
          />
        </svg>
      ),
      image:
        "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 3,
      title: "SEO & Organic Growth",
      shortTitle: "SEO & Growth",
      description:
        "Boost your online visibility with comprehensive SEO strategies that drive organic traffic, improve rankings, and establish long-term digital presence.",
      features: [
        "Keyword Research & Strategy",
        "On-Page Optimization",
        "Technical SEO Audit",
        "Content Optimization",
        "Backlink Building",
      ],
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M21 21L15 15M17 10C17 13.866 13.866 17 10 17C6.13401 17 3 13.866 3 10C3 6.13401 6.13401 3 10 3C13.866 3 17 6.13401 17 10Z"
          />
        </svg>
      ),
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 4,
      title: "Personal Branding",
      shortTitle: "Branding",
      description:
        "Transform your personal or professional brand into a powerful online presence that attracts opportunities and builds lasting connections.",
      features: [
        "Brand Strategy Development",
        "Visual Identity Design",
        "Content Voice & Tone",
        "Profile Optimization",
        "Thought Leadership",
      ],
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M16 7C16 9.20914 14.2091 11 12 11C9.79086 11 8 9.20914 8 7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7Z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M12 14C8.13401 14 5 17.134 5 21H19C19 17.134 15.866 14 12 14Z"
          />
        </svg>
      ),
      image:
        "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=800&q=80",
    },
  ];

  // Split services for left and right
  const leftServices = services.slice(0, 2);
  const rightServices = services.slice(2, 4);

  // Service Card Component
const ServiceCard = ({ service, index }) => {
  const isActive =
    activeService === services.findIndex((s) => s.id === service.id);

  return (
    <motion.div
     
     
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
      onClick={() =>
        setActiveService(services.findIndex((s) => s.id === service.id))
      }
      className="cursor-pointer group"
    >
      <div
        className={`relative pl-6 pr-5 py-5 transition-all duration-300 ${
          isActive
            ? "bg-orange-50"
            : "bg-transparent hover:bg-slate-50"
        }`}
      >
        {/* Vertical Progress Line */}
        <span
          className={`absolute left-0 top-0 bottom-0 w-[2px] transition-all duration-300 ${
            isActive
              ? "bg-orange-400"
              : "bg-slate-200 group-hover:bg-orange-300"
          }`}
        />

        {/* Header */}
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center gap-3">
            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                isActive
                  ? "bg-orange-400 text-white"
                  : "bg-slate-100 text-orange-500"
              }`}
            >
              <div className="scale-[0.55]">{service.icon}</div>
            </div>

            <h3
              className={`text-sm sm:text-base font-semibold ${
                isActive ? "text-orange-500" : "text-slate-900"
              }`}
            >
              {service.shortTitle}
            </h3>
          </div>

          <span
            className={`text-xs font-bold ${
              isActive ? "text-orange-400" : "text-slate-300"
            }`}
          >
            0{index + 1}
          </span>
        </div>

        {/* Description */}
        <p className="text-xs sm:text-sm text-slate-600 max-w-md leading-relaxed">
          {service.description}
        </p>

        {/* Expand */}
        <motion.div
          initial={false}
          animate={{
            opacity: isActive ? 1 : 0,
            height: isActive ? "auto" : 0,
          }}
          transition={{ duration: 0.25 }}
          className="overflow-hidden"
        >
          <div className="mt-4 flex flex-wrap gap-2">
            {service.features.slice(0, 4).map((feature, idx) => (
              <span
                key={idx}
                className="text-[11px] px-3 py-1 rounded-full bg-white border border-orange-200 text-slate-600"
              >
                {feature}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Footer */}
        <div
          className={`mt-4 text-xs font-medium transition-colors ${
            isActive
              ? "text-orange-500"
              : "text-slate-400 group-hover:text-orange-400"
          }`}
        >
          Read details →
        </div>
      </div>
    </motion.div>
  );
};


  return (
    <>
      <section className="relative py-12 sm:py-16 md:py-20 lg:py-28 bg-gradient-to-b from-slate-50 to-white overflow-hidden">
        {/* Background decorations */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-orange-200 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-amber-200 rounded-full blur-3xl opacity-20"></div>
        
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-px w-3/4 bg-gradient-to-r from-transparent via-orange-400/30 to-transparent" />

        <div className="relative mx-auto max-w-screen-xl px-4 sm:px-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 sm:mb-12 md:mb-16"
          >
            <span className="inline-block px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-orange-100 text-orange-600 text-xs sm:text-sm font-medium mb-3 sm:mb-4 border border-orange-200">
              What We Offer
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900">
              Services Tailored for{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">Growth</span>
            </h2>
            <p className="mt-3 sm:mt-4 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto px-4">
              From content creation to complete brand management, we offer
              end-to-end solutions to elevate your digital presence.
            </p>
          </motion.div>

          {/* Main Layout - Three Columns */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            
            {/* Left Services (2 cards) */}
            <div className="lg:col-span-4 order-2 lg:order-1">
              <div className="space-y-4 sm:space-y-6">
                {leftServices.map((service, index) => (
                  <ServiceCard 
                    key={service.id} 
                    service={service} 
                    index={index}
                    isLeft={true}
                  />
                ))}
              </div>
            </div>

            {/* Center iPhone */}
            <div className="lg:col-span-4 order-1 lg:order-2 flex justify-center py-8 lg:py-0">
              <div className="relative">
                {/* Background Glow */}
                <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full blur-3xl opacity-25 scale-90"></div>
                
                {/* Animated Circles */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-56 h-56 sm:w-72 sm:h-72 border border-amber-300/50 rounded-full animate-pulse"></div>
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-72 h-72 sm:w-88 sm:h-88 border border-amber-200/30 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                </div>

                {/* iPhone Device */}
                <div className="relative z-10">
                  <div className="relative bg-gradient-to-b from-gray-800 via-gray-900 to-gray-800 rounded-[40px] sm:rounded-[50px] p-[3px] shadow-2xl shadow-black/40">
                    <div className="bg-black rounded-[37px] sm:rounded-[47px] p-1.5 sm:p-2">
                      <div className="relative bg-black rounded-[32px] sm:rounded-[40px] overflow-hidden w-[200px] h-[420px] sm:w-[240px] sm:h-[500px]">
                        
                        {/* Dynamic Island */}
                        <div className="absolute top-2 sm:top-3 left-1/2 transform -translate-x-1/2 z-30">
                          <div className="bg-black w-20 h-5 sm:w-24 sm:h-6 rounded-full flex items-center justify-center gap-2">
                            <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-gray-900 ring-1 ring-gray-700"></div>
                            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-gray-800"></div>
                          </div>
                        </div>

                        {/* Screen Content */}
                        <motion.div
                          key={activeService}
                          initial={{ opacity: 0, scale: 1.05 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.4 }}
                          className="w-full h-full"
                        >
                          <img
                            src={services[activeService].image}
                            alt={services[activeService].title}
                            className="w-full h-full object-cover"
                          />
                        </motion.div>

                        {/* Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/70 pointer-events-none"></div>

                        {/* Top Bar */}
                        <div className="absolute top-10 sm:top-12 left-3 sm:left-4 right-3 sm:right-4 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg">
                              <div className="scale-[0.4] sm:scale-50 text-white">
                                {services[activeService].icon}
                              </div>
                            </div>
                            <span className="text-white text-[10px] sm:text-xs font-semibold drop-shadow-lg truncate max-w-[80px] sm:max-w-[100px]">
                              {services[activeService].shortTitle}
                            </span>
                          </div>
                          <div className="text-white text-[9px] sm:text-[10px] bg-black/50 px-1.5 sm:px-2 py-0.5 rounded-full backdrop-blur-sm">
                            0{activeService + 1}/04
                          </div>
                        </div>

                        {/* Bottom Content */}
                        <div className="absolute bottom-12 sm:bottom-14 left-3 sm:left-4 right-10 sm:right-14">
                          <div className="flex items-center gap-1.5 mb-1 sm:mb-1.5">
                            <span className="text-white text-[10px] sm:text-xs font-semibold truncate">
                              {services[activeService].title}
                            </span>
                            <span className="text-amber-400 text-xs">✓</span>
                          </div>
                          <p className="text-white/80 text-[9px] sm:text-[10px] leading-relaxed line-clamp-2">
                            {services[activeService].description}
                          </p>
                        </div>

                        {/* Home Indicator */}
                        <div className="absolute bottom-1.5 sm:bottom-2 left-1/2 transform -translate-x-1/2">
                          <div className="w-24 sm:w-28 h-1 bg-white/60 rounded-full"></div>
                        </div>

                        {/* Side Action Buttons */}
                        <div className="absolute bottom-3 sm:bottom-4 right-2 sm:right-3 flex flex-col gap-2 sm:gap-3">
                          {[0, 1, 2].map((idx) => (
                            <motion.div
                              key={idx}
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{ delay: idx * 0.1 }}
                              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white"
                            >
                              <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Physical Buttons */}
                    <div className="absolute -left-[2px] top-20 sm:top-24 w-[3px] h-5 sm:h-7 bg-gray-700 rounded-l-md"></div>
                    <div className="absolute -left-[2px] top-32 sm:top-40 w-[3px] h-8 sm:h-12 bg-gray-700 rounded-l-md"></div>
                    <div className="absolute -left-[2px] top-44 sm:top-56 w-[3px] h-8 sm:h-12 bg-gray-700 rounded-l-md"></div>
                    <div className="absolute -right-[2px] top-36 sm:top-44 w-[3px] h-12 sm:h-16 bg-gray-700 rounded-r-md"></div>
                  </div>
                </div>

                {/* Navigation Dots */}
                <div className="flex justify-center gap-2 mt-6">
                  {services.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveService(idx)}
                      className={`transition-all duration-300 rounded-full ${
                        activeService === idx 
                          ? 'w-6 h-2 bg-orange-500' 
                          : 'w-2 h-2 bg-slate-300 hover:bg-orange-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Right Services (2 cards) */}
            <div className="lg:col-span-4 order-3">
              <div className="space-y-4 sm:space-y-6">
                {rightServices.map((service, index) => (
                  <ServiceCard 
                    key={service.id} 
                    service={service} 
                    index={index}
                    isLeft={false}
                  />
                ))}
              </div>
            </div>
          </div>

        
        </div>
      </section>
    </>
  );
}

export default Services2