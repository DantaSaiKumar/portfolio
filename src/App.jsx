import { useState, useEffect, useRef } from "react";
import profile from "./assets/profile.jpeg";

const NAV_LINKS = ["Home", "About", "Skills", "Projects", "Experience", "Education", "Certifications", "Contact"];

const skills = {
  technical: [
    { name: "Python", icon: "🐍" },
    { name: "C / C++", icon: "</>" },
    { name: "Java", icon: "☕" },
    { name: "Scikit-Learn", icon: "🤖" },
    { name: "Numpy / Pandas", icon: "📊" },
    { name: "Matplotlib", icon: "📈" },
    { name: "HTML & CSS", icon: "🌐" },
    { name: "Git & GitHub", icon: "🔗" },
    { name: "Streamlit", icon: "⚡" },
    { name: "Jupyter", icon: "📓" },
  ],
  soft: [
    { name: "Problem Solving", icon: "💡" },
    { name: "Team Management", icon: "👥" },
    { name: "Communication", icon: "💬" },
    { name: "Adaptability", icon: "🔄" },
  ],
};

const projects = [
  {
    title: "Crop Yield Prediction",
    tech: ["Python", "Scikit-learn", "Streamlit", "XGBoost"],
    date: "Nov 2025",
    desc: "ML pipeline trained on 12,000+ agricultural records, achieving R² of 0.93 with Random Forest. Deployed as a Streamlit app delivering real-time predictions in under 0.4 seconds.",
    highlights: ["R² score 0.86–0.93", "28% stability improvement", "72% predictive power from top 5 features"],
    github: "https://github.com/DantaSaiKumar/Crop-Yield-Prediction",
    demo: "https://crop-yield-prediction-smgkyzprleipscamr7brnx.streamlit.app/",
    bg: "#0a1f0a",
    label: "🌾",
    labelText: "CROP YIELD",
  },
  {
    title: "MBTI Personality Predictor",
    tech: ["Python", "Streamlit", "Scikit-learn", "TF-IDF"],
    date: "Jul 2025",
    desc: "Text-based MBTI classifier trained on 8,600 labeled posts with TF-IDF (15K vocab). Four binary classifiers achieving 77–84% validation accuracy with Plotly visualizations.",
    highlights: ["77–84% accuracy", "8.6K training posts", "~70% interpretability gain"],
    github: "https://github.com/DantaSaiKumar/ML-model",
    demo: "https://ml-model-7awkaapppp8kwivu9fxwcmx.streamlit.app/",
    bg: "#0d0a1f",
    label: "🧠",
    labelText: "MBTI AI",
  },
];

const certifications = [
  { name: "Build Generative AI Apps with No-Code Tools", org: "Infosys", date: "Sep 2025", link: "https://drive.google.com/file/d/127INRBRsQVZkvhrptVx-iuICC9J5pBjb/view" },
  { name: "Machine Learning & AI Training", org: "Lovely Professional University", date: "Aug 2025", link: "https://drive.google.com/file/d/1_eZXyk5ZhNkuHdggAUWTiOkUXSvGAxsY/view" },
  { name: "Mastering in C: Basic to Beyond", org: "CSE Pathshala", date: "Mar 2024", link: "https://drive.google.com/file/d/1pa2zZ5eLsXkPXZ9fpCRUk2BunLuoTyCP/view" },
  { name: "Legacy Responsive Web Design V8", org: "FreeCodeCamp", date: "Sep 2023", link: "https://your-cert-link-4.com" },
];

const training = [
  {
    title: "Machine Learning & AI Training",
    org: "Lovely Professional University",
    date: "Jul 2025",
    certLink: "https://drive.google.com/file/d/1_eZXyk5ZhNkuHdggAUWTiOkUXSvGAxsY/view",
    points: [
      "Worked on data preprocessing, feature extraction (TF-IDF), and ML model evaluation.",
      "Practiced supervised/unsupervised learning, pipeline building, and optimization techniques.",
      "Gained foundational exposure to Deep Learning, LLMs, and RAG workflows.",
      "Implemented end-to-end ML workflows from raw data handling to model output.",
      "Applied model validation techniques including train-test split and cross-validation.",
      "Developed understanding of deployment and interactive ML app integration.",
    ],
  },
];

const education = [
  {
    degree: "B.Tech in Computer Science (AI & Machine Learning)",
    institution: "Lovely Professional University",
    location: "Phagwara, Punjab",
    period: "Aug 2023 – Present",
    score: "7.54",
    icon: "🎓",
  },
  {
    degree: "Intermediate (Class XII)",
    institution: "Sri Chaitanya Junior College",
    location: "Visakhapatnam, Andhra Pradesh",
    period: "Jun 2021 – Mar 2023",
    score: "92.4%",
    icon: "🏫",
  },
  {
    degree: "Matriculation (Class X)",
    institution: "Sri Chaitanya School",
    location: "Visakhapatnam, Andhra Pradesh",
    period: "Jun 2020 – Mar 2021",
    score: "99.1%",
    icon: "🏫",
  },
];

const achievements = [
  { text: "Hands-on AI/ML model development training on AWS at Student Community Day", date: "Dec 2025", icon: "☁️" },
  { text: "Recognized as Top 100 Performer in YoungTurks25 by Naukri", date: "Sep 2025", icon: "🏆" },
  { text: "Solved 100+ LeetCode challenges, demonstrating consistent problem-solving", date: "Feb 2025", icon: "💡" },
  { text: "Volunteered at CVR Welfare Organization — community support & plantation drives", date: "Jul 2024", icon: "🌱" },
];

function useInView(ref, threshold = 0.15) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [ref, threshold]);
  return inView;
}

function Section({ id, children, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref);
  return (
    <section
      id={id}
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(40px)",
        transition: "opacity 0.7s ease, transform 0.7s ease",
      }}
    >
      {children}
    </section>
  );
}



