"use client";
import { useEffect, useRef, useState } from "react";
import {
  FaCode,
  FaPaintBrush,
  FaShoppingCart,
  FaCogs,
  FaChartLine,
  FaHandshake,
} from "react-icons/fa";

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

const SERVICES = [
  {
    icon: <FaCode />,
    title: "Web Development",
    desc: "Scalable full-stack apps with Next.js & Django, built for Kenyan businesses.",
    color: "cyan",
  },
  {
    icon: <FaPaintBrush />,
    title: "UI/UX Design",
    desc: "Premium interfaces that convert visitors into loyal customers.",
    color: "pink",
  },
  {
    icon: <FaShoppingCart />,
    title: "E-commerce & M-Pesa",
    desc: "Online stores with seamless Daraja API integration for the local market.",
    color: "cyan",
  },
  {
    icon: <FaCogs />,
    title: "Automation & APIs",
    desc: "Custom REST APIs and workflow integrations that save you hours daily.",
    color: "pink",
  },
  {
    icon: <FaChartLine />,
    title: "SaaS Platforms",
    desc: "End-to-end products with dashboards, auth, and subscription billing.",
    color: "cyan",
  },
  {
    icon: <FaHandshake />,
    title: "Tech Consulting",
    desc: "Strategic digital roadmaps for startups and SMEs ready to scale.",
    color: "pink",
  },
];

export default function Services() {
  const [ref, visible] = useInView();

  return (
    <section
      id="services"
      className="py-20 px-5 md:px-[6%]"
      style={{ background: "var(--navy-mid)" }}
    >
      <div className="max-w-[1200px] mx-auto">
        
        {/* Heading */}
        <div className="text-center mb-14">
          <span className="section-tag">What I Do</span>
          <h2 className="section-title">
            My <span>Services</span>
          </h2>
          <div className="w-16 h-[3px] bg-gradient-to-r from-cyan-400 to-pink-500 rounded-full mx-auto mt-4" />
        </div>

        {/* Services Grid */}
        <div
          ref={ref}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {SERVICES.map((s, i) => (
            <div
              key={s.title}
              className={`rounded-xl border border-white/10 p-6 transition-all duration-500 
              hover:-translate-y-2 hover:border-cyan-400/40 hover:shadow-[0_0_30px_rgba(0,212,255,0.15)]
              ${
                visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {/* Icon */}
              <div
                className={`w-14 h-14 rounded-full flex items-center justify-center text-xl mb-5
                ${
                  s.color === "cyan"
                    ? "bg-cyan-400/10 border border-cyan-400/30 text-cyan-400"
                    : "bg-pink-500/10 border border-pink-500/30 text-pink-400"
                }`}
              >
                {s.icon}
              </div>

              {/* Title */}
              <h3
                className={`text-base font-semibold mb-2
                ${
                  s.color === "cyan" ? "text-cyan-400" : "text-pink-400"
                }`}
              >
                {s.title}
              </h3>

              {/* Description */}
              <p className="text-white/60 text-sm leading-relaxed">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}