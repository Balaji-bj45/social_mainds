import React from "react";
import { motion } from "framer-motion";
import CTAsection from "../components/CTAsection";
import { Target, Eye, Heart, Users } from "lucide-react";
function AboutPageEditorial() {
  // Animation Variants
  const reveal = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
  };

  const lineDraw = {
    hidden: { scaleX: 0 },
    visible: { scaleX: 1, transition: { duration: 1, ease: "circOut" } },
  };

  return (
    <main className="bg-white text-slate-900 selection:bg-orange-400 selection:text-white">

      {/* =================================================================
         1. HERO SECTION (PRESERVED)
      ================================================================= */}
      <section className="relative overflow-hidden flex items-center min-h-[70vh] border-b border-slate-100">
        <div className="pointer-events-none absolute -top-40 -left-32 h-80 w-80 rounded-full bg-orange-400/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -right-32 h-80 w-80 rounded-full bg-orange-400/10 blur-3xl" />

        <div className="relative mx-auto w-full max-w-screen-xl px-4 sm:px-6">
          <div className="flex min-h-[80vh] flex-col items-center justify-center gap-14 lg:flex-row lg:gap-16 xl:gap-20">
            {/* LEFT: Text content */}
            <motion.div
              initial="hidden"
              animate="visible"
              transition={{ staggerChildren: 0.1, delayChildren: 0.2 }}
              className="w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left mt-5"
            >
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6"
              >
                <h1 className="text-3xl md:text-5xl font-black text-slate-900">
                  About{" "}
                  <span className="relative">
                    Us
                    <svg
                      className="absolute -bottom-2 left-0 w-full"
                      viewBox="0 0 200 12"
                      fill="none"
                    >
                      <motion.path
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1, delay: 0.5 }}
                        d="M2 8C50 2 150 2 198 8"
                        stroke="url(#gradient-about)"
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                      <defs>
                        <linearGradient id="gradient-about" x1="0" y1="0" x2="200" y2="0">
                          <stop stopColor="#f97316" />
                          <stop offset="1" stopColor="#ec4899" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </span>
                </h1>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
                className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl xl:text-6xl"
              >
                We are passionate
                <span className="block text-orange-400">
                  <span className="text-black"> about </span> digital growth.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
                className="mt-4 max-w-xl text-sm text-slate-600 sm:text-base"
              >
                Social Minds Chennai is a creative digital marketing agency based
                in Chennai. We specialize in helping brands, startups, and
                individuals establish a powerful presence on Instagram and other
                digital platforms.
              </motion.p>

              {/* Value props */}
              <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mt-6 grid w-full max-w-xl grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4"
    >
      {[
        { 
          title: "Our Mission", 
          desc: "Empower brands to thrive in the digital landscape.", 
          icon: Target 
        },
        { 
          title: "Our Vision", 
          desc: "Be the most trusted digital partner for growth.", 
          icon: Eye 
        },
        { 
          title: "Our Values", 
          desc: "Creativity, transparency, and result-driven strategies.", 
          icon: Heart 
        },
        { 
          title: "Our Team", 
          desc: "Passionate marketers, designers, and strategists.", 
          icon: Users 
        },
      ].map((feature) => (
        <div
          key={feature.title}
          className="flex gap-3 rounded-2xl border border-slate-200 bg-white/80 p-3 shadow-sm transition-colors hover:bg-white"
        >
          <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-orange-100 bg-orange-50">
            <feature.icon className="h-4 w-4 text-orange-500" />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-900">{feature.title}</p>
            <p className="mt-1 text-xs text-slate-500">{feature.desc}</p>
          </div>
        </div>
      ))}
    </motion.div>

              {/* Stats */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-8 flex flex-wrap justify-center lg:justify-start gap-6">
                {[{ number: "50+", label: "Clients Served" }, { number: "200+", label: "Projects Completed" }, { number: "5M+", label: "Reach Generated" }, { number: "3+", label: "Years Experience" }].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="text-2xl font-bold text-orange-500 sm:text-3xl">{stat.number}</p>
                    <p className="text-xs text-slate-500 sm:text-sm">{stat.label}</p>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* RIGHT: Image collage */}
            <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="w-full lg:w-1/2 flex justify-center">
              <div className="relative max-w-md sm:max-w-lg">
                <div className="grid grid-cols-2 gap-4 sm:gap-5">
                  <div className="col-span-2 overflow-hidden rounded-3xl border border-slate-200 shadow-lg">
                    <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=80" alt="Team" className="h-56 w-full object-cover sm:h-72 md:h-80" />
                  </div>
                  <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1000&q=80" className="h-32 w-full rounded-3xl object-cover sm:h-40" alt="Meeting" />
                  <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80" className="h-32 w-full rounded-3xl object-cover sm:h-40" alt="Workspace" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =================================================================
         2. MISSION & VISION (Split Layout with Large Typo)
      ================================================================= */}
      <section className="relative py-24 border-b border-slate-100">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row gap-20">
            
            {/* Left: Sticky Title */}
            <div className="lg:w-1/3 lg:sticky lg:top-32 lg:self-start">
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
                <span className="text-orange-400 font-bold tracking-widest uppercase text-sm">The Foundation</span>
                <h2 className="text-5xl md:text-7xl font-black mt-4 leading-[0.9]">
                  Purpose <br/>
                  <span className="text-orange-400">&</span> Future
                </h2>
              </motion.div>
            </div>

            {/* Right: Content */}
            <div className="lg:w-2/3 flex flex-col gap-24">
              {/* Mission */}
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
                <h3 className="text-3xl font-bold mb-6 flex items-center gap-4">
                  <span className="text-orange-400">01.</span> Our Mission
                </h3>
                <p className="text-2xl text-slate-800 font-medium leading-relaxed mb-8">
                  "To help brands grow with clarity and confidence in the digital world."
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pl-4 border-l-2 border-orange-400">
                  <p className="text-slate-600">Increased brand visibility & meaningful engagement.</p>
                  <p className="text-slate-600">Sustainable digital growth driven by data.</p>
                </div>
              </motion.div>

              {/* Vision */}
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
                <h3 className="text-3xl font-bold mb-6 flex items-center gap-4">
                  <span className="text-orange-400">02.</span> Our Vision
                </h3>
                <p className="text-2xl text-slate-800 font-medium leading-relaxed mb-8">
                  "A digital space where social media is a growth engine, not a guessing game."
                </p>
                <div className="bg-slate-50 p-8 rounded-3xl">
                  <p className="text-slate-600 italic">
                    Social Minds Chennai strives to become a trusted growth partner for brands that want long-term success — not just short-term numbers.
                  </p>
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* =================================================================
         3. WHAT MAKES US DIFFERENT (Interactive List)
      ================================================================= */}
      <section className="py-24 bg-white relative">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6">
          <motion.h2 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}
            className="text-4xl md:text-6xl font-black mb-16 text-center"
          >
            Why <span className="text-orange-400 underline decoration-4 underline-offset-8">Social Minds?</span>
          </motion.h2>

          <div className="flex flex-col">
            {[
              { title: "Strategy before posting", desc: "We never guess. We plan.", img: "https://images.unsplash.com/photo-1512758017271-d7b84c2113f1?w=800&q=80" },
              { title: "Content with clear goals", desc: "Every piece of content has a job to do.", img: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80" },
              { title: "Consistent Storytelling", desc: "Building a voice that is uniquely yours.", img: "https://images.unsplash.com/photo-1493612276216-ee3925520721?w=800&q=80" },
              { title: "Platform-Specific Growth", desc: "Especially tailored for Instagram dominance.", img: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80" },
              { title: "Measurable Results", desc: "Transparent communication & reports.", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80" },
            ].map((item, index) => (
              <motion.div 
                key={index}
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}
                className="group relative border-b border-slate-200 py-10 cursor-pointer overflow-hidden transition-all hover:bg-slate-50 hover:px-6"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
                  <h3 className="text-2xl md:text-4xl font-bold text-slate-900 group-hover:text-orange-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-slate-500 md:text-right md:max-w-xs group-hover:text-slate-900 transition-colors">
                    {item.desc}
                  </p>
                </div>
                {/* Floating Image on Hover (Optional effect implementation) */}
                <div className="hidden lg:block absolute right-1/2 top-1/2 -translate-y-1/2 translate-x-1/2 w-64 h-40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0 rotate-6 rounded-xl overflow-hidden shadow-2xl">
                   <img src={item.img} alt="" className="w-full h-full object-cover" />
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-xl font-medium text-slate-900">
              We don’t just manage accounts — <span className="bg-orange-100 px-2 text-orange-600">we build digital brands.</span>
            </p>
          </div>
        </div>
      </section>

      {/* =================================================================
         4. HOW WE WORK (Horizontal Flow)
      ================================================================= */}
      <section className="py-24 bg-slate-900 text-white rounded-[3rem] mx-4 sm:mx-6">
        <div className="max-w-screen-xl mx-auto px-6">
          <div className="mb-16">
            <span className="text-orange-400 font-bold uppercase tracking-widest text-sm">The Process</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4">Our Approach</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Understand", desc: "We learn your goals, audience, and market." },
              { step: "02", title: "Plan", desc: "Monthly content plans, growth strategies & positioning." },
              { step: "03", title: "Create", desc: "High-quality posts, reels, stories, captions & campaigns." },
              { step: "04", title: "Optimize", desc: "Track performance, engage audiences & improve." },
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative p-6 border border-white/10 rounded-3xl bg-white/5 hover:bg-white/10 transition-colors"
              >
                <div className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-orange-400 to-transparent opacity-50 mb-4">
                  {item.step}
                </div>
                <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                <p className="text-slate-400 leading-relaxed text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
         5. WHO WE HELP (Infinite Marquee / Bold Section)
      ================================================================= */}
      <section className="py-24 overflow-hidden">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-900">Who We Work With</h2>
        </div>

        {/* Marquee Effect */}
        <div className="relative flex overflow-x-hidden bg-orange-400 py-6 -rotate-1 shadow-xl">
          <motion.div 
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
            className="flex whitespace-nowrap gap-12"
          >
            {[
              "SMALL BUSINESSES", "STARTUPS", "ENTREPRENEURS", "INFLUENCERS", "CREATORS", "PERSONAL BRANDS",
              "SMALL BUSINESSES", "STARTUPS", "ENTREPRENEURS", "INFLUENCERS", "CREATORS", "PERSONAL BRANDS"
            ].map((text, i) => (
              <span key={i} className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter">
                {text} •
              </span>
            ))}
          </motion.div>
        </div>

        <div className="max-w-2xl mx-auto text-center mt-16 px-4">
          <h3 className="text-2xl font-bold text-slate-900 mb-6">
            If your goal is to grow on Instagram and digital platforms — we’re the right partner.
          </h3>
          <button className="px-10 py-4 rounded-full border-2 border-slate-900 text-slate-900 font-bold hover:bg-slate-900 hover:text-white transition-all duration-300">
            Let's Start Growing
          </button>
        </div>
      </section>
      <CTAsection/>


    </main>
  );
}

export default AboutPageEditorial;