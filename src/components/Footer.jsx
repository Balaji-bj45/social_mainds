import React from "react";
import { Instagram, Linkedin, MessageCircle, ArrowUp } from "lucide-react";

function Footer() {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex flex-col mb-4">
              <span className="text-xl font-semibold text-white tracking-tight">
                Social <span className="text-amber-400">Minds</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.3em] text-gray-400">
                Chennai
              </span>
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              Making brands grow and scale on Instagram through strategic social
              media marketing, content creation, SEO, and personal branding.
            </p>
            {/* Social Links */}
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:bg-amber-500 hover:border-amber-500 hover:text-white transition-all duration-300"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:bg-amber-500 hover:border-amber-500 hover:text-white transition-all duration-300"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:bg-amber-500 hover:border-amber-500 hover:text-white transition-all duration-300"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg text-white mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {["Home", "Services", "About", "Portfolio", "Contact"].map(
                (link) => (
                  <li key={link}>
                    <button
                      onClick={() => scrollToSection(link.toLowerCase())}
                      className="text-gray-400 hover:text-amber-400 transition-colors"
                    >
                      {link}
                    </button>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-lg text-white mb-4">Services</h4>
            <ul className="space-y-3 text-gray-400">
              <li className="hover:text-amber-400 transition-colors cursor-pointer">
                Social Media Marketing
              </li>
              <li className="hover:text-amber-400 transition-colors cursor-pointer">
                Content Marketing
              </li>
              <li className="hover:text-amber-400 transition-colors cursor-pointer">
                SEO Optimization
              </li>
              <li className="hover:text-amber-400 transition-colors cursor-pointer">
                Personal Branding
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm">
            © 2024 Social Minds Chennai. All rights reserved.
          </p>
          <div className="flex items-center gap-4 mt-4 md:mt-0">
            <p className="text-gray-500 text-sm">Made with ❤️ in Chennai</p>
            <button
              onClick={scrollToTop}
              className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:bg-amber-500 hover:border-amber-500 hover:text-white transition-all duration-300"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;