"use client";

import {
  FaGithub,
  FaLinkedinIn,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const LINKS = ["Home", "About", "Skills", "Services", "Portfolio", "Contact"];

const SOCIALS = [
  { icon: <FaXTwitter />, href: "https://twitter.com" },
  { icon: <FaLinkedinIn />, href: "https://linkedin.com" },
  { icon: <FaGithub />, href: "https://github.com" },
  { icon: <FaInstagram />, href: "https://instagram.com" },
  {
    icon: <FaWhatsapp />,
    href: "https://wa.me/254750468852",
  },
];

const go = (id: string) =>
  document.getElementById(id.toLowerCase())?.scrollIntoView({
    behavior: "smooth",
  });

export default function Footer() {
  return (
    <footer
      className="border-t border-cyan-400/10"
      style={{ background: "var(--navy-mid)" }}
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-[6%] py-14">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-10">
          
          {/* Brand */}
          <div>
            <div className="font-rajdhani text-2xl font-bold text-white mb-4 tracking-wide">
              Port<span className="text-cyan-400">folio</span>
            </div>

            <p className="text-white/50 text-sm leading-relaxed max-w-[300px]">
              Full-stack developer based in Nairobi, Kenya — building digital
              products that help local businesses grow.
            </p>

            {/* Socials */}
            <div className="flex gap-3 mt-5">
              {SOCIALS.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 flex items-center justify-center border border-white/10 rounded-md text-white/70 hover:text-cyan-400 hover:border-cyan-400 transition"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <div className="text-cyan-400 text-xs font-semibold uppercase tracking-widest mb-4">
              Navigate
            </div>

            <div className="flex flex-col gap-3">
              {LINKS.map((link) => (
                <button
                  key={link}
                  onClick={() => go(link)}
                  className="text-white/60 text-sm text-left hover:text-white transition"
                >
                  {link}
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <div className="text-pink-400 text-xs font-semibold uppercase tracking-widest mb-4">
              Contact
            </div>

            <div className="flex flex-col gap-3 text-sm text-white/60">
              <div>Nairobi, Kenya 🇰🇪</div>
              <div>jmaranga35@gmail.com</div>
              <div>+254 750 468852</div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-[1px] bg-gradient-to-r from-transparent via-cyan-400/20 via-pink-400/20 to-transparent mb-6" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-white/40 text-xs">
          <p>© {new Date().getFullYear()} James Maranga. All rights reserved.</p>
          <p>
            Made with <span className="text-pink-400">♥</span> in Nairobi, Kenya 🇰🇪
          </p>
        </div>
      </div>
    </footer>
  );
}