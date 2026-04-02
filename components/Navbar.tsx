"use client";
import { useEffect, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const LINKS = ["Home", "About", "Skills", "Services", "Portfolio", "Contact"];

export default function Navbar() {
  const [active, setActive] = useState("Home");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Handle scroll effect + active section detection
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      LINKS.forEach((link) => {
        const section = document.getElementById(link.toLowerCase());
        if (section) {
          const top = section.offsetTop - 100;
          const bottom = top + section.offsetHeight;

          if (window.scrollY >= top && window.scrollY < bottom) {
            setActive(link);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    document
      .getElementById(id.toLowerCase())
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[200] h-[66px] flex items-center justify-between px-5 md:px-[5%] transition-all duration-300
      ${
        scrolled
          ? "bg-[#0b0f1a]/95 backdrop-blur-xl border-b border-cyan-400/10"
          : "bg-transparent"
      }`}
    >
      {/* Logo */}
      <div onClick={() => go("Home")} className="cursor-pointer">
        <span className="font-rajdhani text-2xl font-bold text-white tracking-wide">
          Port<span className="text-cyan-400">folio</span>
        </span>
      </div>

      {/* Desktop Links */}
      <div className="hidden md:flex items-center gap-8">
        {LINKS.map((link) => (
          <button
            key={link}
            onClick={() => go(link)}
            className={`text-sm transition ${
              active === link
                ? "text-cyan-400"
                : "text-white/70 hover:text-white"
            }`}
          >
            {link}
          </button>
        ))}
      </div>

      {/* Right side */}
      <div className="flex items-center gap-4">
        {/* CV Button */}
        <a
          href="/cv.pdf"
          download
          className="hidden md:inline-block px-5 py-2 bg-pink-500 text-white text-sm rounded-md hover:opacity-90 transition"
        >
          Download CV
        </a>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white text-xl"
          onClick={() => setOpen(!open)}
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="absolute top-[66px] left-0 w-full bg-[#0b0f1a]/95 backdrop-blur-xl border-t border-cyan-400/10 flex flex-col items-center py-6 gap-6 md:hidden">
          {LINKS.map((link) => (
            <button
              key={link}
              onClick={() => go(link)}
              className={`text-base ${
                active === link
                  ? "text-cyan-400"
                  : "text-white/70"
              }`}
            >
              {link}
            </button>
          ))}

          <a
            href="/cv.pdf"
            download
            className="px-6 py-2 bg-pink-500 text-white rounded-md"
          >
            Download CV
          </a>
        </div>
      )}
    </nav>
  );
}