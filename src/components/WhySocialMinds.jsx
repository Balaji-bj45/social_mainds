import React, { useEffect, useMemo, useState } from "react";

/* simple cn helper */
const cn = (...classes) => classes.filter(Boolean).join(" ");

export default function WhySocialMinds() {
  const items = [
    {
      id: 1,
      title: "Growth-First Strategy",
      description:
        "We design strategies focused on real business growth — reach, engagement, and leads, not vanity metrics.",
      imgSrc:
        "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1200&auto=format&fit=crop",
    },
    {
      id: 2,
      title: "Creative Meets Data",
      description:
        "Every campaign blends creativity with performance insights to deliver measurable results.",
      imgSrc:
        "https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=1200&auto=format&fit=crop",
    },
    {
      id: 3,
      title: "Instagram-Native Execution",
      description:
        "We specialize in reels, carousels, and scroll-stopping Instagram-first content.",
      imgSrc:
        "https://images.unsplash.com/photo-1611162616475-46b635cb6868?q=80&w=1200&auto=format&fit=crop",
    },
    {
      id: 4,
      title: "Clear & Honest Reporting",
      description:
        "Transparent insights and simple dashboards so you always know what’s working.",
      imgSrc:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
    },
    {
      id: 5,
      title: "Consistent Brand Identity",
      description:
        "From visuals to tone, we build a premium and cohesive brand presence.",
      imgSrc:
        "https://images.unsplash.com/photo-1545235617-9465d2a55698?q=80&w=1200&auto=format&fit=crop",
    },
    {
      id: 6,
      title: "Trusted Growth Partner",
      description:
        "Startups, creators, and businesses rely on us as a long-term partner.",
      imgSrc:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 768);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const gridStyle = useMemo(() => {
    const sizes = items.map((_, i) =>
      i === activeIndex ? "5fr" : "1fr"
    );
    return isDesktop
      ? { gridTemplateColumns: sizes.join(" ") }
      : { gridTemplateRows: sizes.join(" ") };
  }, [activeIndex, isDesktop, items]);

  return (
    <section className="relative py-28 bg-white overflow-hidden">
      {/* ambient glow */}
      <div className="absolute -top-32 right-0 w-[450px] h-[450px] bg-orange-400/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-amber-400/10 rounded-full blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="inline-block mb-5 px-5 py-2 rounded-full bg-amber-50 border border-amber-200 text-sm font-semibold text-amber-600">
            Why Choose Us
          </span>

          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Why{" "}
            <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
              Social Minds Chennai
            </span>
          </h2>

          <p className="text-lg text-gray-600">
            Strategy • Content • Growth • Consistency
          </p>
        </div>

        {/* expanding cards */}
        <ul
          className={cn(
            "grid h-[600px] md:h-[500px] gap-3 transition-all duration-500"
          )}
          style={{
            ...gridStyle,
            ...(isDesktop
              ? { gridTemplateRows: "1fr" }
              : { gridTemplateColumns: "1fr" }),
          }}
        >
          {items.map((item, index) => (
            <li
              key={item.id}
              onMouseEnter={() => setActiveIndex(index)}
              onClick={() => setActiveIndex(index)}
              className="group relative overflow-hidden rounded-2xl border cursor-pointer bg-white"
              data-active={activeIndex === index}
            >
              <img
                src={item.imgSrc}
                alt={item.title}
                className="
                  absolute inset-0 h-full w-full object-cover
                  scale-110 grayscale transition-all duration-500
                  group-data-[active=true]:scale-100
                  group-data-[active=true]:grayscale-0
                "
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

              {/* collapsed title (desktop) */}
              <h3 className="
                hidden md:block absolute left-4 bottom-6
                origin-left rotate-90 text-sm uppercase tracking-wider
                text-white/80 transition-opacity
                group-data-[active=true]:opacity-0
              ">
                {item.title}
              </h3>

              {/* expanded content */}
              <div className="
                absolute bottom-6 left-6 right-6
                text-white opacity-0 transition-all duration-500
                group-data-[active=true]:opacity-100
              ">
                <h3 className="text-xl font-bold mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-white/80 max-w-xs">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
