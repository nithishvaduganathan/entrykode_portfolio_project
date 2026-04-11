import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const projectData = [
  {
    id: "chatbot",
    title: "AI Chatbot",
    category: "Machine Learning",
    year: "2025",
    tech: ["Python", "NLP", "TensorFlow"],
    description: "An intelligent chatbot that simulates human conversations using natural language processing.",
    link: "#",
    icon: "🤖",
    color: ["#6c63ff", "#00e5ff"],
  },
  {
    id: "ecommerce",
    title: "E-Commerce Platform",
    category: "Full Stack",
    year: "2025",
    tech: ["React", "Node.js", "MongoDB"],
    description: "A complete e-commerce solution with user authentication, shopping cart, and payment integration.",
    link: "#",
    icon: "🛒",
    color: ["#e040fb", "#ff6584"],
  },
  {
    id: "dashboard",
    title: "Data Visualization Dashboard",
    category: "Frontend",
    year: "2024",
    tech: ["React", "D3.js", "Chart.js"],
    description: "Interactive dashboard for business analytics with real-time data visualization.",
    link: "#",
    icon: "📊",
    color: ["#00e5ff", "#6c63ff"],
  },
  {
    id: "portfolio-site",
    title: "Portfolio Website",
    category: "Full Stack",
    year: "2025",
    tech: ["React", "Vite", "CSS"],
    description: "Built a responsive portfolio website with animated sections, project showcase, and smooth navigation.",
    link: "#",
    icon: "🌐",
    color: ["#ff6584", "#6c63ff"],
  },
];

const blogData = [
  {
    id: "ml-intro",
    title: "Introduction to Machine Learning",
    date: "March 2025",
    excerpt: "Exploring the fundamentals of ML and its applications in modern development.",
    readTime: "5 min read",
    icon: "🧠",
    color: ["#6c63ff", "#e040fb"],
  },
  {
    id: "react-best-practices",
    title: "React Best Practices for 2025",
    date: "February 2025",
    excerpt: "Tips and tricks to write cleaner, more efficient React code.",
    readTime: "7 min read",
    icon: "⚛️",
    color: ["#00e5ff", "#6c63ff"],
  },
  {
    id: "web-security",
    title: "Web Security Essentials",
    date: "January 2025",
    excerpt: "Understanding common vulnerabilities and how to protect your applications.",
    readTime: "6 min read",
    icon: "🔒",
    color: ["#e040fb", "#ff6584"],
  },
];

const ProjectCard = ({ data, index }) => {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`project-card ${visible ? "project-card--visible" : ""}`}
      style={{ "--delay": `${index * 0.15}s`, "--c1": data.color[0], "--c2": data.color[1] }}
    >
      <div className="card-glow" />
      <div className="card-top">
        <div className="card-icon">{data.icon}</div>
        <div className="card-category">{data.category}</div>
        <div className="card-year">{data.year}</div>
      </div>
      <h3 className="card-title">{data.title}</h3>
      <p className="card-desc">{data.description}</p>
      <div className="tech-list">
        {data.tech.map((t) => (
          <span className="tech-pill" key={t}>{t}</span>
        ))}
      </div>
      <Link to={`/projects/${data.id}`} className="card-link">View Project →</Link>
      <div className="card-bar" />
    </div>
  );
};

const BlogCard = ({ data, index }) => {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`blog-card ${visible ? "blog-card--visible" : ""}`}
      style={{ "--delay": `${index * 0.15}s`, "--c1": data.color[0], "--c2": data.color[1] }}
    >
      <div className="card-glow" />
      <div className="card-top">
        <div className="card-icon">{data.icon}</div>
        <div className="card-date">{data.date}</div>
      </div>
      <h3 className="card-title">{data.title}</h3>
      <p className="card-excerpt">{data.excerpt}</p>
      <div className="card-meta">
        <span className="read-time">{data.readTime}</span>
        <Link to={`/blog/${data.id}`} className="read-more">Read More →</Link>
      </div>
      <div className="card-bar" />
    </div>
  );
};

