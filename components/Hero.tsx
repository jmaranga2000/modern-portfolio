"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import {
  FaGithub,
  FaLinkedinIn,
  FaInstagram,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const ROLES = [
  "Full-Stack Developer",
  "M-Pesa Integration Expert",
  "UI/UX Designer",
  "Tech Consultant",
  "SaaS Builder",
];

const STATS = [
  { n: 50, suffix: "+", label: "Projects\nCompleted" },
  { n: 3, suffix: "+", label: "Years of\nExperience" },
  { n: 10, suffix: "+", label: "Technologies\nMastered" },
  { n: 98, suffix: "%", label: "Satisfied\nClients" },
];

function useTyping(words: string[], speed = 80, pause = 1800) {
  const [display, setDisplay] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && charIdx <= current.length) {
      timeout = setTimeout(() => {
        setDisplay(current.slice(0, charIdx));
        setCharIdx((c) => c + 1);
      }, speed);
    } else if (!deleting && charIdx > current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && charIdx >= 0) {
      timeout = setTimeout(() => {
        setDisplay(current.slice(0, charIdx));
        setCharIdx((c) => c - 1);
      }, speed / 2);
    } else {
      setDeleting(false);
      setWordIdx((w) => (w + 1) % words.length);
    }
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, wordIdx, words, speed, pause]);

  return display;
}

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    let start = 0;
    const step = Math.ceil(target / 40);

    const t = setInterval(() => {
      start += step;
      if (start >= target) {
        setVal(target);
        clearInterval(t);
      } else {
        setVal(start);
      }
    }, 40);

    return () => clearInterval(t);
  }, [target]);

  return (
    <>
      {val}
      {suffix}
    </>
  );
}

export default function Hero() {
  const typed = useTyping(ROLES);

  const go = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #0b0f1a 0%, #0d1224 60%, #0a1020 100%)",
      }}
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,212,255,.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,.03) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glow effects */}
      <div className="absolute top-[20%] left-[5%] w-[250px] h-[250px] rounded-full bg-[radial-gradient(circle,rgba(0,212,255,.07)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute bottom-[15%] right-[10%] w-[200px] h-[200px] rounded-full bg-[radial-gradient(circle,rgba(255,45,120,.06)_0%,transparent_70%)] pointer-events-none" />

      {/* Main Content */}
      <div className="flex-1 flex flex-col md:flex-row items-center justify-center gap-10 md:gap-16 px-5 md:px-[6%] pt-24 pb-12 max-w-[1200px] mx-auto w-full">
        
        {/* Avatar */}
        <div className="relative flex items-center justify-center w-[220px] h-[220px] md:w-[320px] md:h-[320px]">
          
          <div className="absolute inset-[-12px] rounded-full border border-dashed border-cyan-400/30 animate-spin-slow" />
          <div className="absolute inset-[-4px] rounded-full border border-dashed border-cyan-400/20 animate-spin-slower" />

          <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-cyan-400/40">
            <Image
              src="/profile.jpeg"
              alt="James Maranga"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Text */}
        <div className="flex-1 text-center md:text-left">
          
          <p className="text-white/60 mb-2 text-sm">
            Hello, I&apos;m
          </p>

          <h1 className="font-rajdhani text-[clamp(32px,8vw,68px)] font-bold text-white leading-tight mb-2">
            James Mwangi
          </h1>

          {/* Typing */}
          <div className="flex justify-center md:justify-start items-center mb-4 h-8">
            <span className="text-white/70 text-sm">
              And I&apos;m a
            </span>
            <span className="text-cyan-400 font-semibold ml-2 text-sm">
              {typed}
            </span>
            <span className="typing-cursor ml-1" />
          </div>

          <p className="text-white/50 text-sm leading-relaxed max-w-[500px] mx-auto md:mx-0 mb-6">
            Full-stack developer based in Nairobi, Kenya — crafting premium web
            platforms, M-Pesa payment integrations, and AI-powered tools that help
            local businesses grow in the digital economy.
          </p>

          {/* Socials */}
          <div className="flex gap-3 justify-center md:justify-start mb-6">
            {[
              { icon: <FaXTwitter />, href: "https://twitter.com" },
              { icon: <FaLinkedinIn />, href: "https://linkedin.com" },
              { icon: <FaGithub />, href: "https://github.com" },
              { icon: <FaInstagram />, href: "https://instagram.com" },
            ].map((s, i) => (
              <a
                key={i}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center border border-white/10 rounded-md text-white/70 hover:text-cyan-400 hover:border-cyan-400 transition"
              >
                {s.icon}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="flex flex-wrap gap-3 justify-center md:justify-start">
            <button
              onClick={() => go("contact")}
              className="px-6 py-2 bg-cyan-500 text-black font-semibold rounded-md hover:opacity-90 transition"
            >
              Hire Me
            </button>

            <button
              onClick={() => go("contact")}
              className="px-6 py-2 border border-cyan-400 text-cyan-400 rounded-md hover:bg-cyan-400/10 transition"
            >
              Contact Me
            </button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="border-t border-cyan-400/10 bg-black/20 backdrop-blur-md px-5 md:px-[6%] py-6">
        <div className="max-w-[1200px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-white font-bold text-[clamp(28px,5vw,48px)]">
                <CountUp target={s.n} suffix={s.suffix} />
              </div>
              <div className="text-white/50 text-xs whitespace-pre-line mt-1">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}