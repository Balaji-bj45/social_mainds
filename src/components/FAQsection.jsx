import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: "What does Social Minds Chennai do?",
      answer:
        "Social Minds Chennai is a digital marketing and social media marketing agency that helps brands grow, scale, and build a strong presence on Instagram and other digital platforms. We focus on increasing visibility, engagement, and leads through strategic content and marketing.",
    },
    {
      question: "What services does Social Minds Chennai offer?",
      answer:
        "We offer Social Media Marketing (SMM), Content Marketing, SEO (Search Engine Optimization), and Personal Branding — all designed to help brands and individuals grow digitally with clarity and consistency.",
    },
    {
      question: "How does Social Media Marketing (SMM) help my business?",
      answer:
        "We manage and grow your social media accounts by planning monthly content strategies, creating engaging posts, reels, and stories, increasing followers and engagement, and maintaining a strong and consistent brand presence — especially on Instagram.",
    },
    {
      question: "What is Content Marketing and why is it important?",
      answer:
        "Content marketing focuses on creating creative post designs, reels, captions, hashtags, and brand storytelling that attract and retain audiences. The goal is to turn content into brand awareness, trust, and long-term engagement.",
    },
    {
      question: "Do you provide SEO services?",
      answer:
        "Yes. We help businesses improve their Google visibility by optimizing website content, improving search rankings, and driving organic traffic — bringing long-term online discovery and sustainable growth.",
    },
    {
      question: "What is Personal Branding?",
      answer:
        "Personal branding helps individuals, creators, and professionals build a strong online identity. This includes Instagram profile optimization, content strategy, expert positioning, and maintaining a consistent personal brand image.",
    },
    {
      question: "Who does Social Minds Chennai work with?",
      answer:
        "We work with small and medium businesses, startups, entrepreneurs, influencers, creators, and personal brands — especially those looking to grow on Instagram and digital platforms.",
    },
    {
      question: "Can you explain Social Minds Chennai in one line?",
      answer:
        "Social Minds Chennai helps brands and individuals grow on Instagram and digital platforms through social media marketing, content creation, SEO, and personal branding.",
    },
  ];

  return (
    <section className="relative py-28 bg-white overflow-hidden">
      {/* Soft background accents */}
      <div className="absolute -top-24 right-0 w-[400px] h-[400px] bg-amber-400/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-orange-400/10 rounded-full blur-[120px]" />

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block mb-4 px-5 py-2 rounded-full bg-amber-50 border border-amber-200 text-sm font-semibold text-amber-600">
            FAQs
          </span>

          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Frequently Asked{" "}
            <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
              Questions
            </span>
          </h2>

          <p className="text-lg text-gray-600 leading-relaxed">
            Everything you need to know about how Social Minds Chennai helps
            brands and individuals grow on Instagram and digital platforms.
          </p>
        </motion.div>

        {/* FAQ List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isActive = activeIndex === index;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="rounded-2xl border border-gray-100 bg-white shadow-sm"
              >
                {/* Question */}
                <button
                  onClick={() =>
                    setActiveIndex(isActive ? null : index)
                  }
                  className="w-full flex items-center justify-between gap-4 p-6 text-left"
                >
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900">
                    {faq.question}
                  </h3>

                  <span
                    className={`text-2xl font-light transition-transform duration-300 ${
                      isActive ? "rotate-45 text-orange-500" : "text-gray-400"
                    }`}
                  >
                    +
                  </span>
                </button>

                {/* Answer */}
                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 text-gray-600 leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FAQ;
