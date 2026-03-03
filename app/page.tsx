"use client";

import { useEffect, useState } from "react";

const GUMROAD_LINK = "https://gumroad.com/l/placeholder";

export default function Home() {
  const [headerVisible, setHeaderVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setHeaderVisible(window.scrollY > window.innerHeight * 0.85);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.12 }
    );

    const sections = document.querySelectorAll(".fade-section");
    sections.forEach((s) => observer.observe(s));

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      {/* ─── Sticky Header ─── */}
      <header className={`site-header ${headerVisible ? "visible" : "hidden"}`}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "18px 32px",
            maxWidth: 1200,
            margin: "0 auto",
          }}
        >
          <span
            style={{
              fontSize: 14,
              fontFamily: "var(--font-cormorant)",
              fontWeight: 400,
              letterSpacing: "2px",
              textTransform: "uppercase",
            }}
          >
            F*CK AGENCIES
          </span>
          <a
            href={GUMROAD_LINK}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontSize: 12,
              fontWeight: 400,
              letterSpacing: "1px",
              textTransform: "uppercase",
              textDecoration: "none",
              color: "#111111",
              borderBottom: "1px solid #111111",
              paddingBottom: 2,
            }}
          >
            Deploy System — $67
          </a>
        </div>
      </header>

      {/* ─── Hero ─── */}
      <section
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 24px",
        }}
      >
        <h1 className="hero-text">F*CK AGENCIES</h1>
      </section>

      {/* ─── Pitch ─── */}
      <Section>
        <p
          style={{
            fontSize: "clamp(16px, 1.5vw, 18px)",
            lineHeight: 1.8,
            textAlign: "center",
            maxWidth: 680,
            margin: "0 auto",
          }}
        >
          Agencies quote $5,000/month for what an orchestrated LLM swarm does for pennies. 
          We mapped out their exact operating procedures into 4 autonomous AI agents that run natively on your machine or cloud.
        </p>
        <p
          style={{
            fontSize: "clamp(13px, 1.2vw, 15px)",
            lineHeight: 1.8,
            textAlign: "center",
            maxWidth: 640,
            margin: "40px auto 0",
            opacity: 0.6,
          }}
        >
          Create · Edit · Post · Analyze · Optimize
        </p>
        <div style={{ textAlign: "center", marginTop: 54 }}>
          <a
            href={GUMROAD_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-btn"
          >
            INITIALIZE SYSTEM – $67
          </a>
        </div>
      </Section>

      {/* ─── Architecture (Anti-Scam / Fleshed out tech details) ─── */}
      <Section>
        <Headline>System Architecture</Headline>
        <p style={{ textAlign: "center", marginBottom: 64, opacity: 0.7, fontSize: 14 }}>
          No black boxes. No hidden SaaS fees. Bring your own Anthropic/OpenAI API keys. 
          Here is exactly what you are installing.
        </p>
        
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 32, maxWidth: 900, margin: "0 auto", textAlign: "left" }}>
          
          <div style={{ borderTop: "1px solid #111111", paddingTop: 24 }}>
            <span style={{ fontSize: 12, opacity: 0.5, marginBottom: 12, display: "block" }}>NODE 01</span>
            <h3 style={{ fontSize: 24, marginBottom: 16, fontFamily: "var(--font-cormorant)", fontWeight: 400 }}>The Strategist</h3>
            <p style={{ fontSize: 13, lineHeight: 1.7, opacity: 0.8 }}>
              Ingests your brand voice, scrapes competitor data, and reverse-engineers viral frameworks. Outputs a rolling 30-day content matrix into Notion.
            </p>
          </div>

          <div style={{ borderTop: "1px solid #111111", paddingTop: 24 }}>
            <span style={{ fontSize: 12, opacity: 0.5, marginBottom: 12, display: "block" }}>NODE 02</span>
            <h3 style={{ fontSize: 24, marginBottom: 16, fontFamily: "var(--font-cormorant)", fontWeight: 400 }}>The Copywriter</h3>
            <p style={{ fontSize: 13, lineHeight: 1.7, opacity: 0.8 }}>
              Executes the strategy matrix. Drafts localized versions of content for X, LinkedIn, and Email simultaneously. Self-corrects based on predefined logic rules.
            </p>
          </div>

          <div style={{ borderTop: "1px solid #111111", paddingTop: 24 }}>
            <span style={{ fontSize: 12, opacity: 0.5, marginBottom: 12, display: "block" }}>NODE 03</span>
            <h3 style={{ fontSize: 24, marginBottom: 16, fontFamily: "var(--font-cormorant)", fontWeight: 400 }}>The Designer</h3>
            <p style={{ fontSize: 13, lineHeight: 1.7, opacity: 0.8 }}>
              Triggers visual asset generation pipelines via Midjourney API and manipulates templates to create cohesive accompanying graphics for the copywriter's drafts.
            </p>
          </div>

          <div style={{ borderTop: "1px solid #111111", paddingTop: 24 }}>
            <span style={{ fontSize: 12, opacity: 0.5, marginBottom: 12, display: "block" }}>NODE 04</span>
            <h3 style={{ fontSize: 24, marginBottom: 16, fontFamily: "var(--font-cormorant)", fontWeight: 400 }}>The Analyst</h3>
            <p style={{ fontSize: 13, lineHeight: 1.7, opacity: 0.8 }}>
              Pulls engagement metrics weekly. Flags anomalies, identifies high-ROI formats, and loops the intelligence back into Node 01 to close the continuous loop.
            </p>
          </div>

        </div>
      </Section>

      {/* ─── What's Inside ─── */}
      <Section>
        <Headline>The Artifacts</Headline>
        <ul
          style={{
            listStyle: "none",
            padding: 0,
            maxWidth: 520,
            margin: "0 auto",
          }}
        >
          {[
            "Fully configured Notion OS (1-click duplicate)",
            "Make.com / n8n automation blueprints",
            "100+ master system prompts (JSON/TXT)",
            "1-hour deployment documentation",
            "White-label rights (sell it yourself)",
          ].map((item, i) => (
            <li
              key={item}
              style={{
                fontSize: "clamp(13px, 1.4vw, 15px)",
                lineHeight: 1.6,
                padding: "16px 0",
                display: "flex",
                alignItems: "flex-start",
                gap: 16,
              }}
            >
              <span style={{ opacity: 0.3 }}>0{i+1}</span>
              {item}
            </li>
          ))}
        </ul>
      </Section>

      {/* ─── FAQ ─── */}
      <Section>
        <Headline>Transparency / FAQ</Headline>
        <div style={{ maxWidth: 680, margin: "0 auto", display: "flex", flexDirection: "column", gap: 40 }}>
          
          <div>
            <h4 style={{ fontSize: 18, fontFamily: "var(--font-cormorant)", marginBottom: 8 }}>Is this a monthly subscription?</h4>
            <p style={{ fontSize: 13, lineHeight: 1.7, opacity: 0.7 }}>
              No. You pay once for the configuration files, blueprints, and documentation. You run the system on your own accounts (Notion, Make/n8n, OpenAI). You only pay their respective API usage costs, which typically average under $5/mo.
            </p>
          </div>

          <div>
            <h4 style={{ fontSize: 18, fontFamily: "var(--font-cormorant)", marginBottom: 8 }}>Do I need to know how to code?</h4>
            <p style={{ fontSize: 13, lineHeight: 1.7, opacity: 0.7 }}>
              Zero coding required. If you know how to copy-paste an API key and duplicate a Notion template, you can set this up in under 60 minutes.
            </p>
          </div>

          <div>
            <h4 style={{ fontSize: 18, fontFamily: "var(--font-cormorant)", marginBottom: 8 }}>Why sell this for $67?</h4>
            <p style={{ fontSize: 13, lineHeight: 1.7, opacity: 0.7 }}>
              Agencies thrive on gatekeeping workflows. We are open-sourcing the workflow to commoditize their entire business model. The $67 covers the maintenance of the blueprints as APIs update.
            </p>
          </div>

        </div>
      </Section>

      {/* ─── Pricing ─── */}
      <Section>
        <p
          style={{
            textAlign: "center",
            fontSize: "clamp(24px, 3vw, 36px)",
            fontFamily: "var(--font-cormorant)",
            lineHeight: 1.5,
          }}
        >
          Launch License — $67
        </p>
        <p
          style={{
            textAlign: "center",
            fontSize: 13,
            opacity: 0.5,
            marginTop: 16,
          }}
        >
          Includes lifetime logic updates + white-label rights.
        </p>
        <div style={{ textAlign: "center", marginTop: 48 }}>
          <a
            href={GUMROAD_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-btn"
          >
            ACCESS THE REPOSITORY
          </a>
        </div>
      </Section>

      {/* ─── Footer ─── */}
      <footer
        style={{
          borderTop: "1px solid #EAEAEA",
          padding: "64px 24px 32px",
          marginTop: "10vh",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          fontSize: 11,
          opacity: 0.6,
          flexWrap: "wrap",
          gap: 32,
        }}
      >
        <div>
          <span style={{ fontFamily: "var(--font-cormorant)", fontSize: 16 }}>F*CK AGENCIES</span>
          <p style={{ marginTop: 12 }}>© 2026. All systems functional.</p>
        </div>
        <div style={{ display: "flex", gap: 24 }}>
          <a href="#" style={{ color: "inherit", textDecoration: "none" }}>Terms of Service</a>
          <a href="#" style={{ color: "inherit", textDecoration: "none" }}>Privacy Policy</a>
          <a href="mailto:hello@example.com" style={{ color: "inherit", textDecoration: "none" }}>Contact Support</a>
        </div>
      </footer>
    </>
  );
}

/* ─── Reusable section wrapper with fade-in ─── */
function Section({ children }: { children: React.ReactNode }) {
  return (
    <section
      className="fade-section"
      style={{
        padding: "clamp(80px, 12vh, 160px) 24px",
        maxWidth: 1000,
        margin: "0 auto",
      }}
    >
      {children}
    </section>
  );
}

/* ─── Thin headline ─── */
function Headline({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="headline"
      style={{
        fontSize: "clamp(32px, 4vw, 54px)",
        textAlign: "center",
        marginBottom: "clamp(48px, 6vh, 80px)",
      }}
    >
      {children}
    </h2>
  );
}
