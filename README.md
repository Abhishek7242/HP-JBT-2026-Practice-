# 📚 HP JBT 2026 — Practice MCQ App

> A fully offline, browser-based MCQ practice app for the **Himachal Pradesh Junior Basic Teacher (JBT / D.El.Ed)** recruitment exam 2026. Practice **1,000+ questions** across all major exam subjects — no internet required after setup.

<br/>

## 🖥️ Live Preview

![App Screenshot](https://img.shields.io/badge/Status-Live%20%26%20Ready-22d3a5?style=for-the-badge&logo=github)

Simply open `index.html` in any modern browser — no server, no build step, no installation.

---

## ✨ Features

- ✅ **1,000+ curated MCQ questions** covering all JBT 2026 syllabus topics
- 📊 **Live score tracker** — correct, wrong, and percentage in real time
- 💡 **Hint system** — reveal a subject hint for every question
- 🔄 **Smooth navigation** — forward, backward, and full reset
- ⌨️ **Keyboard shortcuts** for fast practice (see below)
- 📱 **Fully responsive** — works great on mobile, tablet, and desktop
- 🌑 **Dark mode only** — premium glassmorphism UI with animated background
- 🔖 **Subject tag on every question** — know which topic you're practising instantly
- ⚡ **Zero dependencies** — pure HTML, CSS, and JavaScript (ES Modules)

---

## 📂 Project Structure

```
JBT Practice/
│
├── index.html                  # Main app UI
├── styles.css                  # Premium dark theme & animations
├── script.js                   # Quiz logic & keyboard shortcuts
│
├── hp_jbt_500_questions.js     # 1000 MCQ questions array (ES Module)
└── generate.js                 # Script to regenerate questions (Node.js)
```

---

## 📖 Subjects Covered

| Subject | # Questions | Topics |
|---|---|---|
| 📐 **Mathematics** | 150+ | Arithmetic, Percentages, Simple Interest, Algebra, Speed & Distance |
| 🔤 **Hindi Grammar** | 150+ | Sandhi, Samas, Vilom, Paryayvachi, Muhavare, Upsarg/Pratyay |
| 🔠 **English Grammar** | 200+ | Subject-Verb Agreement, Antonyms/Synonyms, Tenses, Prepositions |
| 🧠 **Child Psychology & Pedagogy** | 150+ | Piaget, Vygotsky, Skinner, RTE Act, NEP 2020, Inclusive Education |
| 🔬 **Science & EVS** | 150+ | Biology, Physics, Chemistry, Environment, Human Body |
| 🏔️ **HP General Knowledge** | 200+ | History, Geography, Rivers, Districts, Culture, Current Affairs |

---

## ⌨️ Keyboard Shortcuts

| Key | Action |
|---|---|
| `→` or `Space` | Next question |
| `←` | Previous question |
| `1` | Select Option A |
| `2` | Select Option B |
| `3` | Select Option C |
| `4` | Select Option D |

---

## 🚀 How to Run

### Option 1 — Open Directly (Recommended)
> ⚠️ Because the app uses ES Modules (`import/export`), you need a local server or VS Code extension. Opening `index.html` directly via `file://` may not work in all browsers.

**Using VS Code Live Server:**
1. Install the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension
2. Right-click `index.html` → **Open with Live Server**

**Using Python (if installed):**
```bash
python -m http.server 5500
```
Then open `http://localhost:5500` in your browser.

---

### Option 2 — GitHub Pages (Recommended for sharing)
1. Push this repo to GitHub
2. Go to **Settings → Pages**
3. Set source to `main` branch, `/ (root)` folder
4. Your app will be live at `https://<your-username>.github.io/<repo-name>/`

---

## 🔧 Regenerating Questions

To regenerate or add more questions, run:

```bash
node generate.js
```

This regenerates `hp_jbt_500_questions.js` with a fresh set of 1,000 questions. You can edit `generate.js` to add your own custom questions or topic areas.

---

## 💡 HP JBT Exam Syllabus (2026)

This app is aligned with the official HP TET / JBT CET 2026 syllabus as announced by **HPBOSE (Himachal Pradesh Board of School Education)**:

- **Part I** — Child Development & Pedagogy
- **Part II** — Language I (Hindi)
- **Part III** — Language II (English)
- **Part IV** — Mathematics & Environmental Studies (Science)
- **Part V** — General Awareness (HP GK & Current Affairs)

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Semantic structure & accessibility |
| CSS3 | Glassmorphism UI, animations, responsive layout |
| JavaScript (ES Modules) | Quiz logic, keyboard shortcuts, score tracking |
| Google Fonts (Inter + Outfit) | Premium typography |
| Node.js | Question generation script only |

---

## 📸 UI Highlights

- 🌌 **Animated background** — subtle grid + floating glow orbs
- 💎 **Glassmorphism cards** — frosted-glass topbar and question card
- 🌈 **Gradient progress bar** — shimmer animation as you progress
- 🎯 **Color-coded options** — green for correct, red for wrong, with smooth transitions
- 🔔 **Toast notifications** — slide-in result messages (auto-dismiss after 2s)

---

## 🤝 Contributing

Feel free to contribute more questions or improve the UI!

1. Fork this repository
2. Add questions to `generate.js` under the correct subject section
3. Run `node generate.js` to rebuild the question file
4. Open a Pull Request

---

## 📄 License

This project is open-source and free to use for educational purposes.

---

<div align="center">

Made with ❤️ for HP JBT Aspirants 2026

**Best of luck with your exam! 🏔️**

</div>