export default function Portfolio() {
  const [activeNav, setActiveNav] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [selectedProject, setSelectedProject] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [cursor, setCursor] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const move = (e) => setCursor({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = NAV_LINKS.map(n => document.getElementById(n.toLowerCase()));
      const scrollY = window.scrollY + 120;
      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i] && sections[i].offsetTop <= scrollY) {
          setActiveNav(NAV_LINKS[i]);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setFormState({ name: "", email: "", message: "" });
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Space+Mono:wght@400;700&display=swap');
        :root {
          --bg: #080b12;
          --surface: #0f1420;
          --surface2: #141926;
          --accent: #00e5ff;
          --accent2: #7b61ff;
          --text: #e8eaf0;
          --text-muted: #7a8196;
          --border: rgba(0,229,255,0.12);
          --bar-bg: rgba(255,255,255,0.07);
          --glow: rgba(0,229,255,0.15);
        }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body {
          background: var(--bg);
          color: var(--text);
          font-family: 'Space Mono', monospace;
          cursor: none;
          overflow-x: hidden;
        }
        ::selection { background: var(--accent2); color: #fff; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: var(--bg); }
        ::-webkit-scrollbar-thumb { background: var(--accent2); border-radius: 2px; }

        .cursor-dot {
          position: fixed;
          top: 0; left: 0;
          width: 10px; height: 10px;
          background: var(--accent);
          border-radius: 50%;
          pointer-events: none;
          z-index: 9999;
          transform: translate(-50%, -50%);
          transition: transform 0.05s;
          box-shadow: 0 0 12px var(--accent);
        }
        .cursor-ring {
          position: fixed;
          top: 0; left: 0;
          width: 36px; height: 36px;
          border: 1.5px solid rgba(0,229,255,0.4);
          border-radius: 50%;
          pointer-events: none;
          z-index: 9998;
          transform: translate(-50%, -50%);
          transition: transform 0.12s ease;
        }

        nav {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 100;
          background: rgba(8,11,18,0.85);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border);
          padding: 0 6vw;
          height: 64px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .logo {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: 22px;
          color: var(--accent);
          letter-spacing: -0.02em;
          cursor: pointer;
        }
        .logo span { color: var(--text-muted); }
        .nav-links { display: flex; gap: 32px; list-style: none; }
        .nav-links a {
          font-family: 'Space Mono', monospace;
          font-size: 12px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--text-muted);
          text-decoration: none;
          cursor: pointer;
          transition: color 0.2s;
          position: relative;
          padding-bottom: 2px;
        }
        .nav-links a.active, .nav-links a:hover { color: var(--accent); }
        .nav-links a.active::after {
          content: '';
          position: absolute;
          bottom: -2px; left: 0; right: 0;
          height: 1px;
          background: var(--accent);
        }
        .hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          cursor: pointer;
          padding: 4px;
        }
        .hamburger span {
          width: 22px; height: 2px;
          background: var(--text);
          border-radius: 1px;
          transition: all 0.3s;
        }
        .mobile-menu {
          position: fixed;
          top: 64px; left: 0; right: 0;
          background: rgba(8,11,18,0.97);
          border-bottom: 1px solid var(--border);
          padding: 20px 6vw;
          z-index: 99;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .mobile-menu a {
          font-family: 'Space Mono', monospace;
          font-size: 13px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--text-muted);
          text-decoration: none;
          cursor: pointer;
        }
        .mobile-menu a:hover { color: var(--accent); }

        main { padding-top: 64px; }

        /* HERO */
        #home {
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding: 0 8vw;
          position: relative;
          overflow: hidden;
        }
        .hero-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(0,229,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,229,255,0.03) 1px, transparent 1px);
          background-size: 60px 60px;
        }
        .hero-glow {
          position: absolute;
          width: 600px; height: 600px;
          background: radial-gradient(circle, rgba(123,97,255,0.12), transparent 70%);
          top: 50%; left: 60%;
          transform: translate(-50%, -50%);
          pointer-events: none;
        }
        .hero-content { position: relative; z-index: 1; max-width: 700px; }
        .hero-label {
          font-family: 'Space Mono', monospace;
          font-size: 12px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--accent);
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .hero-label::before {
          content: '';
          display: inline-block;
          width: 36px; height: 1px;
          background: var(--accent);
        }
        .hero-name {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: clamp(48px, 7vw, 88px);
          line-height: 1.0;
          letter-spacing: -0.03em;
          color: var(--text);
          margin-bottom: 16px;
        }
        .hero-name .accent { color: var(--accent); }
        .hero-role {
          font-family: 'Space Mono', monospace;
          font-size: clamp(14px, 1.8vw, 18px);
          color: var(--text-muted);
          margin-bottom: 32px;
          line-height: 1.6;
        }
        .hero-btns { display: flex; gap: 16px; flex-wrap: wrap; }
        .btn-primary {
          background: var(--accent);
          color: #080b12;
          border: none;
          padding: 14px 32px;
          font-family: 'Space Mono', monospace;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          cursor: pointer;
          transition: all 0.2s;
          clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px));
        }
        .btn-primary:hover { background: #fff; transform: translateY(-2px); }
        .btn-outline {
          background: transparent;
          color: var(--text-muted);
          border: 1px solid var(--border);
          padding: 14px 32px;
          font-family: 'Space Mono', monospace;
          font-size: 12px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          cursor: pointer;
          transition: all 0.2s;
        }
        .btn-outline:hover { border-color: var(--accent); color: var(--accent); transform: translateY(-2px); }
        .hero-stats {
          display: flex;
          gap: 48px;
          margin-top: 56px;
          padding-top: 32px;
          border-top: 1px solid var(--border);
        }
        .stat-num {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: 36px;
          color: var(--accent);
          line-height: 1;
        }
        .stat-label {
          font-family: 'Space Mono', monospace;
          font-size: 11px;
          color: var(--text-muted);
          letter-spacing: 0.08em;
          margin-top: 4px;
          text-transform: uppercase;
        }

        /* SECTIONS */
        .section-wrap {
          padding: 100px 8vw;
        }
        .section-tag {
          font-family: 'Space Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: var(--accent);
          margin-bottom: 12px;
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .section-tag::before {
          content: '';
          display: inline-block;
          width: 24px; height: 1px;
          background: var(--accent);
        }
        .section-title {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: clamp(32px, 4vw, 52px);
          letter-spacing: -0.02em;
          color: var(--text);
          margin-bottom: 56px;
          line-height: 1.1;
        }

        /* ABOUT - see ABOUT NEW below */

        /* SKILLS */
        .skills-section-inner { max-width: 1000px; margin: 0 auto; }
        .skills-sub-title {
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 18px;
          color: var(--accent);
          text-align: center;
          margin-bottom: 28px;
          letter-spacing: 0.06em;
        }
        .skill-cards-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 16px;
          justify-content: center;
          margin-bottom: 56px;
        }
        .skill-icon-card {
          background: var(--surface);
          border: 1.5px solid var(--border);
          border-radius: 14px;
          width: 148px;
          height: 120px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 12px;
          cursor: default;
          transition: border-color 0.25s, transform 0.25s, box-shadow 0.25s;
          position: relative;
          overflow: hidden;
        }
        .skill-icon-card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 50% 0%, rgba(0,229,255,0.07), transparent 70%);
          opacity: 0;
          transition: opacity 0.3s;
        }
        .skill-icon-card:hover {
          border-color: var(--accent);
          transform: translateY(-5px);
          box-shadow: 0 8px 32px rgba(0,229,255,0.12);
        }
        .skill-icon-card:hover::before { opacity: 1; }
        .skill-card-icon {
          font-size: 32px;
          line-height: 1;
        }
        .skill-card-icon-text {
          font-family: 'Space Mono', monospace;
          font-size: 17px;
          font-weight: 700;
          color: var(--text);
          line-height: 1;
        }
        .skill-card-name {
          font-family: 'Space Mono', monospace;
          font-size: 12px;
          color: var(--text-muted);
          text-align: center;
          letter-spacing: 0.04em;
          padding: 0 8px;
        }
        .soft-cards-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 16px;
          justify-content: center;
        }
        .soft-icon-card {
          background: var(--surface);
          border: 1.5px solid var(--border);
          border-radius: 14px;
          min-width: 200px;
          padding: 28px 32px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 12px;
          transition: border-color 0.25s, transform 0.25s;
        }
        .soft-icon-card:hover {
          border-color: var(--accent2);
          transform: translateY(-4px);
        }
        .soft-card-icon { font-size: 28px; }
        .soft-card-name {
          font-family: 'Space Mono', monospace;
          font-size: 12px;
          color: var(--text-muted);
          text-align: center;
          letter-spacing: 0.04em;
        }

        /* PROJECTS - see PROJECTS NEW below */

        /* CERTIFICATIONS */
        .certs-list { display: flex; flex-direction: column; gap: 16px; }
        .cert-card {
          background: var(--surface);
          border: 1px solid var(--border);
          padding: 24px 28px;
          display: flex;
          align-items: center;
          gap: 24px;
          transition: border-color 0.2s, transform 0.2s;
        }
        .cert-card:hover { border-color: rgba(0,229,255,0.35); transform: translateX(6px); }
        .cert-icon {
          width: 44px; height: 44px;
          background: rgba(0,229,255,0.08);
          border: 1px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
          flex-shrink: 0;
        }
        .cert-name {
          font-family: 'Syne', sans-serif;
          font-weight: 600;
          font-size: 15px;
          margin-bottom: 4px;
        }
        .cert-meta {
          font-family: 'Space Mono', monospace;
          font-size: 11px;
          color: var(--text-muted);
          letter-spacing: 0.05em;
        }
        .cert-date {
          margin-left: auto;
          font-family: 'Space Mono', monospace;
          font-size: 11px;
          color: var(--accent);
          white-space: nowrap;
          flex-shrink: 0;
        }

        /* ACHIEVEMENTS */
        .achieve-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
        .achieve-card {
          background: var(--surface);
          border: 1px solid var(--border);
          padding: 28px;
          display: flex;
          gap: 20px;
          transition: border-color 0.2s;
        }
        .achieve-card:hover { border-color: rgba(123,97,255,0.4); }
        .achieve-icon { font-size: 28px; flex-shrink: 0; margin-top: 2px; }
        .achieve-text { font-size: 14px; color: var(--text-muted); line-height: 1.7; }
        .achieve-date {
          font-family: 'Space Mono', monospace;
          font-size: 11px;
          color: var(--accent2);
          margin-top: 8px;
          letter-spacing: 0.08em;
        }

        /* CONTACT */
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 80px;
        }
        .contact-info { display: flex; flex-direction: column; gap: 24px; }
        .contact-item {
          display: flex;
          align-items: flex-start;
          gap: 16px;
        }
        .contact-icon {
          width: 44px; height: 44px;
          background: rgba(0,229,255,0.08);
          border: 1px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          flex-shrink: 0;
        }
        .contact-label {
          font-family: 'Space Mono', monospace;
          font-size: 11px;
          color: var(--text-muted);
          letter-spacing: 0.1em;
          text-transform: uppercase;
          margin-bottom: 4px;
        }
        .contact-val {
          font-size: 14px;
          color: var(--text);
          word-break: break-all;
        }
        .contact-form { display: flex; flex-direction: column; gap: 16px; }
        .form-input {
          background: var(--surface);
          border: 1px solid var(--border);
          color: var(--text);
          padding: 14px 18px;
          font-family: 'Space Mono', monospace;
          font-size: 13px;
          outline: none;
          transition: border-color 0.2s;
        }
        .form-input:focus { border-color: var(--accent); }
        .form-input::placeholder { color: var(--text-muted); }
        textarea.form-input { resize: vertical; min-height: 120px; }

        /* TRAINING */
        .training-card {
          background: var(--surface);
          border: 1px solid var(--border);
          padding: 36px 40px;
          position: relative;
          overflow: hidden;
        }
        .training-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 2px;
          background: linear-gradient(90deg, var(--accent), var(--accent2));
        }
        .training-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          margin-bottom: 24px;
          flex-wrap: wrap;
          gap: 12px;
        }
        .training-title {
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 20px;
          color: var(--text);
          margin-bottom: 4px;
        }
        .training-org {
          font-family: 'Space Mono', monospace;
          font-size: 12px;
          color: var(--accent);
          letter-spacing: 0.06em;
        }
        .training-date {
          font-family: 'Space Mono', monospace;
          font-size: 11px;
          color: var(--text-muted);
          background: rgba(0,229,255,0.07);
          border: 1px solid var(--border);
          padding: 6px 14px;
          white-space: nowrap;
          align-self: flex-start;
        }
        .training-points {
          list-style: none;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px 32px;
        }
        .training-points li {
          font-size: 13px;
          color: var(--text-muted);
          line-height: 1.7;
          display: flex;
          gap: 10px;
        }
        .training-points li::before {
          content: "▸";
          color: var(--accent);
          flex-shrink: 0;
          margin-top: 2px;
        }

        /* EDUCATION */
        .edu-timeline { display: flex; flex-direction: column; gap: 0; position: relative; }
        .edu-timeline::before {
          content: '';
          position: absolute;
          left: 20px;
          top: 0; bottom: 0;
          width: 1px;
          background: linear-gradient(180deg, var(--accent), var(--accent2), transparent);
        }
        .edu-item {
          display: flex;
          gap: 32px;
          padding: 0 0 40px 0;
          position: relative;
        }
        .edu-dot {
          width: 42px;
          height: 42px;
          background: var(--surface2);
          border: 2px solid var(--accent);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          flex-shrink: 0;
          position: relative;
          z-index: 1;
        }
        .edu-body {
          background: var(--surface);
          border: 1px solid var(--border);
          padding: 24px 28px;
          flex: 1;
          transition: border-color 0.2s, transform 0.2s;
        }
        .edu-body:hover { border-color: rgba(0,229,255,0.35); transform: translateX(4px); }
        .edu-degree {
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 16px;
          color: var(--text);
          margin-bottom: 6px;
        }
        .edu-inst {
          font-family: 'Space Mono', monospace;
          font-size: 12px;
          color: var(--accent);
          margin-bottom: 4px;
          letter-spacing: 0.04em;
        }
        .edu-meta {
          font-family: 'Space Mono', monospace;
          font-size: 11px;
          color: var(--text-muted);
          display: flex;
          gap: 20px;
          flex-wrap: wrap;
        }
        .edu-score {
          color: var(--accent2);
          font-weight: 700;
        }

        @media (max-width: 700px) {
          .training-points { grid-template-columns: 1fr; }
        }

        /* ABOUT NEW */
        .about-main-title {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: clamp(32px, 4vw, 52px);
          color: var(--accent);
          text-align: center;
          margin-bottom: 56px;
          letter-spacing: -0.02em;
        }
        .about-new-grid {
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 80px;
          align-items: center;
          max-width: 1000px;
          margin: 0 auto;
        }
        .about-text-col {}
        .about-para {
          font-size: 15px;
          color: var(--text-muted);
          line-height: 1.9;
          margin-bottom: 20px;
          text-align: justify;
        }
        .about-para strong { color: var(--text); }
        .about-action-btns { display: flex; gap: 16px; margin-top: 32px; flex-wrap: wrap; }
        .about-photo-col { display: flex; justify-content: center; }
        .about-photo-ring {
          width: 260px; height: 260px;
          border-radius: 50%;
          border: 3px solid white;
          padding: 4px;
          background: linear-gradient(135deg, var(--accent), var(--accent2));
          box-shadow: 0 0 40px rgba(0,229,255,0.2);
          flex-shrink: 0;
        }
        .about-photo-placeholder {
          width: 100%; height: 100%;
          border-radius: 50%;
          background: #1a1a2e;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }
        .about-photo-placeholder img {
          width: 100%; height: 100%;
          object-fit: cover;
          border-radius: 50%;
        }

        /* PROJECTS NEW */
        .projects-new-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 24px;
        }
        .project-new-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 16px;
          overflow: hidden;
          cursor: pointer;
          transition: transform 0.3s, box-shadow 0.3s, border-color 0.3s;
        }
        .project-new-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 16px 48px rgba(0,229,255,0.1);
          border-color: rgba(0,229,255,0.3);
        }
        .project-preview-area {
          height: 200px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 12px;
          border-bottom: 1px solid var(--border);
        }
        .project-preview-text {
          font-family: 'Space Mono', monospace;
          font-size: 13px;
          color: rgba(255,255,255,0.5);
          letter-spacing: 0.15em;
        }
        .project-new-body { padding: 24px; }

        /* MODAL */
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.8);
          backdrop-filter: blur(8px);
          z-index: 500;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }
        .modal-box {
          background: var(--surface2);
          border: 1px solid var(--border);
          border-radius: 20px;
          width: 100%;
          max-width: 480px;
          overflow: hidden;
          position: relative;
          animation: modalIn 0.3s cubic-bezier(.4,0,.2,1);
        }
        @keyframes modalIn {
          from { opacity: 0; transform: scale(0.92) translateY(20px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        .modal-close {
          position: absolute;
          top: 14px; right: 14px;
          background: rgba(255,255,255,0.08);
          border: none;
          color: var(--text-muted);
          width: 32px; height: 32px;
          border-radius: 50%;
          cursor: pointer;
          font-size: 14px;
          z-index: 1;
          transition: background 0.2s, color 0.2s;
        }
        .modal-close:hover { background: rgba(255,255,255,0.15); color: var(--text); }
        .modal-preview {
          height: 200px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 10px;
        }
        .modal-preview-label { font-size: 60px; }
        .modal-preview-text {
          font-family: 'Space Mono', monospace;
          font-size: 13px;
          color: rgba(255,255,255,0.5);
          letter-spacing: 0.15em;
        }
        .modal-body { padding: 28px 32px 32px; }
        .modal-title {
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 22px;
          margin-bottom: 12px;
          color: var(--text);
        }
        .modal-desc {
          font-size: 13px;
          color: var(--text-muted);
          line-height: 1.8;
          margin-bottom: 16px;
        }
        .modal-highlights {
          list-style: none;
          margin-bottom: 20px;
        }
        .modal-highlights li {
          font-family: 'Space Mono', monospace;
          font-size: 12px;
          color: var(--accent);
          padding: 3px 0;
        }
        .modal-highlights li::before { content: "→ "; }
        .modal-btns { display: flex; gap: 14px; flex-wrap: wrap; }

        @media (max-width: 768px) {
          .about-new-grid { grid-template-columns: 1fr; }
          .about-photo-col { order: -1; }
          .about-photo-ring { width: 200px; height: 200px; }
        }

        /* RESUME DROPDOWN */
        .resume-btn-wrap { position: relative; }
        .resume-btn {
          background: transparent;
          border: 1.5px solid var(--accent);
          color: var(--accent);
          padding: 7px 18px;
          font-family: 'Space Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          cursor: pointer;
          transition: all 0.2s;
          white-space: nowrap;
        }
        .resume-btn:hover { background: rgba(0,229,255,0.08); }
        .resume-dropdown {
          position: absolute;
          top: calc(100% + 10px);
          right: 0;
          background: var(--surface2);
          border: 1px solid var(--border);
          min-width: 200px;
          z-index: 200;
          overflow: hidden;
          box-shadow: 0 16px 48px rgba(0,0,0,0.4);
          animation: fadeDown 0.2s ease;
        }
        @keyframes fadeDown {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .resume-drop-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 14px 20px;
          font-family: 'Space Mono', monospace;
          font-size: 12px;
          color: var(--text-muted);
          text-decoration: none;
          letter-spacing: 0.05em;
          transition: background 0.15s, color 0.15s;
          border-bottom: 1px solid var(--border);
        }
        .resume-drop-item:last-child { border-bottom: none; }
        .resume-drop-item:hover { background: rgba(0,229,255,0.07); color: var(--accent); }

        /* CERTIFICATIONS NEW */
        .cert-main-title {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: clamp(28px, 4vw, 48px);
          color: var(--text);
          text-align: center;
          margin-bottom: 12px;
        }
        .cert-subtitle {
          text-align: center;
          color: var(--text-muted);
          font-family: 'Space Mono', monospace;
          font-size: 13px;
          margin-bottom: 20px;
        }
        .cert-divider {
          width: 80px;
          height: 3px;
          background: linear-gradient(90deg, var(--accent2), var(--accent));
          margin: 0 auto 56px;
          border-radius: 2px;
        }
        .certs-new-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 20px;
        }
        .cert-new-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 14px;
          padding: 28px 24px;
          display: flex;
          flex-direction: column;
          gap: 6px;
          transition: transform 0.25s, border-color 0.25s, box-shadow 0.25s;
        }
        .cert-new-card:hover {
          transform: translateY(-4px);
          border-color: rgba(0,229,255,0.4);
          box-shadow: 0 8px 32px rgba(0,229,255,0.08);
        }
        .cert-view-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          margin-top: 14px;
          padding: 9px 18px;
          border: 1.5px solid var(--accent);
          color: var(--accent);
          font-family: 'Space Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.06em;
          text-decoration: none;
          text-transform: uppercase;
          width: fit-content;
          transition: background 0.2s, color 0.2s;
        }
        .cert-view-btn:hover {
          background: rgba(0,229,255,0.1);
        }
        .cert-new-icon { font-size: 26px; margin-bottom: 8px; }
        .cert-new-name {
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 15px;
          color: var(--text);
          line-height: 1.4;
        }
        .cert-new-org {
          font-family: 'Space Mono', monospace;
          font-size: 12px;
          color: var(--text-muted);
        }
        .cert-new-date {
          font-family: 'Space Mono', monospace;
          font-size: 12px;
          color: var(--accent);
          margin-top: 6px;
        }

        /* ACHIEVEMENTS NEW */
        .achieve-new-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 20px;
        }
        .achieve-new-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 32px 24px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 14px;
          transition: transform 0.25s, border-color 0.25s;
        }
        .achieve-new-card:hover {
          transform: translateY(-5px);
          border-color: rgba(123,97,255,0.4);
        }
        .achieve-new-icon-wrap {
          width: 64px; height: 64px;
          border-radius: 16px;
          background: linear-gradient(135deg, var(--accent2), var(--accent));
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .achieve-new-text {
          font-family: 'Syne', sans-serif;
          font-weight: 600;
          font-size: 14px;
          color: var(--text);
          line-height: 1.6;
        }
        .achieve-new-date {
          font-family: 'Space Mono', monospace;
          font-size: 11px;
          color: var(--accent);
          letter-spacing: 0.08em;
        }

        /* VIEW CERTIFICATE BUTTON */
        .view-cert-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 8px 16px;
          border: 1.5px solid var(--accent);
          color: var(--accent);
          font-family: 'Space Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.06em;
          text-decoration: none;
          text-transform: uppercase;
          white-space: nowrap;
          transition: background 0.2s, color 0.2s;
        }
        .view-cert-btn:hover {
          background: rgba(0,229,255,0.1);
        }

        footer {
          text-align: center;
          padding: 40px;
          border-top: 1px solid var(--border);
          font-family: 'Space Mono', monospace;
          font-size: 12px;
          color: var(--text-muted);
          letter-spacing: 0.08em;
        }
        footer span { color: var(--accent); }

        @media (max-width: 900px) {
          .nav-links { display: none; }
          .hamburger { display: flex; }
          .about-grid, .skills-grid, .projects-grid, .contact-grid, .achieve-grid {
            grid-template-columns: 1fr;
          }
          .hero-stats { gap: 28px; flex-wrap: wrap; }
          .cert-card { flex-wrap: wrap; }
          .cert-date { margin-left: 0; }
        }
      `}</style>

      {/* Custom cursor */}
      <div className="cursor-dot" style={{ left: cursor.x, top: cursor.y }} />
      <div className="cursor-ring" style={{ left: cursor.x, top: cursor.y }} />

      {/* NAV */}
      <nav>
        <div className="logo" onClick={() => scrollTo("home")}>Portfolio<span>.</span></div>
        <ul className="nav-links">
          {NAV_LINKS.map(n => (
            <li key={n}>
              <a
                className={activeNav === n ? "active" : ""}
                onClick={() => scrollTo(n)}
              >{n}</a>
            </li>
          ))}
        </ul>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div className="resume-btn-wrap">
            <button className="resume-btn" onClick={() => setResumeOpen(r => !r)}>
              Resume ▾
            </button>
            {resumeOpen && (
              <div className="resume-dropdown" onMouseLeave={() => setResumeOpen(false)}>
                <a className="resume-drop-item" href="https://drive.google.com/file/d/1yGb5tgsUj5e9Uuxe-60eGHvOxhkeWNVa/view?usp=sharing" target="_blank" rel="noreferrer">
                  <span>👁️</span> View Resume
                </a>
                <a className="resume-drop-item" href="https://drive.google.com/file/d/1yGb5tgsUj5e9Uuxe-60eGHvOxhkeWNVa/view?usp=sharing" download target="_blank" rel="noreferrer">
                  <span>⬇️</span> Download Resume
                </a>
              </div>
            )}
          </div>
          <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
            <span /><span /><span />
          </div>
        </div>
      </nav>
      {menuOpen && (
        <div className="mobile-menu">
          {NAV_LINKS.map(n => <a key={n} onClick={() => scrollTo(n)}>{n}</a>)}
        </div>
      )}

      <main>
        {/* HERO */}
        <section id="home" style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 8vw",
          position: "relative",
          overflow: "hidden",
        }}>
          <div className="hero-grid" />
          <div className="hero-glow" />
          <div className="hero-content" style={{ textAlign: "center", alignItems: "center", display: "flex", flexDirection: "column" }}>
            <div className="hero-label" style={{ justifyContent: "center" }}>Available for opportunities</div>
            <h1 className="hero-name">
              Danta<br />Sai <span className="accent">Kumar</span>
            </h1>
            <p className="hero-role">
              B.Tech CSE (AI & ML) @ Lovely Professional University<br />
              Building ML pipelines · Deploying intelligent applications
            </p>
            <div className="hero-btns" style={{ justifyContent: "center" }}>
              <button className="btn-primary" onClick={() => scrollTo("Projects")}>Explore My Work</button>
            </div>

          </div>
        </section>

        {/* ABOUT */}
        <Section id="about" className="section-wrap">
          <h2 className="about-main-title">About Me</h2>
          <div className="about-new-grid">
            <div className="about-text-col">
              <p className="about-para">
                A passionate tech enthusiast and computer science student at <strong>Lovely Professional University</strong>, specializing in <strong>Machine Learning and Artificial Intelligence</strong>. I love building impactful projects that blend innovation with practicality.
              </p>
              <p className="about-para">
                With a solid foundation in <strong>Python, Java, C++</strong>, and ML frameworks, I enjoy solving real-world problems through clean, efficient code and creative thinking. I'm deeply interested in end-to-end ML pipelines, explainability-driven design, and deploying intelligent applications.
              </p>
              <p className="about-para">
                I'm a <strong>Top 100 YoungTurks25 performer</strong>, an active volunteer, and a consistent problem-solver. I'm currently seeking opportunities where I can contribute to impactful AI products.
              </p>
              <div className="about-action-btns">
                <button className="btn-primary" onClick={() => scrollTo("Contact")}>Get In Touch</button>
                <a className="btn-outline" href="https://drive.google.com/file/d/1yGb5tgsUj5e9Uuxe-60eGHvOxhkeWNVa/view?usp=sharing" target="_blank" rel="noreferrer" style={{ textDecoration: "none", display: "inline-block", padding: "14px 32px", fontFamily: "'Space Mono', monospace", fontSize: "12px", letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer", border: "1px solid var(--border)", color: "var(--text-muted)", transition: "all 0.2s" }}>View CV</a>
              </div>
            </div>
            <div className="about-photo-col">
              <div className="about-photo-ring">
                <div className="about-photo-placeholder">
                  <img src={profile} alt="Profile" />
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* SKILLS */}
        <Section id="skills" className="section-wrap" style={{ paddingTop: 0 }}>
          <div className="section-tag">Capabilities</div>
          <h2 className="section-title" style={{ textAlign: "center" }}>My Skills</h2>
          <div className="skills-section-inner">
            <div className="skills-sub-title">Technical Skills</div>
            <div className="skill-cards-grid">
              {skills.technical.map(s => (
                <div className="skill-icon-card" key={s.name}>
                  <div>
                    {s.icon.length <= 3 && /[^\u0000-\u007F]/.test(s.icon)
                      ? <span className="skill-card-icon">{s.icon}</span>
                      : <span className="skill-card-icon-text">{s.icon}</span>
                    }
                  </div>
                  <div className="skill-card-name">{s.name}</div>
                </div>
              ))}
            </div>
            <div className="skills-sub-title">Soft Skills</div>
            <div className="soft-cards-grid">
              {skills.soft.map(s => (
                <div className="soft-icon-card" key={s.name}>
                  <span className="soft-card-icon">{s.icon}</span>
                  <div className="soft-card-name">{s.name}</div>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* PROJECT MODAL */}
        {selectedProject && (
          <div className="modal-overlay" onClick={() => setSelectedProject(null)}>
            <div className="modal-box" onClick={e => e.stopPropagation()}>
              <button className="modal-close" onClick={() => setSelectedProject(null)}>✕</button>
              <div className="modal-preview" style={{ background: selectedProject.bg }}>
                <span className="modal-preview-label">{selectedProject.label}</span>
                <span className="modal-preview-text">{selectedProject.labelText}</span>
              </div>
              <div className="modal-body">
                <h3 className="modal-title">{selectedProject.title}</h3>
                <p className="modal-desc">{selectedProject.desc}</p>
                <ul className="modal-highlights">
                  {selectedProject.highlights.map(h => <li key={h}>{h}</li>)}
                </ul>
                <div className="tech-tags" style={{ marginBottom: "28px" }}>
                  {selectedProject.tech.map(t => <span className="tech-tag" key={t}>{t}</span>)}
                </div>
                <div className="modal-btns">
                  <a className="btn-primary" href={selectedProject.demo} target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>Live Demo</a>
                  <a className="btn-outline" href={selectedProject.github} target="_blank" rel="noreferrer" style={{ textDecoration: "none", padding: "14px 32px", fontFamily: "'Space Mono', monospace", fontSize: "12px", letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer", border: "1px solid var(--border)", color: "var(--text-muted)", display: "inline-block" }}>Code</a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PROJECTS */}
        <Section id="projects" className="section-wrap" style={{ paddingTop: 0 }}>
          <div className="section-tag">Work</div>
          <h2 className="section-title">Featured <span style={{ color: "var(--accent2)" }}>Projects</span></h2>
          <div className="projects-new-grid">
            {projects.map(p => (
              <div className="project-new-card" key={p.title} onClick={() => setSelectedProject(p)}>
                <div className="project-preview-area" style={{ background: p.bg }}>
                  <span style={{ fontSize: "56px" }}>{p.label}</span>
                  <span className="project-preview-text">{p.labelText}</span>
                </div>
                <div className="project-new-body">
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "12px" }}>
                    <div className="project-title" style={{ marginBottom: "8px" }}>{p.title}</div>
                    <span style={{ color: "var(--accent)", fontSize: "18px", flexShrink: 0 }}>◈</span>
                  </div>
                  <p className="project-desc">{p.desc}</p>
                  <div className="tech-tags" style={{ marginBottom: 0 }}>
                    {p.tech.map(t => <span className="tech-tag" key={t}>{t}</span>)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* TRAINING */}
        <Section id="experience" className="section-wrap" style={{ paddingTop: 0 }}>
          <div className="section-tag">Experience</div>
          <h2 className="section-title">Experience</h2>
          {training.map(t => (
            <div className="training-card" key={t.title}>
              <div className="training-header">
                <div>
                  <div className="training-title">{t.title}</div>
                  <div className="training-org">{t.org}</div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "10px" }}>
                  <div className="training-date">{t.date}</div>
                  <a className="view-cert-btn" href={t.certLink} target="_blank" rel="noreferrer">
                    🏅 View Certificate
                  </a>
                </div>
              </div>
              <ul className="training-points">
                {t.points.map((p, i) => <li key={i}>{p}</li>)}
              </ul>
            </div>
          ))}
        </Section>


        {/* EDUCATION */}
        <Section id="education" className="section-wrap" style={{ paddingTop: 0 }}>
          <div className="section-tag">Academic Background</div>
          <h2 className="section-title">Education</h2>
          <div className="edu-timeline">
            {education.map((e, i) => (
              <div className="edu-item" key={i}>
                <div className="edu-dot">{e.icon}</div>
                <div className="edu-body">
                  <div className="edu-degree">{e.degree}</div>
                  <div className="edu-inst">{e.institution}</div>
                  <div className="edu-meta">
                    <span>📍 {e.location}</span>
                    <span>🗓 {e.period}</span>
                    <span className="edu-score">⭐ {e.score}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* CERTIFICATIONS */}
        <Section id="certifications" className="section-wrap" style={{ paddingTop: 0 }}>
          <h2 className="cert-main-title">Certificates</h2>
          <p className="cert-subtitle">Validating my skills through industry-recognized programs.</p>
          <div className="cert-divider" />
          <div className="certs-new-grid">
            {certifications.map((c) => (
              <div className="cert-new-card" key={c.name}>
                <div className="cert-new-icon">🎖️</div>
                <div className="cert-new-name">{c.name}</div>
                <div className="cert-new-org">{c.org}</div>
                <div className="cert-new-date">{c.date}</div>
                <a className="cert-view-btn" href={c.link} target="_blank" rel="noreferrer">
                  View Certificate →
                </a>
              </div>
            ))}
          </div>
        </Section>

        {/* CONTACT */}
        <Section id="contact" className="section-wrap" style={{ paddingTop: 0 }}>
          <div className="section-tag">Reach Out</div>
          <h2 className="section-title">Contact</h2>
          <div className="contact-grid">
            <div className="contact-info">
              {[
                { icon: <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="100" height="100" viewBox="0 0 48 48">
<path fill="#4caf50" d="M45,16.2l-5,2.75l-5,4.75L35,40h7c1.657,0,3-1.343,3-3V16.2z"></path><path fill="#1e88e5" d="M3,16.2l3.614,1.71L13,23.7V40H6c-1.657,0-3-1.343-3-3V16.2z"></path><polygon fill="#e53935" points="35,11.2 24,19.45 13,11.2 12,17 13,23.7 24,31.95 35,23.7 36,17"></polygon><path fill="#c62828" d="M3,12.298V16.2l10,7.5V11.2L9.876,8.859C9.132,8.301,8.228,8,7.298,8h0C4.924,8,3,9.924,3,12.298z"></path><path fill="#fbc02d" d="M45,12.298V16.2l-10,7.5V11.2l3.124-2.341C38.868,8.301,39.772,8,40.702,8h0 C43.076,8,45,9.924,45,12.298z"></path>
</svg>, label: "Email", val: "dantasaikumar123@gmail.com" },
                { icon: <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="100" height="100" viewBox="0 0 48 48">
<path fill="#0f0" d="M13,42h22c3.866,0,7-3.134,7-7V13c0-3.866-3.134-7-7-7H13c-3.866,0-7,3.134-7,7v22	C6,38.866,9.134,42,13,42z"></path><path fill="#fff" d="M35.45,31.041l-4.612-3.051c-0.563-0.341-1.267-0.347-1.836-0.017c0,0,0,0-1.978,1.153	c-0.265,0.154-0.52,0.183-0.726,0.145c-0.262-0.048-0.442-0.191-0.454-0.201c-1.087-0.797-2.357-1.852-3.711-3.205	c-1.353-1.353-2.408-2.623-3.205-3.711c-0.009-0.013-0.153-0.193-0.201-0.454c-0.037-0.206-0.009-0.46,0.145-0.726	c1.153-1.978,1.153-1.978,1.153-1.978c0.331-0.569,0.324-1.274-0.017-1.836l-3.051-4.612c-0.378-0.571-1.151-0.722-1.714-0.332	c0,0-1.445,0.989-1.922,1.325c-0.764,0.538-1.01,1.356-1.011,2.496c-0.002,1.604,1.38,6.629,7.201,12.45l0,0l0,0l0,0l0,0	c5.822,5.822,10.846,7.203,12.45,7.201c1.14-0.001,1.958-0.248,2.496-1.011c0.336-0.477,1.325-1.922,1.325-1.922	C36.172,32.192,36.022,31.419,35.45,31.041z"></path>
</svg>, label: "Phone", val: "+91-7416009469" },
                { icon: <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="100" height="100" viewBox="0 0 48 48">
<path fill="#0288D1" d="M42,37c0,2.762-2.238,5-5,5H11c-2.761,0-5-2.238-5-5V11c0-2.762,2.239-5,5-5h26c2.762,0,5,2.238,5,5V37z"></path><path fill="#FFF" d="M12 19H17V36H12zM14.485 17h-.028C12.965 17 12 15.888 12 14.499 12 13.08 12.995 12 14.514 12c1.521 0 2.458 1.08 2.486 2.499C17 15.887 16.035 17 14.485 17zM36 36h-5v-9.099c0-2.198-1.225-3.698-3.192-3.698-1.501 0-2.313 1.012-2.707 1.99C24.957 25.543 25 26.511 25 27v9h-5V19h5v2.616C25.721 20.5 26.85 19 29.738 19c3.578 0 6.261 2.25 6.261 7.274L36 36 36 36z"></path>
</svg>, label: "LinkedIn", val: "linkedin.com/in/dantasaikumar" },
                { icon: <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="100" height="100" viewBox="0 0 30 30">
    <path d="M15,3C8.373,3,3,8.373,3,15c0,5.623,3.872,10.328,9.092,11.63C12.036,26.468,12,26.28,12,26.047v-2.051 c-0.487,0-1.303,0-1.508,0c-0.821,0-1.551-0.353-1.905-1.009c-0.393-0.729-0.461-1.844-1.435-2.526 c-0.289-0.227-0.069-0.486,0.264-0.451c0.615,0.174,1.125,0.596,1.605,1.222c0.478,0.627,0.703,0.769,1.596,0.769 c0.433,0,1.081-0.025,1.691-0.121c0.328-0.833,0.895-1.6,1.588-1.962c-3.996-0.411-5.903-2.399-5.903-5.098 c0-1.162,0.495-2.286,1.336-3.233C9.053,10.647,8.706,8.73,9.435,8c1.798,0,2.885,1.166,3.146,1.481C13.477,9.174,14.461,9,15.495,9 c1.036,0,2.024,0.174,2.922,0.483C18.675,9.17,19.763,8,21.565,8c0.732,0.731,0.381,2.656,0.102,3.594 c0.836,0.945,1.328,2.066,1.328,3.226c0,2.697-1.904,4.684-5.894,5.097C18.199,20.49,19,22.1,19,23.313v2.734 c0,0.104-0.023,0.179-0.035,0.268C23.641,24.676,27,20.236,27,15C27,8.373,21.627,3,15,3z"></path>
</svg>, label: "GitHub", val: "github.com/DantaSaiKumar" },
              ].map(c => (
                <div className="contact-item" key={c.label}>
                  <div className="contact-icon">{c.icon}</div>
                  <div>
                    <div className="contact-label">{c.label}</div>
                    <div className="contact-val">{c.val}</div>
                  </div>
                </div>
              ))}
            </div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <input
                className="form-input"
                placeholder="Your Name"
                value={formState.name}
                onChange={e => setFormState(s => ({ ...s, name: e.target.value }))}
                required
              />
              <input
                className="form-input"
                type="email"
                placeholder="Your Email"
                value={formState.email}
                onChange={e => setFormState(s => ({ ...s, email: e.target.value }))}
                required
              />
              <textarea
                className="form-input"
                placeholder="Your Message"
                value={formState.message}
                onChange={e => setFormState(s => ({ ...s, message: e.target.value }))}
                required
              />
              <button type="submit" className="btn-primary" style={{ width: "fit-content" }}>
                {sent ? "Message Sent ✓" : "Send Message →"}
              </button>
            </form>
          </div>
        </Section>
      </main>

      <footer>
        <p>© 2025 <span>Danta Sai Kumar</span>. Crafted with precision & passion.</p>
      </footer>
    </>
  );
}