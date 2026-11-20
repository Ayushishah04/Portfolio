# Ayushi Shah — Fresher Software Developer Portfolio

A responsive, high-performance portfolio website built with **React** and **Tailwind CSS**, tailored specifically for entry-level and fresher **Software Development Engineer (SDE)** roles.

---

## 🌟 Highlights & Key Features

- **Built with React 18**: Pure frontend single-page application using React hooks (`useState`, `useEffect`) and clean component architecture.
- **Instant Browser Viewing (No Setup Needed)**: Double-click `index.html` to open directly in Google Chrome, Microsoft Edge, or any modern browser without needing Node.js or a build server.
- **Sleek Developer Aesthetic**: Dark mode (default) and Light mode with persistent state (`localStorage`), glow gradients, and terminal-style profile card.
- **Interactive Project Showcase**: Features the requested **DevPulse** placeholder project with a **Live Interactive Demo Sandbox** modal where recruiters can test task tracking and habit streaks live.
- **Accurate Resume Details**:
  - **Academic Background**: J.C. Bose UST (YMCA) BCA Graduate with 8.02 CGPA, Rawal Convent School XII (85.2%) & X (90.4%).
  - **Internship**: Web Developer Intern at EA Immigrations (10+ responsive websites, 65% speed boost, 80% inquiry boost).
  - **Skills Matrix**: Java, C++, Python, JavaScript (ES6+), React.js, HTML5/CSS3, Tailwind, MySQL, DSA, OOP, OS, DBMS, Computer Networks, Git, Linux, Google Cloud, WordPress.
  - **Certifications & Achievements**: HackerRank Software Engineer Intern, Google Cloud Gen AI, 200+ LeetCode problems solved, Google Cloud Arcade Champion, School House & Discipline Captain.
- **Full Printable Resume Modal**: Click **"View Full Resume"** or **"Print / Save PDF"** to view and print the resume formatted identically to the document.
- **Interactive Contact Hub**: One-click email copy with instant feedback toast, click-to-call, LinkedIn & GitHub quick links, plus an interactive contact form.

---

## 🚀 How to View Right Now

### Option 1: Double-Click `index.html` (Instant)
Simply open the project folder in File Explorer and double-click **`index.html`**. It will open in your default browser immediately with zero installation required!

### Option 2: Using Python (Optional Local Server)
If you prefer running a local HTTP server:
```bash
python -m http.server 3000
```
Then visit `http://localhost:3000` in your browser.

### Option 3: Modern Vite / React Build (When Node.js is installed)
A standard modular React source tree is also provided in the `src/` directory!
```bash
# 1. Install dependencies
npm install

# 2. Start Vite local development server
npm run dev

# 3. Build for production (outputs to dist/)
npm run build
```

---

## 📁 Project Structure

```
Portfolio/
├── index.html                  # Standalone React 18 App (opens instantly in browser)
├── package.json                # Standard React + Vite project configuration
├── vite.config.js              # Vite configuration
├── README.md                   # Project documentation & usage guide
└── src/                        # Modular React component source tree
    ├── main.jsx                # React root mount entry point
    ├── App.jsx                 # App root component with state & theme toggle
    ├── index.css               # Base styles & print media styles
    ├── data/
    │   └── portfolioData.js    # Centralized data model loaded from resume
    └── components/
        ├── Navbar.jsx          # Sticky glassmorphism navbar & theme toggle
        ├── Hero.jsx            # Hero section with interactive terminal
        ├── About.jsx           # Fresher story & 4 strength pillars
        ├── Skills.jsx          # Interactive category filter tabs & skill cards
        ├── Projects.jsx        # Featured placeholder project showcase
        ├── ProjectDemoModal.jsx# Live interactive sandbox demo
        ├── Experience.jsx      # EA Immigrations internship details
        ├── Education.jsx       # Academic timeline (YMCA UST & Schooling)
        ├── Certifications.jsx  # HackerRank, Google Cloud, Simplilearn & Achievements
        ├── Contact.jsx         # Direct cards & interactive contact form
        ├── ResumeModal.jsx     # Formatted printable resume modal
        └── Footer.jsx          # Footer & smooth back-to-top button
```

---

## 🛠️ How to Customize or Add New Projects

All portfolio data is separated cleanly in `src/data/portfolioData.js` (and embedded in `index.html`):

1. **To update contact details or bio**:
   Open `src/data/portfolioData.js` (or `index.html`), find the `personal` object, and edit `email`, `phone`, or `aboutShort`.
2. **To add your next project**:
   In the `projects` section, copy the structure of `placeholderProject` and add your project title, description, live link, and GitHub repository URL.
3. **To update skills or certifications**:
   Simply append items to the `skills.categories` or `certifications` arrays.

---

## 🌐 1-Click Free Deployment Options

- **GitHub Pages**: Push this repository to GitHub, go to **Settings > Pages**, and select the branch to publish `index.html` live on `<username>.github.io/portfolio`.
- **Vercel / Netlify**: Connect your GitHub repository to Vercel or Netlify for automatic zero-configuration continuous deployment.
