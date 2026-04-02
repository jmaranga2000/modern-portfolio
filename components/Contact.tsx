"use client";
import { useState } from "react";
import {
  FaMapMarkerAlt,
  FaEnvelope,
  FaClock,
  FaWhatsapp,
} from "react-icons/fa";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    msg: "",
  });
  const [sent, setSent] = useState(false);

  const submit = () => {
    if (!form.name || !form.email || !form.msg) return;

    // TODO: connect to backend / API
    console.log(form);

    setSent(true);
    setForm({ name: "", email: "", subject: "", msg: "" });
  };

  return (
    <section
      id="contact"
      className="py-20 px-5 md:px-[6%]"
      style={{ background: "var(--navy)" }}
    >
      <div className="max-w-[1200px] mx-auto">
        
        {/* Heading */}
        <div className="text-center mb-14">
          <span className="section-tag">Get In Touch</span>
          <h2 className="section-title">
            Contact <span>Me</span>
          </h2>
          <div className="w-16 h-[3px] bg-gradient-to-r from-cyan-400 to-pink-500 rounded-full mx-auto mt-4" />
        </div>

        {/* Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
          
          {/* LEFT — INFO */}
          <div>
            <h3 className="text-white text-xl font-bold mb-3">
              Let’s Build Something{" "}
              <span className="text-cyan-400">Great</span>
            </h3>

            <p className="text-white/60 text-sm leading-relaxed mb-8">
              Ready to launch your digital product? Whether it&apos;s a web app,
              M-Pesa integration, or a full SaaS platform — let’s talk and make it happen.
            </p>

            {/* Info items */}
            <div className="space-y-4 mb-6">
              {[
                {
                  icon: <FaMapMarkerAlt />,
                  label: "Location",
                  value: "Nairobi, Kenya 🇰🇪",
                },
                {
                  icon: <FaEnvelope />,
                  label: "Email",
                  value: "jmaranga35@gmail.com",
                },
                {
                  icon: <FaClock />,
                  label: "Response",
                  value: "Within 24 hours",
                },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-full flex items-center justify-center bg-cyan-400/10 border border-cyan-400/20 text-cyan-400">
                    {item.icon}
                  </div>

                  <div>
                    <div className="text-xs text-cyan-400 uppercase font-semibold tracking-wider">
                      {item.label}
                    </div>
                    <div className="text-white/70 text-sm">
                      {item.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/254750468852?text=Hi%20James%2C%20I%20saw%20your%20portfolio%20and%20I%27d%20like%20to%20work%20with%20you"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 rounded-xl border border-green-400/30 bg-green-400/10 hover:shadow-[0_0_25px_rgba(37,211,102,0.2)] transition"
            >
              <FaWhatsapp className="text-green-400 text-xl" />

              <div>
                <div className="text-green-400 font-semibold">
                  Chat on WhatsApp
                </div>
                <div className="text-white/50 text-xs">
                  Fastest response · Available now
                </div>
              </div>

              <span className="ml-auto text-green-400">→</span>
            </a>
          </div>

          {/* RIGHT — FORM */}
          <div>
            {sent ? (
              <div className="h-full min-h-[280px] flex flex-col items-center justify-center text-center gap-4 rounded-xl border border-cyan-400/20 bg-cyan-400/5">
                <div className="text-5xl">✅</div>
                <h3 className="text-cyan-400 text-lg font-bold">
                  Message Sent!
                </h3>
                <p className="text-white/60 text-sm">
                  I’ll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="px-5 py-2 border border-cyan-400 text-cyan-400 rounded-md hover:bg-cyan-400/10 transition"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    className="field"
                    placeholder="Your Name"
                    value={form.name}
                    onChange={(e) =>
                      setForm({ ...form, name: e.target.value })
                    }
                  />
                  <input
                    className="field"
                    type="email"
                    placeholder="Email Address"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                  />
                </div>

                <input
                  className="field"
                  placeholder="Subject"
                  value={form.subject}
                  onChange={(e) =>
                    setForm({ ...form, subject: e.target.value })
                  }
                />

                <textarea
                  className="field"
                  rows={5}
                  placeholder="Your message..."
                  value={form.msg}
                  onChange={(e) =>
                    setForm({ ...form, msg: e.target.value })
                  }
                />

                <button
                  onClick={submit}
                  className="px-6 py-2 bg-pink-500 text-white rounded-md font-semibold hover:opacity-90 transition self-start"
                >
                  Send Message →
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}