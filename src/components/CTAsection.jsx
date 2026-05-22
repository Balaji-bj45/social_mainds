import React from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import whatsapp from "../assets/whatsapp.png";

export default function AboutIntegrations() {
  // 12 UNIQUE, CLIENT-FACING PLATFORMS (NO REPEATS)
  const integrations = [
    "https://cdn-icons-png.flaticon.com/512/174/174855.png", // Instagram
    "https://cdn-icons-png.flaticon.com/512/733/733547.png", // Facebook
    "https://cdn-icons-png.flaticon.com/512/174/174857.png", // LinkedIn
    "https://cdn-icons-png.flaticon.com/512/1384/1384060.png", // YouTube
    whatsapp, // WhatsApp
    "https://cdn-icons-png.flaticon.com/512/2111/2111615.png", // Telegram
    "https://cdn-icons-png.flaticon.com/512/145/145808.png", // Pinterest
    "https://cdn-icons-png.flaticon.com/512/2111/2111463.png", // TikTok
    "https://cdn-icons-png.flaticon.com/512/732/732228.png", // Twitter / X
    "https://cdn-icons-png.flaticon.com/512/300/300221.png", // Google Search
    "https://cdn-icons-png.flaticon.com/512/2991/2991148.png", // Google Ads
    "https://cdn-icons-png.flaticon.com/512/3536/3536505.png", // Meta Ads
  ];

  return (
    <section className="max-w-7xl mx-auto my-24 px-6">
      <div className="grid md:grid-cols-2 gap-14 items-center border border-gray-200 rounded-3xl p-10 bg-white relative overflow-hidden">
        
        {/* Soft glow */}
        <div className="absolute -top-32 right-0 w-96 h-96 bg-amber-400/10 blur-[120px]" />

        {/* LEFT – CTA Content */}
        <div className="relative z-10">
          <p className="uppercase text-sm font-semibold text-gray-500 mb-3">
            Ready to Grow?
          </p>

          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-5 leading-tight">
            Let’s grow your brand
            <br />
            <span className="text-amber-500">
              across the platforms that matter
            </span>
          </h2>

          <p className="text-gray-600 mb-8 max-w-lg">
            We help brands turn social media and digital platforms into
            real growth engines — more reach, more engagement, and more leads.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4">
            <a
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-black text-white font-semibold hover:scale-105 transition"
            >
              Get a Free Strategy Call
              <ArrowUpRight size={16} />
            </a>

            <a
              href="https://wa.me/91XXXXXXXXXX"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-gray-300 text-gray-700 font-semibold hover:border-amber-400 hover:text-amber-600 transition"
            >
              <MessageCircle size={16} />
              Chat on WhatsApp
            </a>
          </div>
        </div>

        {/* RIGHT – 12 UNIQUE Platforms */}
        <div className="grid grid-cols-4 sm:grid-cols-6 gap-5 relative z-10">
          {integrations.map((url, idx) => (
            <div
              key={idx}
              className="relative w-16 h-16 p-2 bg-white border border-gray-200 shadow-sm hover:shadow-md hover:scale-105 transition"
              style={{
                clipPath:
                  "polygon(25% 0%, 75% 0%, 100% 25%, 100% 75%, 75% 100%, 25% 100%, 0% 75%, 0% 25%)",
              }}
            >
              <img
                src={url}
                alt="platform icon"
                className="w-full h-full object-contain p-1.5"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
