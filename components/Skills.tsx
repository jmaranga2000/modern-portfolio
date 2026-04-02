"use client";
import { useEffect, useRef, useState } from "react";

function useInView() {
  const ref = useRef<HTMLDivElement>(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setV(true); o.disconnect(); } }, { threshold: 0.1 });
    if (ref.current) o.observe(ref.current);
    return () => o.disconnect();
  }, []);
  return [ref, v] as const;
}

const SKILLS_LEFT = [
  { name: "Next.js / React", pct: 95 },
  { name: "TypeScript",       pct: 85 },
  { name: "Django & DRF",     pct: 88 },
  { name: "NestJS",           pct: 78 },
];
const SKILLS_RIGHT = [
  { name: "Tailwind CSS",      pct: 93 },
  { name: "M-Pesa / Daraja",  pct: 91 },
  { name: "PostgreSQL / MongoDB", pct: 83 },
  { name: "UI/UX Design",     pct: 80 },
];

const BADGES = [
  "Next.js 15","React","TypeScript","Tailwind CSS","Django","DRF","NestJS",
  "PostgreSQL","MongoDB","Redis","M-Pesa Daraja","Africa's Talking",
  "XGBoost","scikit-learn","Docker","Clerk Auth","Cloudinary","Vercel",
];

function Bar({ name, pct, vis }: { name: string; pct: number; vis: boolean }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
        <span style={{ fontSize: 14, color: "#fff", fontWeight: 500 }}>{name}</span>
        <span style={{ fontSize: 13, color: "var(--cyan)" }}>{pct}%</span>
      </div>
      <div className="skill-track">
        <div className="skill-fill" style={{ width: vis ? `${pct}%` : "0%" }} />
      </div>
    </div>
  );
}

export default function Skills() {
  const [ref, vis] = useInView();

  return (
    <section id="skills" style={{ padding: "100px 6%", background: "var(--navy)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <span className="section-tag">What I Know</span>
          <h2 className="section-title">My <span>Skills</span></h2>
          <div style={{ width: 60, height: 3, background: "linear-gradient(90deg, var(--cyan), var(--pink))", borderRadius: 99, margin: "16px auto 0" }} />
        </div>

        <div ref={ref} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, marginBottom: 56 }}>
          <div style={{ opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(24px)", transition: "all .7s ease" }}>
            {SKILLS_LEFT.map((s) => <Bar key={s.name} name={s.name} pct={s.pct} vis={vis} />)}
          </div>
          <div style={{ opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(24px)", transition: "all .7s ease .12s" }}>
            {SKILLS_RIGHT.map((s) => <Bar key={s.name} name={s.name} pct={s.pct} vis={vis} />)}
          </div>
        </div>

        {/* Badge cloud */}
        <div style={{ textAlign: "center" }}>
          <p style={{ fontSize: 13, color: "rgba(255,255,255,.4)", marginBottom: 16, letterSpacing: 1, textTransform: "uppercase" }}>Full Tech Stack</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center" }}>
            {BADGES.map((b) => (
              <span
                key={b}
                style={{
                  padding: "6px 14px",
                  background: "rgba(0,212,255,.06)",
                  border: "1px solid rgba(0,212,255,.18)",
                  borderRadius: 6,
                  fontSize: 13,
                  color: "rgba(255,255,255,.7)",
                  transition: "all .2s",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "var(--cyan)";
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--cyan)";
                  (e.currentTarget as HTMLElement).style.background = "rgba(0,212,255,.12)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,.7)";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,212,255,.18)";
                  (e.currentTarget as HTMLElement).style.background = "rgba(0,212,255,.06)";
                }}
              >
                {b}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
