import React from "react"
import { motion } from "framer-motion"

const clients = [
  "Startups",
  "Small Businesses",
  "Entrepreneurs",
  "Influencers",
  "Creators",
  "Personal Brands",
]

export default function ClientsSection() {
  return (
    <section className="bg-white py-24 px-6 text-black">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold">
            Trusted by{" "}
            <span className="text-orange-400">Growing Brands</span>
          </h2>
          <p className="mt-4 text-lg text-gray-700">
            We collaborate with ambitious people and brands who want real
            growth — not vanity metrics.
          </p>
        </motion.div>

        {/* Creative Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {clients.map((client, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              viewport={{ once: true }}
              className="relative group rounded-2xl border border-gray-200 p-8 overflow-hidden hover:border-orange-400 transition-all"
            >
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-orange-400/5 opacity-0 group-hover:opacity-100 transition duration-300" />

              <h3 className="relative z-10 text-2xl font-semibold mb-3">
                {client}
              </h3>

              <p className="relative z-10 text-gray-600 leading-relaxed">
                Helping {client.toLowerCase()} build visibility, engagement,
                and authority on Instagram and digital platforms.
              </p>

              <span className="absolute top-6 right-6 text-orange-400 text-5xl font-bold opacity-10">
                {index + 1}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Bottom Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-24 text-center"
        >
          <p className="text-xl md:text-2xl font-semibold max-w-4xl mx-auto">
            From <span className="text-orange-400">local startups</span> to{" "}
            <span className="text-orange-400">personal brands</span>, we help
            clients stand out, grow faster, and stay consistent online.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
