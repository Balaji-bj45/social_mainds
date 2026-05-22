import React, { useState } from "react";

/* ----------------------------------------
   Image Accordion Data – Social Minds
----------------------------------------- */
const accordionItems = [
  {
    id: 1,
    title: "Social Media Marketing",
    imageUrl:
      "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=1200&fit=crop",
  },
  {
    id: 2,
    title: "Content Marketing",
    imageUrl:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&fit=crop",
  },
  {
    id: 3,
    title: "SEO Optimization",
    imageUrl:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&fit=crop",
  },
  {
    id: 4,
    title: "Personal Branding",
    imageUrl:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&fit=crop",
  },
  {
    id: 5,
    title: "Instagram Growth",
    imageUrl:
      "https://images.unsplash.com/photo-1611262588024-d12430b98920?w=1200&fit=crop",
  },
];

/* ----------------------------------------
   Accordion Item - Horizontal
----------------------------------------- */
function AccordionItemHorizontal({ item, isActive, onActivate, totalItems }) {
  return (
    <div
      onMouseEnter={onActivate}
      onClick={onActivate}
      style={{
        width: isActive ? 'var(--active-width)' : 'var(--inactive-width)',
        height: 'var(--accordion-height)',
      }}
      className={`
        relative rounded-xl overflow-hidden cursor-pointer
        transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] flex-shrink-0
        group
      `}
    >
      <img
        src={item.imageUrl}
        alt={item.title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        loading="lazy"
        onError={(e) => {
          e.target.src =
            "https://placehold.co/400x450/111827/ffffff?text=Image";
        }}
      />

      {/* Overlay */}
      <div className={`
        absolute inset-0 transition-all duration-500
        ${isActive 
          ? 'bg-gradient-to-t from-black/70 via-black/20 to-transparent' 
          : 'bg-black/50'
        }
      `} />

      {/* Title */}
      <span
        className={`
          absolute text-white font-semibold whitespace-nowrap
          transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]
          text-xs sm:text-sm md:text-sm lg:text-base
          drop-shadow-lg px-2
          ${
            isActive
              ? "bottom-4 left-1/2 -translate-x-1/2 rotate-0 opacity-100"
              : "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-90 opacity-90"
          }
        `}
      >
        {item.title}
      </span>

      {/* Active Indicator */}
      {isActive && (
        <div className="absolute top-3 right-3">
          <div className="w-2 h-2 bg-orange-400 rounded-full animate-pulse" />
        </div>
      )}
    </div>
  );
}

/* ----------------------------------------
   Accordion Item - Vertical (Mobile)
----------------------------------------- */
function AccordionItemVertical({ item, isActive, onActivate }) {
  return (
    <div
      onClick={onActivate}
      className={`
        relative rounded-xl overflow-hidden cursor-pointer
        transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] w-full
        ${isActive ? "h-[160px] sm:h-[180px]" : "h-[55px] sm:h-[60px]"}
      `}
    >
      <img
        src={item.imageUrl}
        alt={item.title}
        className="absolute inset-0 w-full h-full object-cover"
        loading="lazy"
        onError={(e) => {
          e.target.src =
            "https://placehold.co/400x450/111827/ffffff?text=Image";
        }}
      />

      <div className={`
        absolute inset-0 transition-all duration-300
        ${isActive 
          ? 'bg-gradient-to-t from-black/70 via-black/20 to-transparent' 
          : 'bg-gradient-to-r from-black/60 via-black/40 to-black/30'
        }
      `} />

      <span
        className={`
          absolute text-white font-semibold drop-shadow-lg
          transition-all duration-300 ease-in-out
          text-sm sm:text-base
          ${isActive ? "bottom-4 left-4" : "top-1/2 left-4 -translate-y-1/2"}
        `}
      >
        {item.title}
      </span>

      {!isActive && (
        <div className="absolute right-4 top-1/2 -translate-y-1/2">
          <svg
            className="w-5 h-5 text-white/80"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      )}

      {isActive && (
        <div className="absolute top-3 right-3">
          <div className="w-2 h-2 bg-orange-400 rounded-full animate-pulse" />
        </div>
      )}
    </div>
  );
}

/* ----------------------------------------
   Stats Component
----------------------------------------- */
function StatsGrid() {
  const stats = [
    { value: "100+", label: "Clients" },
    { value: "5M+", label: "Reach" },
    { value: "3×", label: "Growth" },
    { value: "98%", label: "Satisfaction" },
  ];

  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-3 md:gap-4 max-w-xl mx-auto lg:mx-0">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="text-center lg:text-left p-2 sm:p-3 rounded-lg bg-gray-50 lg:bg-transparent"
        >
          <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-gray-900">
            {stat.value}
          </h3>
          <p className="text-[10px] sm:text-xs md:text-sm text-gray-600">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
}

/* ----------------------------------------
   Bullet Highlights
----------------------------------------- */
function BulletHighlights() {
  const highlights = [
    "Instagram growth",
    "Creative content",
    "SEO visibility",
    "Personal branding",
  ];

  return (
    <ul className="grid grid-cols-2 gap-x-4 sm:gap-x-6 gap-y-1 sm:gap-y-2 text-xs sm:text-sm md:text-base text-gray-700 max-w-xl mx-auto lg:mx-0">
      {highlights.map((item, index) => (
        <li key={index} className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-orange-400 rounded-full flex-shrink-0" />
          {item}
        </li>
      ))}
    </ul>
  );
}

/* ----------------------------------------
   Horizontal Accordion Container
----------------------------------------- */
function HorizontalAccordion({ activeIndex, setActiveIndex }) {
  return (
    <div 
      className="flex gap-2 md:gap-2 lg:gap-3 xl:gap-4 justify-center items-center w-full"
      style={{
        '--accordion-height': 'clamp(250px, 40vw, 400px)',
        '--active-width': 'clamp(120px, 20vw, 280px)',
        '--inactive-width': 'clamp(40px, 6vw, 70px)',
      }}
    >
      {accordionItems.map((item, index) => (
        <AccordionItemHorizontal
          key={item.id}
          item={item}
          isActive={index === activeIndex}
          onActivate={() => setActiveIndex(index)}
          totalItems={accordionItems.length}
        />
      ))}
    </div>
  );
}

/* ----------------------------------------
   About – Social Minds Chennai
----------------------------------------- */
export default function About() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 md:py-16 lg:py-20">
        
        {/* Main Grid - Stacked on mobile, side by side on lg+ */}
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-8 xl:gap-12 items-center">
          
          {/* LEFT CONTENT */}
          <div className="text-center lg:text-left w-full lg:w-[45%] xl:w-[40%] order-1 lg:order-1">
            {/* Title */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-bold text-gray-900 leading-tight">
              About{" "}
              <span className="text-orange-400">Social Minds</span>
            </h1>

            {/* Description */}
            <p className="mt-4 sm:mt-5 text-sm sm:text-base md:text-lg text-gray-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              We help brands and creators grow on Instagram through strategic
              social media marketing, content creation, SEO, and personal
              branding.
            </p>

            {/* Bullet Highlights */}
            <div className="mt-4 sm:mt-5">
              <BulletHighlights />
            </div>

            {/* Stats */}
            <div className="mt-6 sm:mt-8">
              <StatsGrid />
            </div>

            {/* CTA Button */}
            <div className="mt-6 sm:mt-8">
              <a
                href="#contact"
                className="inline-flex items-center justify-center bg-gray-900 text-white 
                           px-6 sm:px-8 py-3 sm:py-3.5 
                           rounded-xl font-semibold 
                           hover:bg-gray-800 active:bg-gray-700 
                           transition-all duration-300 
                           text-sm sm:text-base
                           shadow-lg hover:shadow-xl hover:-translate-y-0.5
                           focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2"
              >
                Work With Us
                <svg
                  className="ml-2 w-4 h-4 sm:w-5 sm:h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </a>
            </div>
          </div>

          {/* RIGHT ACCORDION */}
          <div className="w-full lg:w-[55%] xl:w-[60%] order-2 lg:order-2">
            
            {/* Mobile Vertical Accordion (< md screens) */}
            <div className="block md:hidden px-2">
              <div className="flex flex-col gap-2 sm:gap-3 max-w-md mx-auto">
                {accordionItems.map((item, index) => (
                  <AccordionItemVertical
                    key={item.id}
                    item={item}
                    isActive={index === activeIndex}
                    onActivate={() => setActiveIndex(index)}
                  />
                ))}
              </div>
            </div>

            {/* Tablet & Desktop Horizontal Accordion (>= md screens) */}
            <div className="hidden md:block">
              <HorizontalAccordion 
                activeIndex={activeIndex} 
                setActiveIndex={setActiveIndex} 
              />
            </div>
          </div>
        </div>
      </div>

      {/* CSS for smooth scrollbar hiding and custom properties */}
      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        
        /* Responsive CSS Custom Properties for accordion sizing */
        @media (min-width: 768px) and (max-width: 1023px) {
          [style*="--accordion-height"] {
            --accordion-height: 280px !important;
            --active-width: 160px !important;
            --inactive-width: 50px !important;
          }
        }
        
        @media (min-width: 1024px) and (max-width: 1279px) {
          [style*="--accordion-height"] {
            --accordion-height: 320px !important;
            --active-width: 200px !important;
            --inactive-width: 55px !important;
          }
        }
        
        @media (min-width: 1280px) and (max-width: 1535px) {
          [style*="--accordion-height"] {
            --accordion-height: 360px !important;
            --active-width: 240px !important;
            --inactive-width: 60px !important;
          }
        }
        
        @media (min-width: 1536px) {
          [style*="--accordion-height"] {
            --accordion-height: 420px !important;
            --active-width: 300px !important;
            --inactive-width: 70px !important;
          }
        }
      `}</style>
    </section>
  );
}