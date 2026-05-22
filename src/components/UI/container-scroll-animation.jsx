import React, { useRef, useEffect, useState } from "react";
import { useScroll, useTransform, motion } from "framer-motion";

export const ContainerScroll = ({ titleComponent, children }) => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef });

  const [screenSize, setScreenSize] = useState("desktop");

  useEffect(() => {
    const checkScreenSize = () => {
      const width = window.innerWidth;
      if (width <= 480) setScreenSize("mobile");
      else if (width <= 768) setScreenSize("tablet");
      else if (width <= 1024) setScreenSize("laptop");
      else setScreenSize("desktop");
    };
    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  const getScaleDimensions = () => {
    switch (screenSize) {
      case "mobile":
        return [0.65, 0.85];
      case "tablet":
        return [0.75, 0.9];
      case "laptop":
        return [0.9, 0.95];
      default:
        return [1.05, 1];
    }
  };

  const getTranslateValues = () => {
    switch (screenSize) {
      case "mobile":
        return [0, -50];
      case "tablet":
        return [0, -70];
      case "laptop":
        return [0, -90];
      default:
        return [0, -100];
    }
  };

  // ✅ ONLY CHANGE: stronger rotate for mobile
  const rotate = useTransform(
    scrollYProgress,
    [0, 1],
    screenSize === "mobile" ? [30, 0] : [20, 0]
  );

  const scale = useTransform(scrollYProgress, [0, 1], getScaleDimensions());
  const translate = useTransform(scrollYProgress, [0, 1], getTranslateValues());

  return (
    <div
      ref={containerRef}
      className="h-[25rem] xs:h-[40rem] sm:h-[45rem] md:h-[55rem] lg:h-[60rem] xl:h-[65rem] flex items-center justify-center relative p-2 xs:p-4 sm:p-6 md:p-10 lg:p-20"
    >
      <div
        className="py-6 xs:py-8 sm:py-10 md:py-20 lg:py-40 w-full relative"
        style={{ perspective: "1000px" }}
      >
        <Header translate={translate} titleComponent={titleComponent} />
        <Card rotate={rotate} scale={scale} screenSize={screenSize}>
          {children}
        </Card>
      </div>
    </div>
  );
};

export const Header = ({ translate, titleComponent }) => (
  <motion.div
    style={{ translateY: translate }}
    className="max-w-5xl mx-auto text-center px-4"
  >
    {titleComponent}
  </motion.div>
);

export const Card = ({ rotate, scale, children, screenSize }) => {
  const getCardClasses = () => {
    const base =
      "mx-auto w-full border-4 bg-[#222222] rounded-[20px] xs:rounded-[25px] sm:rounded-[30px]";

    switch (screenSize) {
      case "mobile":
        return `${base} max-w-[100%] h-[15rem] xs:h-[20rem] -mt-6 border-[3px] p-1.5`;
      case "tablet":
        return `${base} max-w-[90%] h-[24rem] sm:h-[28rem] -mt-8 border-[3px] p-2`;
      case "laptop":
        return `${base} max-w-5xl h-[32rem] md:h-[38rem] -mt-10 p-3`;
      default:
        return `${base} max-w-7xl h-[40rem] lg:h-[45rem] -mt-12 p-4 md:p-6`;
    }
  };

  return (
    <motion.div
      style={{
        rotateX: rotate,
        scale,
        boxShadow:
          "0 0 #0000004d, 0 9px 20px #0000004a, 0 37px 37px #00000042, 0 84px 50px #00000026, 0 149px 60px #0000000a",
      }}
      className={`${getCardClasses()} border-[#6C6C6C]`}
    >
      {/* MacBook notch */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 xs:w-20 sm:w-24 md:w-28 h-4 xs:h-5 sm:h-6 bg-[#222222] rounded-b-xl z-10 flex items-center justify-center">
        <div className="w-1.5 h-1.5 xs:w-2 xs:h-2 sm:w-2.5 sm:h-2.5 bg-[#3a3a3a] rounded-full" />
      </div>

      {/* Screen */}
      <div className="h-full w-full overflow-hidden rounded-lg xs:rounded-xl sm:rounded-2xl bg-gray-100 dark:bg-zinc-900 relative">
        {children}
      </div>

      {/* Bottom bar */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 xs:w-16 sm:w-20 md:w-24 h-1 xs:h-1.5 bg-[#3a3a3a] rounded-t-sm" />
    </motion.div>
  );
};
