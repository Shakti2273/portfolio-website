import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shakti Swarup Dash | Full Stack Developer",
  description: "Full Stack Web Developer specializing in MERN Stack, TypeScript, and Cloud-native applications.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body style={{ fontFamily: "Inter, sans-serif", backgroundColor: "#fff", color: "#111", margin: 0 }}>
        <nav style={{ background: "#1B3A6B", padding: "1rem 2rem", display: "flex", justifyContent: "space-between", alignItems: "center", position: "sticky", top: 0, zIndex: 100 }}>
          <a href="/" style={{ color: "#fff", fontWeight: 700, fontSize: "1.1rem", textDecoration: "none" }}>Shakti Swarup Dash</a>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            {["projects","about","contact"].map(p => (
              <a key={p} href={`/${p}`} style={{ color: "#93C5FD", textDecoration: "none", fontSize: "0.9rem", textTransform: "capitalize" }}>{p}</a>
            ))}
            <a href="https://github.com/Shakti2273" target="_blank" rel="noreferrer" style={{ color: "#fff", textDecoration: "none", fontSize: "0.9rem" }}>GitHub</a>
          </div>
        </nav>
        <main>{children}</main>
        <footer style={{ background: "#1B3A6B", color: "#93C5FD", textAlign: "center", padding: "1.5rem", marginTop: "4rem", fontSize: "0.85rem" }}>
          <p>© 2026 Shakti Swarup Dash · Built with Next.js 14 & TypeScript · Deployed on Vercel</p>
        </footer>
      </body>
    </html>
  );
}
