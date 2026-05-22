import React, { useState, useEffect, useRef } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Menu, X, Phone, Mail, ChevronRight, Zap } from "lucide-react";

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 50);

      if (currentScrollY < 100) {
        setVisible(true);
      } else if (currentScrollY > lastScrollY.current + 10) {
        setVisible(false);
        setOpen(false);
      } else if (currentScrollY < lastScrollY.current - 10) {
        setVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [open]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "About", path: "/about" },
    { name: "Pricing ", path: "/pricing" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      {/* Main Header */}
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-400 ${
          visible ? "translate-y-0" : "-translate-y-full"
        }`}
      >
      

        {/* Main Nav */}
        <nav
          className={`transition-all duration-300 ${
            scrolled
              ? "bg-white shadow-[0_4px_20px_-4px_rgba(0,0,0,0.1)]"
              : "bg-white/95 backdrop-blur-lg"
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-center justify-between h-16 lg:h-20">
              
              {/* Logo */}
              <NavLink to="/" className="flex items-center gap-2.5 group">
                <div className="relative w-9 h-9 lg:w-11 lg:h-11">
                  <div className="absolute inset-0 bg-amber-500 rounded-lg rotate-6 group-hover:rotate-12 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-400 to-orange-500 rounded-lg flex items-center justify-center">
                    <span className="text-white font-black text-lg lg:text-xl">S</span>
                  </div>
                </div>
                <div>
                  <h1 className="text-lg lg:text-xl font-bold text-gray-900 leading-tight">
                    Social<span className="text-amber-500">Minds</span>
                  </h1>
                  <p className="text-[8px] lg:text-[9px] uppercase tracking-[0.2em] text-gray-400 -mt-0.5">
                    Digital Agency
                  </p>
                </div>
              </NavLink>

              {/* Desktop Navigation */}
              <div className="hidden lg:flex items-center">
                <ul className="flex items-center bg-gray-50 rounded-full p-1.5">
                  {navLinks.map((link) => (
                    <li key={link.name}>
                      <NavLink
                        to={link.path}
                        className={({ isActive }) =>
                          `relative px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                            isActive
                              ? "bg-white text-amber-600 shadow-sm"
                              : "text-gray-600 hover:text-gray-900"
                          }`
                        }
                      >
                        {link.name}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Desktop CTA */}
              <div className="hidden lg:flex items-center gap-3">
                <NavLink
                  to="/contact"
                  className="group flex items-center gap-2 px-5 py-2.5 bg-gray-900 hover:bg-gray-800 text-white text-sm font-medium rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-gray-900/20"
                >
                  <Zap size={16} className="text-amber-400" />
                  Start Project
                  <ChevronRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
                </NavLink>
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setOpen(!open)}
                className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-amber-100 transition-colors"
                aria-label="Toggle menu"
              >
                {open ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

       
        </nav>
      </header>

      {/* Full Screen Mobile Menu */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-all duration-500 ${
          open ? "visible" : "invisible"
        }`}
      >
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-gray-900/60 backdrop-blur-sm transition-opacity duration-500 ${
            open ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setOpen(false)}
        />

        {/* Menu Content */}
        <div
          className={`absolute inset-y-0 left-0 w-full max-w-sm bg-white transition-transform duration-500 ease-out ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {/* Menu Header */}
          <div className="flex items-center justify-between p-5 border-b border-gray-100">
            <NavLink to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
              <div className="w-9 h-9 bg-gradient-to-br from-amber-400 to-orange-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-black text-lg">S</span>
              </div>
              <span className="text-lg font-bold text-gray-900">
                Social<span className="text-amber-500">Minds</span>
              </span>
            </NavLink>
            <button
              onClick={() => setOpen(false)}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Menu Links */}
          <nav className="p-5">
            <ul className="space-y-1">
              {navLinks.map((link, i) => (
                <li
                  key={link.name}
                  className={`transform transition-all duration-500 ${
                    open
                      ? "translate-x-0 opacity-100"
                      : "-translate-x-8 opacity-0"
                  }`}
                  style={{ transitionDelay: open ? `${i * 75}ms` : "0ms" }}
                >
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      `flex items-center justify-between p-4 rounded-2xl text-base font-medium transition-all duration-200 ${
                        isActive
                          ? "bg-amber-50 text-amber-600 border-l-4 border-amber-500"
                          : "text-gray-700 hover:bg-gray-50"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span>{link.name}</span>
                        <ChevronRight
                          size={18}
                          className={isActive ? "text-amber-500" : "text-gray-300"}
                        />
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Bottom Section */}
          <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-gray-50 to-white border-t border-gray-100">
            <NavLink
              to="/contact"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-4 bg-gray-900 hover:bg-gray-800 text-white font-semibold rounded-2xl transition-colors"
            >
              <Zap size={18} className="text-amber-400" />
              Start Your Project
            </NavLink>

            <div className="flex items-center justify-center gap-4 mt-4 pt-4 border-t border-gray-200">
              <a
                href="tel:+919876543210"
                className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-amber-500 transition-colors"
              >
                <Phone size={14} />
                Call Us
              </a>
              <span className="w-1 h-1 bg-gray-300 rounded-full" />
              <a
                href="mailto:hello@socialminds.in"
                className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-amber-500 transition-colors"
              >
                <Mail size={14} />
                Email Us
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Spacer */}
      <div className={`transition-all duration-300 ${scrolled ? "h-16 lg:h-20" : "h-16 lg:h-[80px] md:h-[104px]"}`} />
    </>
  );
}

export default Navbar;