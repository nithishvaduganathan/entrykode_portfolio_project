import { Link, useParams } from "react-router-dom";

const projects = [
  {
    id: "chatbot",
    title: "AI Chatbot",
    category: "Machine Learning",
    year: "2025",
    tech: ["Python", "NLP", "TensorFlow"],
    description: "An intelligent chatbot that simulates human conversations using natural language processing.",
    details: "Built with smart intent detection and response generation, this chatbot demonstrates conversational AI, context awareness, and dynamic fallback handling.",
    outcome: "Improved user experience through fast conversational replies and scalable intent automation.",
    output: "Example response: 'Hello! I can help you with your questions, suggest resources, and answer common queries instantly.'",
  },
  {
    id: "ecommerce",
    title: "E-Commerce Platform",
    category: "Full Stack",
    year: "2025",
    tech: ["React", "Node.js", "MongoDB"],
    description: "A complete e-commerce solution with user authentication, shopping cart, and payment integration.",
    details: "Features include secure login, product filtering, cart management, and a checkout workflow with simulated payment flow.",
    outcome: "Delivered a polished shopping experience with responsive UI and modular backend architecture.",
    output: "Sample output: 'Order confirmed! Your items are ready for checkout and your cart total has been updated successfully.'",
  },
  {
    id: "dashboard",
    title: "Data Visualization Dashboard",
    category: "Frontend",
    year: "2024",
    tech: ["React", "D3.js", "Chart.js"],
    description: "Interactive dashboard for business analytics with real-time data visualization.",
    details: "Created advanced charts, filters, and data summaries to help stakeholders make faster decisions.",
    outcome: "Enabled clear insights through visual storytelling and responsive chart interactions.",
    output: "Visible output: 'Sales trend rising +24% this quarter via dashboard widgets and interactive chart filters.'",
  },
  {
    id: "portfolio-site",
    title: "Portfolio Website",
    category: "Full Stack",
    year: "2025",
    tech: ["React", "Vite", "CSS"],
    description: "Built a responsive portfolio website with animated sections, project showcase, and smooth navigation.",
    details: "Designed with modern UI patterns, animated scroll effects, and reusable component structure for easy updates.",
    outcome: "Delivered a fast and visually engaging portfolio that highlights project work and personal branding.",
    output: "Live output: 'Homepage loads quickly with smooth animations and responsive project cards across all devices.'",
  },
];

const ProjectDetail = () => {
  const { id } = useParams();
  const project = projects.find((item) => item.id === id);

  if (!project) {
    return (
      <div style={{ padding: "120px 24px", textAlign: "center", color: "#e8eaf0", background: "#02040a", minHeight: "100vh" }}>
        <h1>Project not found</h1>
        <p>That project does not exist or has been moved.</p>
        <Link to="/projects" style={{ color: "#6c63ff", textDecoration: "underline" }}>Back to Projects</Link>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "#02040a", color: "#e8eaf0", fontFamily: "'DM Sans', sans-serif" }}>
      <div style={{ maxWidth: 980, margin: "0 auto", padding: "120px 24px 60px" }}>
        <Link to="/projects" style={{ color: "#00e5ff", textDecoration: "none", marginBottom: 24, display: "inline-block" }}>
          ← Back to Projects
        </Link>

        <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 24, padding: 40, backdropFilter: "blur(24px)" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center", marginBottom: 24 }}>
            <div style={{ minWidth: 96, minHeight: 96, borderRadius: 20, background: "linear-gradient(135deg, #6c63ff, #00e5ff)", display: "grid", placeItems: "center", fontSize: 32 }}>📁</div>
            <div>
              <p style={{ margin: 0, color: "rgba(255,255,255,0.55)", letterSpacing: 2, textTransform: "uppercase" }}>{project.category} · {project.year}</p>
              <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 48, margin: "12px 0" }}>{project.title}</h1>
              <p style={{ color: "rgba(255,255,255,0.65)", maxWidth: 680, lineHeight: 1.8 }}>{project.description}</p>
            </div>
          </div>

          <div style={{ display: "grid", gap: 24 }}>
            <div>
              <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 24, marginBottom: 12 }}>Project Overview</h2>
              <p style={{ color: "rgba(255,255,255,0.75)", lineHeight: 1.8 }}>{project.details}</p>
            </div>

            <div>
              <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 24, marginBottom: 12 }}>Outcome</h2>
              <p style={{ color: "rgba(255,255,255,0.75)", lineHeight: 1.8 }}>{project.outcome}</p>
            </div>

            <div>
              <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 24, marginBottom: 12 }}>Output</h2>
              <p style={{ color: "rgba(255,255,255,0.75)", lineHeight: 1.8 }}>{project.output}</p>
            </div>

            <div>
              <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: 24, marginBottom: 12 }}>Tech Stack</h2>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                {project.tech.map((tech) => (
                  <span key={tech} style={{ padding: "10px 16px", borderRadius: 999, border: "1px solid rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.8)", fontSize: 14 }}>{tech}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
