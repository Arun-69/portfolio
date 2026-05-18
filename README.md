# Arun K — Personal Portfolio

A modern, premium, animated personal portfolio website built with React.js, Vite, Ant Design, Tailwind CSS, and Framer Motion.

---

## 🚀 Tech Stack

| Tech | Purpose |
|------|---------|
| React.js 18 | UI Framework |
| Vite 5 | Build Tool |
| Ant Design 5 | UI Components |
| Tailwind CSS 3 | Utility Styling |
| Framer Motion 11 | Animations |
| React Icons | Skill Icons |
| React Type Animation | Typing Effect |
| React CountUp | Animated Counters |
| React Intersection Observer | Scroll Triggers |
| Lucide React | Icon Set |

---

## 📁 Folder Structure

```
src/
├── assets/
│   ├── images/         # Profile photo (profile.jpg)
│   ├── icons/
│   └── resume/
├── components/
│   ├── animations/
│   │   ├── LoadingScreen.jsx   # Premium animated loading screen
│   │   └── FadeInSection.jsx   # Scroll-triggered fade animation wrapper
│   ├── common/
│   │   ├── CustomCursor.jsx    # Animated custom cursor
│   │   ├── ScrollProgress.jsx  # Scroll progress top bar
│   │   ├── ScrollToTop.jsx     # Scroll to top floating button
│   │   └── SectionTitle.jsx    # Reusable section heading
│   ├── layout/
│   │   ├── Navbar.jsx          # Sticky navbar with mobile menu
│   │   └── Footer.jsx          # Footer with social links
│   └── sections/
│       ├── Hero.jsx            # Hero section with typing animation
│       ├── About.jsx           # About with stats counters
│       ├── Skills.jsx          # Skills with icons + progress bars
│       ├── Experience.jsx      # Timeline with Ant Design
│       ├── Projects.jsx        # Glassmorphism project cards
│       ├── Education.jsx       # Education card
│       └── Contact.jsx         # Contact form with Ant Design
├── data/
│   └── portfolioData.js        # All portfolio content in one place
├── styles/
│   └── globals.css             # Global styles, custom cursor, glass effects
├── App.jsx                     # Root component with loading state
└── main.jsx                    # React entry point
```

---

## ⚙️ Installation & Setup

### 1. Create project (if starting fresh)
```bash
npm create vite@latest arun-portfolio -- --template react
cd arun-portfolio
```

### 2. Copy all files from this project into the folder

### 3. Install dependencies
```bash
npm install
```

### 4. Run development server
```bash
npm run dev
```

### 5. Build for production
```bash
npm run build
```

### 6. Preview production build
```bash
npm run preview
```

---

## 🖼️ Adding Your Profile Photo

1. Place your photo at `public/profile.jpg`
2. In `src/components/sections/Hero.jsx`, find the comment:
   ```
   {/* NOTE: Replace above div with: <img src="/profile.jpg" alt="Arun K" className="w-full h-full object-cover" /> */}
   ```
3. Replace the placeholder div with the `<img>` tag shown

---

## 📄 Adding Your Resume PDF

1. Place your resume PDF at `public/resume.pdf`
2. The "Download CV" button in Hero and the "Resume" button in Navbar will auto-download it

---

## 🎨 Customization

All personal data is in `src/data/portfolioData.js`:
- `personalInfo` — Name, email, phone, GitHub, LinkedIn
- `stats` — Animated counters
- `skills` — All skills with icons, colors, and levels
- `experience` — Work history
- `projects` — Portfolio projects
- `education` — Academic background

---

## 📦 All Dependencies

```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.22.0",
    "antd": "^5.13.0",
    "@ant-design/icons": "^5.3.0",
    "framer-motion": "^11.0.0",
    "lucide-react": "^0.363.0",
    "react-icons": "^5.0.0",
    "react-type-animation": "^3.2.0",
    "react-intersection-observer": "^9.5.3",
    "react-scroll": "^1.9.0",
    "react-countup": "^6.5.0"
  }
}
```

---

## ✨ Features

- ⚡ Premium animated loading screen with progress bar
- 🎯 Custom cursor with hover effects
- 📊 Scroll progress indicator
- 🧭 Sticky navbar with active section highlight + mobile menu
- 💻 Hero section with typing animation + floating tech badges
- 📈 About section with animated counter stats
- 🛠️ Skills section with category filter + icon + animated progress bars
- 📅 Experience section with Ant Design Timeline
- 🃏 3D tilt glassmorphism project cards
- 🎓 Education section
- 📬 Contact form with Ant Design
- ⬆️ Scroll to top button
- 📱 Fully responsive (mobile-first)
- 🌑 Dark theme throughout
