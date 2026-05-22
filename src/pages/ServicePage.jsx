// ServicePage.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import Process from "../components/Process";
import ClientsSection from "../components/ClientsSection";
import Services2 from "../components/Services2";
import WhySocialMindsPage from "../components/WhySocialMindsPage";
import { 
  Megaphone,    // For Social Media Marketing
  Clapperboard, // For Content & Reels Studio
  Search,       // For SEO
  UserCircle    // For Personal Branding
} from "lucide-react";

const container = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

function ServicePage() {
 
  const [openFaq, setOpenFaq] = useState(null);

 

  

  const faqs = [
    {
      question: "How long does it take to see results?",
      answer:
        "Most clients start seeing noticeable improvements within 4-6 weeks. However, sustainable growth typically becomes evident by month 3, with significant milestones achieved by month 6. We focus on building genuine engagement, not vanity metrics.",
    },
    {
      question: "Do you work with specific industries only?",
      answer:
        "We work across diverse industries including fashion, food & beverage, technology, healthcare, education, real estate, and personal brands. Our strategies are customized to your specific industry and target audience.",
    },
    {
      question: "What's included in your monthly packages?",
      answer:
        "Our packages typically include content strategy, post creation (static + reels), story management, hashtag research, engagement management, competitor analysis, and monthly performance reports. Custom add-ons are available based on your needs.",
    },
    {
      question: "Can I see examples of your previous work?",
      answer:
        "Absolutely! We provide detailed case studies and portfolio examples during our discovery call. We've helped 150+ brands achieve significant growth and can share relevant success stories from your industry.",
    },
    {
      question: "How do you measure success?",
      answer:
        "We track key metrics including follower growth rate, engagement rate, reach, impressions, website clicks, saves, shares, and conversions. Monthly reports include detailed analytics with actionable insights.",
    },
  ];

  return (
    <div className="bg-white text-slate-900">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden flex items-center min-h-[70vh]">
        {/* Background accents */}
        <div className="pointer-events-none absolute -top-40 -left-32 h-80 w-80 rounded-full bg-orange-400/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -right-32 h-80 w-80 rounded-full bg-orange-400/10 blur-3xl" />

        {/* MAIN CONTAINER */}
        <div className="relative mx-auto w-full max-w-screen-xl px-4 sm:px-6">
          <div className="flex min-h-[80vh] flex-col items-center justify-center gap-14 lg:flex-row lg:gap-16 xl:gap-20">
            {/* LEFT: Text content */}
            <motion.div
              variants={container}
              initial="hidden"
              animate="visible"
              className="w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left mt-5"
            >
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6"
              >
                <h1 className="text-3xl md:text-5xl font-black text-slate-900">
                  Our{" "}
                  <span className="relative">
                    Services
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
                        stroke="url(#gradient)"
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                      <defs>
                        <linearGradient
                          id="gradient"
                          x1="0"
                          y1="0"
                          x2="200"
                          y2="0"
                        >
                          <stop stopColor="#f97316" />
                          <stop offset="1" stopColor="#ec4899" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </span>
                </h1>
              </motion.div>

              <motion.h1
                variants={item}
                className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl xl:text-6xl"
              >
                Making brands grow
                <span className="block text-orange-400">
                  <span className="text-black"> & </span> scale on Instagram.
                </span>
              </motion.h1>

              <motion.p
                variants={item}
                className="mt-4 max-w-xl text-sm text-slate-600 sm:text-base"
              >
                Social Minds Chennai helps brands and individuals grow on
                Instagram and digital platforms through strategic social media
                marketing, content creation, SEO, and personal branding.
              </motion.p>

              {/* Value props */}
                 <motion.div
      variants={item}
      className="mt-6 grid w-full max-w-xl grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4"
    >
      {[
        {
          title: "Social Media Marketing (SMM)",
          desc: "Monthly content, engagement, and account growth.",
          icon: Megaphone,
        },
        {
          title: "Content & Reels Studio",
          desc: "High-performing posts, reels, and stories.",
          icon: Clapperboard,
        },
        {
          title: "SEO & Organic Reach",
          desc: "Get discovered on Google with long-term traffic.",
          icon: Search,
        },
        {
          title: "Personal Branding",
          desc: "Turn experts & founders into powerful brands.",
          icon: UserCircle,
        },
      ].map((feature) => (
        <motion.div
          key={feature.title}
          whileHover={{ y: -2 }}
          transition={{ type: "spring", stiffness: 220, damping: 16 }}
          className="flex gap-3 rounded-2xl border border-slate-200 bg-white/80 p-3 shadow-sm transition-colors hover:bg-white"
        >
          {/* Icon Container */}
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-orange-100 bg-orange-50">
            <feature.icon className="h-5 w-5 text-orange-500" />
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-900">
              {feature.title}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {feature.desc}
            </p>
          </div>
        </motion.div>
      ))}
    </motion.div>
            </motion.div>

            {/* RIGHT: Image collage */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="w-full lg:w-1/2 flex justify-center"
            >
              <div className="relative max-w-md sm:max-w-lg">
                <div className="grid grid-cols-2 gap-4 sm:gap-5">
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{
                      duration: 8,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="col-span-2 overflow-hidden rounded-3xl border border-slate-200 shadow-lg"
                  >
                    <img
                      src="https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1400&q=80"
                      alt="Digital marketing strategy"
                      className="h-56 w-full object-cover sm:h-72 md:h-80"
                      loading="lazy"
                    />
                  </motion.div>

                  <img
                    src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=1000&q=80"
                    className="h-32 w-full rounded-3xl object-cover sm:h-40"
                    alt=""
                  />
                  <img
                    src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80"
                    className="h-32 w-full rounded-3xl object-cover sm:h-40"
                    alt=""
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2: DETAILED SERVICES */}
      <Services2 />

      {/* SECTION 3: Why Social Minds */}
    <WhySocialMindsPage />

      {/* SECTION 4: Call to Action */}
      <section>
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-20 relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-orange-400/10 via-pink-400/10 to-purple-400/10 rounded-3xl" />
            <div className="relative grid md:grid-cols-3 gap-8 p-10 lg:p-16">
              {/* Left */}
              <div className="md:col-span-2">
                <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                  Join 60+ brands that trust us with their digital presence
                </h3>
                <p className="text-slate-600 mb-6">
                  From startups to enterprise companies, we've helped businesses
                  across India achieve remarkable social media growth.
                </p>
                <div className="flex flex-wrap gap-4">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-3 rounded-full bg-slate-900 text-white font-medium hover:bg-slate-800 transition-colors"
                  >
                    View Pricing Plans
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-3 rounded-full border-2 border-slate-200 text-slate-700 font-medium hover:border-orange-400 hover:text-orange-500 transition-colors"
                  >
                    View Case Studies
                  </motion.button>
                </div>
              </div>

              {/* Right - Quick Stats */}
              <div className="flex flex-col justify-center gap-4">
                {[
                  { label: "Client Retention Rate", value: "98%" },
                  { label: "Avg. ROI Delivered", value: "5.2x" },
                  { label: "Years of Excellence", value: "5+" },
                ].map((stat, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-4 bg-white rounded-xl shadow-sm"
                  >
                    <span className="text-slate-600 text-sm">{stat.label}</span>
                    <span className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-500">
                      {stat.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 6: Process */}

      <Process />

      {/* SECTION 6: clients */}

      <ClientsSection />
      {/* SECTION 6: FAQ */}
      <section className="relative py-20 lg:py-28 bg-slate-50">
        <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-px w-3/4 bg-gradient-to-r from-transparent via-orange-400/30 to-transparent" />

        <div className="mx-auto max-w-screen-xl px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Left - Heading */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:sticky lg:top-24 lg:self-start"
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-orange-100 text-orange-600 text-sm font-medium mb-4">
                Got Questions?
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900">
                Frequently Asked{" "}
                <span className="text-orange-400">Questions</span>
              </h2>
              <p className="mt-4 text-slate-600 max-w-md">
                Everything you need to know about our services and how we can
                help grow your brand.
              </p>

              <div className="mt-8 p-6 bg-white rounded-3xl border border-slate-200 shadow-sm">
                <p className="text-slate-600 mb-4">Still have questions?</p>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full px-6 py-3 rounded-full bg-slate-900 text-white font-medium hover:bg-slate-800 transition-colors flex items-center justify-center gap-2"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                    />
                  </svg>
                  Chat With Us
                </motion.button>
              </div>
            </motion.div>

            {/* Right - Accordion */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-4"
            >
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:border-orange-300 transition-colors"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left"
                  >
                    <span className="font-semibold text-slate-900 pr-4">
                      {faq.question}
                    </span>
                    <motion.div
                      animate={{ rotate: openFaq === index ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="flex-shrink-0 w-8 h-8 rounded-full bg-orange-400/10 flex items-center justify-center"
                    >
                      <svg
                        className="w-4 h-4 text-orange-500"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </motion.div>
                  </button>

                  <motion.div
                    initial={false}
                    animate={{
                      height: openFaq === index ? "auto" : 0,
                      opacity: openFaq === index ? 1 : 0,
                    }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 text-slate-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ServicePage;
