import { Link, useParams } from "react-router-dom";

const blogs = [
  {
    id: "ml-intro",
    title: "Introduction to Machine Learning",
    date: "March 2025",
    excerpt: "Exploring the fundamentals of ML and its applications in modern development.",
    content: "This post introduces the core concepts of machine learning, including supervised and unsupervised learning, model training, and real-world usage scenarios.",
  },
  {
    id: "react-best-practices",
    title: "React Best Practices for 2025",
    date: "February 2025",
    excerpt: "Tips and tricks to write cleaner, more efficient React code.",
    content: "In this article, we cover component structure, hooks usage, performance optimization, and maintainable state management in modern React apps.",
  },
  {
    id: "web-security",
    title: "Web Security Essentials",
    date: "January 2025",
    excerpt: "Understanding common vulnerabilities and how to protect your applications.",
    content: "Learn about XSS, CSRF, secure headers, and development habits that keep your web applications safe from common threats.",
  },
];

const BlogDetail = () => {
  const { id } = useParams();
  const blog = blogs.find((item) => item.id === id);

  if (!blog) {
    return (
      <div style={{ padding: "120px 24px", textAlign: "center", color: "#e8eaf0", background: "#02040a", minHeight: "100vh" }}>
        <h1>Blog post not found</h1>
        <p>That blog article does not exist or has been removed.</p>
        <Link to="/projects" style={{ color: "#00e5ff", textDecoration: "underline" }}>Back to Projects</Link>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "#02040a", color: "#e8eaf0", fontFamily: "'DM Sans', sans-serif" }}>
      <div style={{ maxWidth: 880, margin: "0 auto", padding: "120px 24px 60px" }}>
        <Link to="/projects" style={{ color: "#6c63ff", textDecoration: "none", marginBottom: 24, display: "inline-block" }}>
          ← Back to Projects
        </Link>

        <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 24, padding: 40, backdropFilter: "blur(24px)" }}>
          <p style={{ margin: 0, color: "rgba(255,255,255,0.55)", letterSpacing: 2, textTransform: "uppercase" }}>{blog.date}</p>
          <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 44, margin: "14px 0" }}>{blog.title}</h1>
          <p style={{ color: "rgba(255,255,255,0.65)", lineHeight: 1.8, maxWidth: 760 }}>{blog.excerpt}</p>

          <div style={{ marginTop: 32 }}>
            <p style={{ color: "rgba(255,255,255,0.8)", lineHeight: 1.9 }}>
              {blog.content}
            </p>
            <p style={{ color: "rgba(255,255,255,0.68)", marginTop: 24, lineHeight: 1.8 }}>
              This detail page provides context for the blog post, showing how it fits into your portfolio and writing focus.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogDetail;
