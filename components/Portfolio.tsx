"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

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

const PROJECTS = [
  {
    title: "BOMA Rentals",
    image: "/projects/boma.jpg",
    tools: ["Next.js 15", "MongoDB", "M-Pesa", "Clerk"],
    desc: "SaaS rental management platform with tenant portals and automated rent collection.",
    live: "#",
    github: "#",
  },
  {
    title: "SoleKE",
    image: "/projects/soleke.jpg",
    tools: ["Next.js", "Mongoose", "Tailwind"],
    desc: "Full-stack e-commerce for Kenyan shoe sellers with admin panel and order tracking.",
    live: "#",
    github: "#",
  },
  {
    title: "FootballIQ",
    image: "/projects/footballiq.jpg",
    tools: ["NestJS", "Django", "XGBoost"],
    desc: "AI-powered football prediction engine with advanced ML architecture.",
    live: "#",
    github: "#",
  },
  {
    title: "DigiDwell",
    image: "/projects/digidwell.jpg",
    tools: ["Next.js", "Tailwind", "CMS"],
    desc: "Tech agency website showcasing digital solutions for Kenyan businesses.",
    live: "#",
    github: "#",
  },
  {
    title: "PaySync",
    image: "/projects/paysync.jpg",
    tools: ["Node.js", "Daraja API", "PostgreSQL"],
    desc: "M-Pesa STK push integration suite for seamless mobile payment flows.",
    live: "#",
    github: "#",
  },
  {
    title: "AgriLink",
    image: "/projects/agrilink.jpg",
    tools: ["React", "Django", "Twilio"],
    desc: "Marketplace connecting farmers to buyers with SMS-based management.",
    live: "#",
    github: "#",
  },
];

export default function PortfolioSection() {
  const [ref, visible] = useInView();

  return (
    <section
      id="portfolio"
      className="py-20 px-5 md:px-[6%]"
      style={{ background: "var(--navy)" }}
    >
      <div className="max-w-[1200px] mx-auto">
        
        {/* Heading */}
        <div className="text-center mb-14">
          <span className="section-tag">My Work</span>
          <h2 className="section-title">
            Recent <span>Projects</span>
          </h2>
          <div className="w-16 h-[3px] bg-gradient-to-r from-cyan-400 to-pink-500 rounded-full mx-auto mt-4" />
        </div>

        {/* Projects Grid */}
        <div
          ref={ref}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {PROJECTS.map((p, i) => (
            <div
              key={p.title}
              className={`rounded-xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur transition-all duration-500
              hover:-translate-y-2 hover:border-cyan-400/40 hover:shadow-[0_0_30px_rgba(0,212,255,0.15)]
              ${
                visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {/* Image */}
              <div className="relative w-full h-[180px]">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-white font-semibold text-base mb-2">
                  {p.title}
                </h3>

                <p className="text-white/60 text-sm leading-relaxed mb-4">
                  {p.desc}
                </p>

                {/* Tools */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {p.tools.map((tool) => (
                    <span
                      key={tool}
                      className="text-xs px-2 py-1 bg-cyan-400/10 border border-cyan-400/20 text-cyan-400 rounded"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-white hover:text-cyan-400 transition"
                  >
                    <FaExternalLinkAlt size={14} />
                    Live
                  </a>

                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-white hover:text-cyan-400 transition"
                  >
                    <FaGithub size={14} />
                    Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}