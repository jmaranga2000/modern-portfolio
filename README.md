# James Mwangi — Portfolio v2

Dark navy portfolio inspired by the @aslicecode design — with cyan glow effects, pink CTA buttons, circular avatar with animated rings, typing animation, and stat counters.

---

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Build for production
```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
portfolio2/
├── app/
│   ├── layout.tsx        # Root layout — Poppins + Rajdhani fonts
│   ├── page.tsx          # Main page
│   └── globals.css       # All design tokens, animations, utility classes
├── components/
│   ├── Navbar.tsx        # Fixed nav: logo | links | moon toggle + Download CV
│   ├── Hero.tsx          # Circular glowing avatar + typing animation + stat bar
│   ├── About.tsx         # Personal info grid + story
│   ├── Skills.tsx        # Animated skill bars + badge cloud
│   ├── Services.tsx      # 6-card grid with cyan/pink alternating icons
│   ├── Portfolio.tsx     # 6 project cards with colored top bands
│   ├── Testimonials.tsx  # 4 client cards
│   ├── Contact.tsx       # Form + WhatsApp CTA + info cards
│   └── Footer.tsx        # 3-col footer with social icons
└── public/
    └── cv.pdf            # ← Add your CV here for the Download CV button
```

---

## ✏️ Customisation

### Replace placeholder info
| File | What to update |
|---|---|
| `components/Hero.tsx` | Your name, roles list |
| `components/About.tsx` | Your bio, info table |
| `components/Navbar.tsx` | Your WhatsApp number |
| `components/Footer.tsx` | Social links, email, phone |
| `components/Contact.tsx` | WhatsApp number (`254700000000`) |
| `public/cv.pdf` | Upload your actual CV |

### Add your photo
Replace the `👨🏿‍💻` emoji in `Hero.tsx` and `About.tsx` with:
```tsx
import Image from "next/image";
<Image src="/me.jpg" alt="James Mwangi" fill style={{ objectFit: "cover" }} />
```
Then place `me.jpg` in the `/public` folder.

---

## 🎨 Design Tokens (in globals.css)

| Token | Value | Usage |
|---|---|---|
| `--navy` | `#0b0f1a` | Main background |
| `--navy-mid` | `#0d1224` | Alternate sections |
| `--cyan` | `#00d4ff` | Primary accent, glow |
| `--pink` | `#ff2d78` | CTA buttons, accents |
| Heading font | Rajdhani | Bold titles |
| Body font | Poppins | All body text |

---

## 🌍 Deploy to Vercel

```bash
npx vercel
```

Or push to GitHub and import at [vercel.com](https://vercel.com).

---

Built with ♥ in Nairobi, Kenya 🇰🇪
