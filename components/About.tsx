"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

function useInView() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return [ref, visible] as const;
}

const INFO = [
  { label: "Name", value: "James Maranga" },
  { label: "Location", value: "Nairobi, Kenya 🇰🇪" },
  { label: "Email", value: "jmaranga35@gmail.com" },
  { label: "WhatsApp", value: "+254 750 468852" },
  { label: "Freelance", value: "Available" },
  { label: "Experience", value: "3+ Years" },
];

export default function About() {
  const [ref, visible] = useInView();

  return (
    <section
      id="about"
      className="py-20 px-5 md:px-[6%]"
      style={{ background: "var(--navy-mid)" }}
    >
      <div className="max-w-[1200px] mx-auto">
        
        {/* Heading */}
        <div className="text-center mb-14">
          <span className="section-tag">Who I Am</span>
          <h2 className="section-title">
            About <span>Me</span>
          </h2>
          <div className="w-16 h-[3px] bg-gradient-to-r from-cyan-400 to-pink-500 rounded-full mx-auto mt-4" />
        </div>

        {/* Content */}
        <div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center"
        >
          
          {/* LEFT — IMAGE */}
          <div
            className={`flex justify-center transition-all duration-700 ${
              visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            <div className="relative w-[220px] h-[220px] md:w-[280px] md:h-[280px]">
              
              {/* Glow ring */}
              <div className="absolute inset-0 rounded-full border-2 border-cyan-400/40 shadow-[0_0_40px_rgba(0,212,255,0.25)]" />

              {/* Image */}
              <div className="relative w-full h-full rounded-full overflow-hidden">
                <Image
                  src="/profile.jpeg"
                  alt="James Maranga"
                  fill
                  className="object-cover"
                />
              </div>

              {/* Accent glow */}
              <div className="absolute -bottom-3 -right-3 w-16 h-16 rounded-full bg-pink-500/20 blur-xl" />
            </div>
          </div>

          {/* RIGHT — TEXT */}
          <div
            className={`transition-all duration-700 delay-150 ${
              visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
          >
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              I&apos;m James Maranga, a passionate full-stack developer based in Nairobi, Kenya.
              I build production-grade web platforms, M-Pesa payment flows, and AI-powered tools
              that help Kenyan startups and SMEs succeed in the digital economy. Every line of
              code I write is built with the local market in mind — fast, reliable, and mobile-first.
            </p>

            {/* Info Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 mb-8">
              {INFO.map((item) => (
                <div key={item.label} className="flex gap-2 items-start">
                  <span className="text-cyan-400 text-xs font-semibold min-w-[90px]">
                    {item.label}:
                  </span>
                  <span className="text-white/70 text-sm">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex flex-wrap gap-3">
              <a
                href="/cv.pdf"
                download
                className="px-5 py-2 bg-pink-500 text-white text-sm rounded-md hover:opacity-90 transition"
              >
                Download CV ↓
              </a>

              <button
                onClick={() =>
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="px-5 py-2 border border-cyan-400 text-cyan-400 text-sm rounded-md hover:bg-cyan-400/10 transition"
              >
                Hire Me
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}