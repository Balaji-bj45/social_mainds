import React, { useRef, createContext, useContext, useMemo } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionTemplate,
} from "motion/react";
import projects from "../../assets/Projects.mp4";


/* ------------------------------
   Animation Helpers
------------------------------ */

const SPRING = {
  type: "spring",
  stiffness: 100,
  damping: 16,
  mass: 0.75,
};

const useVariants = (animate) =>
  useMemo(
    () => ({
      hidden: {
        x: animate === "left" ? "-100%" : animate === "right" ? "100%" : 0,
        y: animate === "top" ? "-100%" : animate === "bottom" ? "100%" : 0,
        scale: animate === "z" ? 0 : 1,
        filter: animate === "blur" ? "blur(10px)" : "blur(0px)",
        opacity: 0,
      },
      visible: {
        x: 0,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
        opacity: 1,
      },
    }),
    [animate]
  );

/* ------------------------------
   Scroll Context
------------------------------ */

const ScrollContext = createContext(null);
const useScrollCtx = () => {
  const ctx = useContext(ScrollContext);
  if (!ctx) throw new Error("Must be inside ContainerScroll");
  return ctx;
};

/* ------------------------------
   Core Containers
------------------------------ */

const ContainerScroll = ({ children, className = "" }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref });

  return (
    <ScrollContext.Provider value={{ scrollYProgress }}>
      <section
        ref={ref}
        className={`relative min-h-[120vh] pt-10 pb-[30%] ${className}`}
      >
        {children}
      </section>
    </ScrollContext.Provider>
  );
};

const ContainerStagger = ({ children }) => (
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: false }}
    transition={{ staggerChildren: 0.2 }}
    className="relative"
  >
    {children}
  </motion.div>
);

const ContainerAnimated = ({ children, animation, className = "" }) => {
  const variants = useVariants(animation);
  return (
    <motion.div
      variants={variants}
      transition={SPRING}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const ContainerInset = ({
  children,
  className = "",
  translateYRange = ["-25%", "50%"],
  insetXRange = [42, 0],
  insetYRange = [35, 0],
  roundedRange = [1000, 16],
}) => {
  const { scrollYProgress } = useScrollCtx();

  const y = useTransform(scrollYProgress, [0, 1], translateYRange);
  const insetX = useTransform(scrollYProgress, [0, 1], insetXRange);
  const insetY = useTransform(scrollYProgress, [0, 1], insetYRange);
  const radius = useTransform(scrollYProgress, [0, 1], roundedRange);

  const clipPath = useMotionTemplate`
    inset(${insetY}% ${insetX}% ${insetY}% ${insetX}% round ${radius}px)
  `;

  return (
    <motion.div
      style={{ y, clipPath }}
      transition={SPRING}
      className={`origin-top overflow-hidden ${className}`}
    >
      {children}
    </motion.div>
  );
};

/* ------------------------------
   Animated Component (EXPORT)
------------------------------ */

function Animated() {
  return (
    <ContainerScroll className="bg-white text-black text-center">
     {/* Text Content */}
<ContainerStagger>
  <ContainerAnimated animation="top">
    <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-tight">
      Making brands grow <br />
      <span className="text-orange-400">on Instagram & Digital Platforms</span>
    </h1>
  </ContainerAnimated>

  <ContainerAnimated animation="bottom">
    <h2 className="mt-4 text-xl md:text-2xl font-medium opacity-90">
      Social Media Marketing Agency · Chennai
    </h2>
  </ContainerAnimated>

  <ContainerAnimated animation="blur" className="my-6">
    <p className="text-lg md:text-xl opacity-90 max-w-3xl mx-auto leading-relaxed">
      We help brands, businesses, and personal brands grow, scale, and stand out
      on Instagram and digital platforms through
      <span className="text-orange-400 font-semibold">
        {" "}
        strategic social media marketing, content creation, SEO, and personal
        branding.
      </span>
    </p>
  </ContainerAnimated>

 


</ContainerStagger>


      {/* Video */}
      <ContainerInset className="mx-6 mt-16">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-auto rounded-xl object-contain"
        >
          <source src={projects}
          type="video/mp4" />
        </video>
      </ContainerInset>
    </ContainerScroll>
  );
}

export default Animated;
