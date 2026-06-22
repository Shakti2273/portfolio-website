export default function ProjectsPage() {
  const projects = [
    {
      name: "AI Job Application Tracker",
      desc: "A full-stack SaaS platform that helps job seekers track applications, receive AI-powered resume feedback, and visualise their job search pipeline with analytics.",
      problem: "Job seekers lose track of applications across multiple platforms, missing follow-ups and patterns in rejections.",
      solution: "Centralised dashboard with status tracking, deadline reminders, AI resume gap analysis, and a GraphQL API powering real-time data.",
      tech: ["Next.js 14 (App Router)","TypeScript","GraphQL (Apollo Server)","PostgreSQL","Prisma ORM","Redis (caching)","OpenAI API","JWT Auth","Vercel","GitHub Actions CI/CD"],
      metrics: ["GraphQL API reduces over-fetching by ~40% vs REST", "Redis caching cuts dashboard load time by 60%", "AI feedback analyses resume vs JD in under 3 seconds"],
      github: "https://github.com/Shakti2273/ai-job-tracker",
      live: null,
      badge: "Next.js + GraphQL + AI",
      color: "#1D4ED8"
    },
    {
      name: "Real-time Chat App (Microservices)",
      desc: "A WhatsApp-style group chat application built with a microservices architecture — separate services for authentication, messaging, and notifications — orchestrated with Docker Compose.",
      problem: "Monolithic chat apps can't scale individual bottlenecks (auth, messaging) independently, causing system-wide slowdowns.",
      solution: "Decomposed into 3 independent microservices communicating via Redis Pub/Sub for real-time events, deployed with Docker Compose on AWS EC2.",
      tech: ["React.js","Node.js (x3 microservices)","Socket.io","MongoDB","Redis Pub/Sub","Docker & Docker Compose","GitHub Actions","AWS EC2","JWT Auth (auth-service)"],
      metrics: ["3 independent microservices — scale each separately", "Redis Pub/Sub syncs messages across services in <10ms", "Full CI/CD pipeline deploys on every push to main"],
      github: "https://github.com/Shakti2273/realtime-chat-microservices",
      live: null,
      badge: "Microservices + Docker + Redis",
      color: "#059669"
    },
    {
      name: "Movie Ticket Booking System",
      desc: "A production-level web application developed for NTPC Limited's IT department that streamlines theater seat reservations, eliminating physical queuing.",
      problem: "Manual ticket booking at NTPC caused queuing delays, double-booking issues, and no admin visibility into seat inventory.",
      solution: "End-to-end booking system with real-time seat maps, JWT-secured user authentication, and an admin dashboard for management.",
      tech: ["Node.js","Express.js","JavaScript","HTML5","CSS3","REST APIs","JWT Authentication","MongoDB"],
      metrics: ["Rated 'Excellent' by NTPC senior management", "Eliminates physical queuing for end users", "Real-time seat availability prevents double-booking"],
      github: "https://github.com/Shakti2273/Movie-Ticket-Booking",
      live: null,
      badge: "NTPC Industrial Project",
      color: "#D97706"
    },
    {
      name: "Phishing Website Detection – ML",
      desc: "A machine learning framework for real-time identification and classification of malicious phishing websites, trained on PhishTank and UCI datasets.",
      problem: "Zero-day phishing attacks evade traditional blacklist-based detection, putting users at risk before sites are flagged.",
      solution: "Supervised learning pipeline using XGBoost and Random Forest trained on URL structure and page characteristics for real-time classification.",
      tech: ["Python","Scikit-learn","XGBoost","BeautifulSoup","Matplotlib","PhishTank Dataset","UCI ML Repository"],
      metrics: ["97.4% detection accuracy on test set", "Classifies phishing sites before user interaction", "Trained on 50,000+ labelled URL samples"],
      github: "https://github.com/Shakti2273/Phishing-Website-Detection-Using-Machine-Learning",
      live: null,
      badge: "ML + Cybersecurity",
      color: "#7C3AED"
    }
  ];

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "4rem 2rem" }}>
      <h1 style={{ fontSize: "2.5rem", fontWeight: 700, color: "#1B3A6B", marginBottom: "0.5rem" }}>Projects</h1>
      <p style={{ color: "#64748b", marginBottom: "3rem" }}>Production-grade applications with measurable outcomes.</p>

      <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
        {projects.map(p => (
          <div key={p.name} style={{ border: "1px solid #e2e8f0", borderRadius: "12px", padding: "2rem", borderTop: `4px solid ${p.color}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "1rem", marginBottom: "1rem" }}>
              <h2 style={{ fontSize: "1.3rem", fontWeight: 700, color: "#1B3A6B" }}>{p.name}</h2>
              <span style={{ background: `${p.color}15`, color: p.color, padding: "0.3rem 0.8rem", borderRadius: "99px", fontSize: "0.75rem", fontWeight: 600 }}>{p.badge}</span>
            </div>
            <p style={{ color: "#374151", marginBottom: "1.25rem", lineHeight: 1.7 }}>{p.desc}</p>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1.25rem" }}>
              <div style={{ background: "#FEF2F2", borderRadius: "8px", padding: "1rem" }}>
                <p style={{ fontWeight: 600, color: "#991B1B", fontSize: "0.8rem", marginBottom: "0.4rem" }}>PROBLEM</p>
                <p style={{ color: "#374151", fontSize: "0.875rem", lineHeight: 1.6 }}>{p.problem}</p>
              </div>
              <div style={{ background: "#F0FDF4", borderRadius: "8px", padding: "1rem" }}>
                <p style={{ fontWeight: 600, color: "#166534", fontSize: "0.8rem", marginBottom: "0.4rem" }}>SOLUTION</p>
                <p style={{ color: "#374151", fontSize: "0.875rem", lineHeight: 1.6 }}>{p.solution}</p>
              </div>
            </div>

            <div style={{ marginBottom: "1.25rem" }}>
              <p style={{ fontWeight: 600, color: "#374151", fontSize: "0.8rem", marginBottom: "0.6rem" }}>TECH STACK</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                {p.tech.map(t => (
                  <span key={t} style={{ background: "#F1F5F9", border: "1px solid #CBD5E1", color: "#334155", padding: "0.25rem 0.6rem", borderRadius: "4px", fontSize: "0.78rem" }}>{t}</span>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: "1.25rem" }}>
              <p style={{ fontWeight: 600, color: "#374151", fontSize: "0.8rem", marginBottom: "0.6rem" }}>OUTCOMES</p>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.3rem" }}>
                {p.metrics.map(m => (
                  <li key={m} style={{ color: "#374151", fontSize: "0.875rem", display: "flex", gap: "0.5rem" }}>
                    <span style={{ color: "#16a34a", fontWeight: 700 }}>✓</span> {m}
                  </li>
                ))}
              </ul>
            </div>

            <div style={{ display: "flex", gap: "1rem" }}>
              <a href={p.github} target="_blank" rel="noreferrer" style={{ background: "#1B3A6B", color: "#fff", padding: "0.6rem 1.25rem", borderRadius: "6px", textDecoration: "none", fontSize: "0.875rem", fontWeight: 600 }}>
                View on GitHub ↗
              </a>
              {p.live && (
                <a href={p.live} target="_blank" rel="noreferrer" style={{ border: "1px solid #2563EB", color: "#2563EB", padding: "0.6rem 1.25rem", borderRadius: "6px", textDecoration: "none", fontSize: "0.875rem", fontWeight: 600 }}>
                  Live Demo ↗
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
