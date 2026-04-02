"use client";
import { useEffect, useRef, useState } from "react";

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
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return [ref, visible] as const;
}

const TESTIMONIALS = [
  {
    name: "Amina Wanjiku",
    role: "CEO, Nairobi Threads",
    initials: "AW",
    text: "Transformed our shoe business online. Orders doubled in 3 months and M-Pesa integration made payments effortless.",
    color: "cyan",
  },
  {
    name: "Brian Otieno",
    role: "Founder, PropertyHub KE",
    initials: "BO",
    text: "BOMA changed how I manage my 40 rental units. Everything — reminders, tenant portals — all automated now.",
    color: "pink",
  },
  {
    name: "Cynthia Mwangi",
    role: "Director, AgriVentures",
    initials: "CM",
    text: "Professional and reliable. He truly understands the Kenyan market, delivered on time and exceeded expectations.",
    color: "cyan",
  },
  {
    name: "David Kariuki",
    role: "CTO, FinTech Startup",
    initials: "DK",
    text: "The M-Pesa API work was impeccable — clean code, great documentation, and always available for support.",
    color: "pink",
  },
];

export default function Testimonials() {
  const [ref, visible] = useInView();

  return (
    <section
      id="testimonials"
      className="py-20 px-5 md:px-[6%]"
      style={{ background: "var(--navy-mid)" }}
    >
      <div className="max-w-[1200px] mx-auto">
        
        {/* Heading */}
        <div className="text-center mb-14">
          <span className="section-tag">Client Feedback</span>
          <h2 className="section-title">
            What Clients <span>Say</span>
          </h2>
          <div className="w-16 h-[3px] bg-gradient-to-r from-cyan-400 to-pink-500 rounded-full mx-auto mt-4" />
        </div>

        {/* Grid */}
        <div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {TESTIMONIALS.map((t, i) => (
            <div
              key={t.name}
              className={`p-6 rounded-xl border border-white/10 bg-white/5 backdrop-blur
              transition-all duration-500 hover:-translate-y-2 hover:border-cyan-400/40 hover:shadow-[0_0_30px_rgba(0,212,255,0.15)]
              ${
                visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {/* Quote */}
              <div
                className={`text-4xl mb-3 font-serif font-bold ${
                  t.color === "cyan" ? "text-cyan-400" : "text-pink-400"
                }`}
              >
                &ldquo;
              </div>

              {/* Text */}
              <p className="text-white/70 text-sm leading-relaxed italic mb-6">
                {t.text}
              </p>

              {/* User */}
              <div className="flex items-center gap-3 border-t border-white/10 pt-4">
                
                {/* Avatar */}
                <div
                  className={`w-11 h-11 rounded-full flex items-center justify-center text-xs font-bold text-white
                  ${
                    t.color === "cyan"
                      ? "bg-gradient-to-br from-cyan-500 to-cyan-300"
                      : "bg-gradient-to-br from-pink-500 to-pink-300"
                  }`}
                >
                  {t.initials}
                </div>

                {/* Info */}
                <div>
                  <div className="text-white text-sm font-semibold">
                    {t.name}
                  </div>
                  <div
                    className={`text-xs mt-1 ${
                      t.color === "cyan"
                        ? "text-cyan-400"
                        : "text-pink-400"
                    }`}
                  >
                    {t.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}