const Project = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    const onMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 40;
      const y = (e.clientY / window.innerHeight - 0.5) * 40;
      hero.style.setProperty("--mx", `${x}px`);
      hero.style.setProperty("--my", `${y}px`);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }

        body {
          background: #02040a;
          color: #e8eaf0;
          font-family: 'DM Sans', sans-serif;
          overflow-x: hidden;
        }

        :root {
          --grad1: #6c63ff;
          --grad2: #e040fb;
          --grad3: #00e5ff;
          --glass-bg: rgba(255,255,255,0.04);
          --glass-border: rgba(255,255,255,0.08);
        }

        /* ─── HERO ─── */
        .hero {
          --mx:0px; --my:0px;
          min-height: 60vh;
          display: flex; flex-direction:column; align-items:center; justify-content:center;
          text-align:center; padding:140px 24px 60px;
          position:relative; overflow:hidden;
          margin-top: 60px;
        }
        .hero-orb { position:absolute; border-radius:50%; filter:blur(90px); pointer-events:none; }
        .orb1 {
          width:600px; height:600px;
          background:radial-gradient(circle,rgba(108,99,255,.28),transparent 70%);
          top:-200px; left:-150px;
          transform:translate(calc(var(--mx)*.5),calc(var(--my)*.5));
          transition:transform .15s linear;
        }
        .orb2 {
          width:450px; height:450px;
          background:radial-gradient(circle,rgba(0,229,255,.18),transparent 70%);
          bottom:-100px; right:-100px;
          transform:translate(calc(var(--mx)*-.4),calc(var(--my)*-.4));
          transition:transform .15s linear;
        }
        .orb3 {
          width:350px; height:350px;
          background:radial-gradient(circle,rgba(224,64,251,.2),transparent 70%);
          top:40%; left:55%;
          transform:translate(-50%,-50%) translate(calc(var(--mx)*.25),calc(var(--my)*.25));
          transition:transform .15s linear;
        }

        .hero-eyebrow {
          display:inline-flex; align-items:center; gap:8px;
          padding:5px 14px; border-radius:100px;
          background:var(--glass-bg); border:1px solid var(--glass-border);
          font-size:12px; letter-spacing:3px; text-transform:uppercase;
          color:rgba(255,255,255,.45); margin-bottom:24px;
          animation:fadeUp .8s .2s cubic-bezier(0.16,1,.3,1) both;
        }
        .hero-dot {
          width:6px; height:6px; border-radius:50%;
          background:linear-gradient(135deg,var(--grad1),var(--grad3));
          animation:blink 2s ease-in-out infinite;
        }
        @keyframes blink{0%,100%{opacity:1}50%{opacity:.3}}

        .hero-title {
          font-family:'Syne',sans-serif;
          font-size:clamp(44px,7vw,88px);
          font-weight:800; line-height:.92; letter-spacing:-3px;
          margin-bottom:20px;
          animation:fadeUp .9s .35s cubic-bezier(0.16,1,.3,1) both;
        }
        .hero-title .grad {
          background:linear-gradient(135deg,var(--grad1) 0%,var(--grad2) 50%,var(--grad3) 100%);
          -webkit-background-clip:text; -webkit-text-fill-color:transparent;
          background-size:200%;
          animation:shimmer 4s ease-in-out infinite;
        }
        @keyframes shimmer{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}

        .hero-sub {
          font-size:17px; font-weight:300; color:rgba(255,255,255,.4);
          max-width:460px; line-height:1.7;
          animation:fadeUp 1s .5s cubic-bezier(0.16,1,.3,1) both;
        }

        @keyframes fadeUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}

        /* ─── PROJECTS SECTION ─── */
        .projects-section {
          max-width:1100px; margin:0 auto; padding:40px 48px 100px;
        }
        .section-label {
          font-size:11px; letter-spacing:4px; text-transform:uppercase;
          color:rgba(108,99,255,.8); font-weight:500; margin-bottom:12px;
          animation:fadeUp .8s .6s cubic-bezier(0.16,1,.3,1) both;
        }
        .section-heading {
          font-family:'Syne',sans-serif; font-size:clamp(28px,3.5vw,44px);
          font-weight:700; letter-spacing:-1.5px; margin-bottom:60px;
          animation:fadeUp .9s .7s cubic-bezier(0.16,1,.3,1) both;
        }

        .projects-grid {
          display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 24px;
        }
        .project-card {
          position:relative; padding:36px;
          border-radius:24px;
          background:var(--glass-bg);
          border:1px solid var(--glass-border);
          backdrop-filter:blur(24px);
          overflow:hidden;
          opacity:0; transform:translateY(40px);
          transition: opacity .7s calc(var(--delay,.1s)) cubic-bezier(0.16,1,.3,1),
                      transform .7s calc(var(--delay,.1s)) cubic-bezier(0.16,1,.3,1),
                      border-color .3s, box-shadow .3s;
        }
        .project-card--visible { opacity:1; transform:translateY(0); }
        .project-card:hover {
          border-color:rgba(108,99,255,.35);
          box-shadow:0 20px 60px rgba(108,99,255,.12);
        }

        .card-glow {
          position:absolute; top:-60px; right:-60px;
          width:220px; height:220px; border-radius:50%;
          background:radial-gradient(circle,color-mix(in srgb,var(--c1) 20%,transparent), transparent 70%);
          pointer-events:none; transition:opacity .3s;
        }
        .project-card:hover .card-glow { opacity:1.4; }

        .card-top {
          display:flex; align-items:center; gap:12px; margin-bottom:20px;
          flex-wrap:wrap;
        }
        .card-icon {
          width:48px; height:48px; border-radius:14px;
          background:linear-gradient(135deg,color-mix(in srgb,var(--c1) 25%,transparent),color-mix(in srgb,var(--c2) 15%,transparent));
          border:1px solid color-mix(in srgb,var(--c1) 30%,transparent);
          display:flex; align-items:center; justify-content:center; font-size:22px;
          flex-shrink:0;
        }
        .card-category {
          padding:4px 14px; border-radius:100px;
          background:linear-gradient(135deg,color-mix(in srgb,var(--c1) 20%,transparent),color-mix(in srgb,var(--c2) 10%,transparent));
          border:1px solid color-mix(in srgb,var(--c1) 30%,transparent);
          font-size:11px; letter-spacing:2px; text-transform:uppercase;
          color:color-mix(in srgb,var(--c1) 90%,#fff);
          font-weight:500;
        }
        .card-year {
          margin-left:auto; font-size:13px;
          color:rgba(255,255,255,.35); font-weight:300;
        }

        .card-title {
          font-family:'Syne',sans-serif; font-size:22px; font-weight:700;
          letter-spacing:-0.5px; margin-bottom:12px;
        }
        .card-desc { font-size:14px; color:rgba(255,255,255,.6); margin-bottom:20px; line-height:1.5; }

        .tech-list { display:flex; flex-wrap:wrap; gap:8px; margin-bottom:20px; }
        .tech-pill {
          padding:5px 14px; border-radius:100px;
          background:rgba(255,255,255,.05);
          border:1px solid var(--glass-border);
          font-size:12px; color:rgba(255,255,255,.5);
          transition:all .25s;
        }
        .tech-pill:hover {
          background:rgba(108,99,255,.15); border-color:rgba(108,99,255,.3);
          color:rgba(255,255,255,.8);
        }

        .card-link {
          display:inline-block; font-size:14px; color:var(--grad1);
          text-decoration:none; font-weight:500;
          transition:color .3s;
        }
        .card-link:hover { color:var(--grad2); }

        .card-bar {
          position:absolute; bottom:0; left:0; right:0; height:3px;
          background:linear-gradient(90deg,var(--c1),var(--c2));
          transform:scaleX(0); transform-origin:left;
          transition:transform .5s cubic-bezier(0.34,1.56,.64,1);
        }
        .project-card:hover .card-bar { transform:scaleX(1); }

        /* ─── BLOG SECTION ─── */
        .blog-section {
          max-width:1100px; margin:0 auto; padding:40px 48px 100px;
        }

        .blog-grid {
          display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 24px;
        }
        .blog-card {
          position:relative; padding:28px;
          border-radius:20px;
          background:var(--glass-bg);
          border:1px solid var(--glass-border);
          backdrop-filter:blur(20px);
          overflow:hidden;
          opacity:0; transform:translateY(40px);
          transition: opacity .7s calc(var(--delay,.1s)) cubic-bezier(0.16,1,.3,1),
                      transform .7s calc(var(--delay,.1s)) cubic-bezier(0.16,1,.3,1),
                      border-color .3s, box-shadow .3s;
        }
        .blog-card--visible { opacity:1; transform:translateY(0); }
        .blog-card:hover {
          border-color:rgba(108,99,255,.35);
          box-shadow:0 20px 60px rgba(108,99,255,.12);
        }

        .blog-card .card-glow {
          position:absolute; top:-40px; right:-40px;
          width:150px; height:150px; border-radius:50%;
          background:radial-gradient(circle,color-mix(in srgb,var(--c1) 20%,transparent), transparent 70%);
          pointer-events:none; transition:opacity .3s;
        }
        .blog-card:hover .card-glow { opacity:1.4; }

        .blog-card .card-top {
          display:flex; align-items:center; gap:12px; margin-bottom:16px;
        }
        .blog-card .card-icon {
          width:40px; height:40px; border-radius:12px;
          background:linear-gradient(135deg,color-mix(in srgb,var(--c1) 25%,transparent),color-mix(in srgb,var(--c2) 15%,transparent));
          border:1px solid color-mix(in srgb,var(--c1) 30%,transparent);
          display:flex; align-items:center; justify-content:center; font-size:18px;
          flex-shrink:0;
        }
        .blog-card .card-date {
          font-size:13px; color:rgba(255,255,255,.35); font-weight:300;
        }

        .blog-card .card-title {
          font-family:'Syne',sans-serif; font-size:20px; font-weight:700;
          letter-spacing:-0.5px; margin-bottom:12px;
        }
        .blog-card .card-excerpt {
          font-size:14px; color:rgba(255,255,255,.6); line-height:1.5; margin-bottom:16px;
        }

        .card-meta {
          display:flex; justify-content:space-between; align-items:center;
        }
        .read-time {
          font-size:12px; color:rgba(255,255,255,.4);
        }
        .read-more {
          font-size:13px; color:var(--grad1); font-weight:500;
          cursor:pointer; transition:color .3s;
        }
        .read-more:hover { color:var(--grad2); }

        .blog-card .card-bar {
          position:absolute; bottom:0; left:0; right:0; height:2px;
          background:linear-gradient(90deg,var(--c1),var(--c2));
          transform:scaleX(0); transform-origin:left;
          transition:transform .5s cubic-bezier(0.34,1.56,.64,1);
        }
        .blog-card:hover .card-bar { transform:scaleX(1); }

        /* ─── FOOTER ─── */
        .footer {
          border-top:1px solid var(--glass-border);
          padding:40px 48px; text-align:center;
          color:rgba(255,255,255,.2); font-size:13px;
        }

        @media(max-width:1024px){
          .projects-section,.blog-section{padding:40px 24px 80px;}
          .hero{padding:120px 24px 60px;}
          .projects-grid{grid-template-columns:repeat(auto-fit,minmax(280px,1fr));}
          .blog-grid{grid-template-columns:repeat(2,1fr);}
        }

        @media(max-width:768px){
          .hero{padding:100px 20px 40px;}
          .hero-title{font-size:clamp(32px,5vw,56px);}
          .hero-sub{font-size:15px;}
          .projects-section,.blog-section{padding:40px 20px 60px;}
          .section-heading{font-size:clamp(24px,4vw,36px);}
          .projects-grid,.blog-grid{grid-template-columns:1fr;}
          .project-card,.blog-card{padding:28px;}
          .card-title{font-size:18px;}
          .card-desc{font-size:13px;}
          .tech-pill{font-size:11px;}
          .card-link{font-size:13px;}
          .card-excerpt{font-size:13px;}
          .read-time{font-size:11px;}
          .read-more{font-size:12px;}
        }

        @media(max-width:480px){
          .hero{min-height:60vh;padding:80px 16px 30px;margin-top:60px;}
          .hero-title{font-size:clamp(24px,4vw,40px);letter-spacing:-2px;}
          .hero-sub{font-size:13px;line-height:1.5;}
          .hero-eyebrow{padding:5px 12px;font-size:10px;}
          .projects-section,.blog-section{padding:30px 16px 50px;}
          .section-label{font-size:10px;margin-bottom:10px;}
          .section-heading{font-size:clamp(20px,4vw,28px);}
          .projects-grid,.blog-grid{gap:12px;}
          .project-card,.blog-card{padding:20px;border-radius:16px;}
          .card-icon{width:40px;height:40px;font-size:18px;}
          .card-category,.card-date{font-size:10px;}
          .card-year{font-size:11px;}
          .card-title{font-size:15px;margin-bottom:10px;}
          .card-desc{font-size:12px;margin-bottom:12px;}
          .card-excerpt{font-size:12px;margin-bottom:12px;}
          .tech-list{gap:6px;margin-bottom:16px;}
          .tech-pill{padding:4px 10px;font-size:10px;}
          .card-link{font-size:12px;}
          .card-meta{flex-direction:column;align-items:flex-start;gap:10px;}
          .read-time{font-size:10px;}
          .read-more{font-size:11px;}
          .footer{padding:24px 16px;font-size:11px;}
        }
      `}</style>

      {/* HERO */}
      <section className="hero" ref={heroRef}>
        <div className="hero-orb orb1" />
        <div className="hero-orb orb2" />
        <div className="hero-orb orb3" />

        <div className="hero-eyebrow">
          <span className="hero-dot" />
          Creative Showcase
        </div>

        <h1 className="hero-title">
          Building the<br />
          <span className="grad">Future</span><br />
          Through Code
        </h1>

        <p className="hero-sub">
          From AI chatbots to full-stack applications, explore the projects
          that define my journey as a developer.
        </p>
      </section>

      {/* PROJECTS */}
      <div className="projects-section">
        <div className="section-label">Portfolio</div>
        <h2 className="section-heading">Featured Projects</h2>

        <div className="projects-grid">
          {projectData.map((p, i) => (
            <ProjectCard key={p.id} data={p} index={i} />
          ))}
        </div>
      </div>

      {/* BLOG */}
      <div className="blog-section">
        <div className="section-label">Insights</div>
        <h2 className="section-heading">Latest Blog Posts</h2>

        <div className="blog-grid">
          {blogData.map((b, i) => (
            <BlogCard key={b.id} data={b} index={i} />
          ))}
        </div>
      </div>

      <footer className="footer">
        © 2025 Portfolio · Projects & Insights
      </footer>
    </>
  );
};

export default Project;
