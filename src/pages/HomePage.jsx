import Hero from "../components/Hero";
import AnimatedDemo from "../components/UI/Animated";
import Services from "../components/Services";
import WhySocialMinds from "../components/WhySocialMinds";
import Process from "../components/Process";
import About from "../components/About";
import FAQ from "../components/FAQsection";
import CTAsection from "../components/CTAsection";


export default function HomePage() {
  return (
    <>
      {/* 1. Hero – First Impression */}
      <Hero />

      {/* 2. Animated Proof / Visual Hook */}
      <AnimatedDemo />

     
      {/* 3. What You Offer */}
      <Services />

      {/* 4. Why Choose You */}
      <WhySocialMinds />

      {/* 5. How You Work */}
      <Process />

      {/* 6. Who You Are */}
      <About />

      {/* 7. Objections Handling */}
      <FAQ />

      {/* 8. Final Conversion */}
      <CTAsection />
    </>
  );
}
