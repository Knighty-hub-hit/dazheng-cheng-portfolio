"use client";

import { useEffect } from "react";

const experience = [
  {
    number: "01",
    company: "China Everbright Bank",
    unit: "International Affairs Department",
    period: "JUN — JUL 2025",
    theme: "Cross-border operations",
    summary:
      "Supported compliant, high-accuracy international business workflows while improving how the team organized and retrieved information.",
    impact: [
      ["80+", "cross-border documents checked and filed"],
      ["100%", "document accuracy maintained"],
      ["30%", "faster file retrieval after restructuring"],
    ],
    details: [
      "Supported the compliant progression of 20+ cross-border business cases.",
      "Reclassified 100+ business files in a data co-creation initiative.",
      "Translated business rules into two standardized training documents.",
    ],
  },
  {
    number: "02",
    company: "Galaxy Securities",
    unit: "Business Department",
    period: "JUL 2023 — SEP 2024",
    theme: "Market research & operations",
    summary:
      "Combined fundamental research, market observation, and disciplined document operations to support financial analysis and business decisions.",
    impact: [
      ["30+", "stocks researched fundamentally"],
      ["50+", "technical market analyses completed"],
      ["150+", "documents standardized and circulated"],
    ],
    details: [
      "Completed 20% of the team’s foundational document workload.",
      "Built practical exposure across securities and futures operations.",
      "Strengthened target evaluation through both fundamental and technical lenses.",
    ],
  },
] as const;

const toolkit = [
  {
    title: "Market intelligence",
    text: "Bloomberg Terminal · fundamental research · technical analysis · targeted market data retrieval",
  },
  {
    title: "Data workflow",
    text: "Python · R · data cleaning · statistical visualization · financial data reporting",
  },
  {
    title: "Business communication",
    text: "Excel · PowerPoint · Word · Photoshop · professional report preparation",
  },
  {
    title: "Language",
    text: "Mandarin — native · English — IELTS 6.5 · 500+ economic and financial terms",
  },
] as const;

const achievements = [
  ["03", "National Programming Competition", "Third Prize"],
  ["02", "8th Gaodun Enterprise Challenge", "Second Prize"],
  [
    "01",
    "National College Students E-commerce Challenge",
    "Innovation · Creativity · Entrepreneurship Award",
  ],
] as const;

export default function Home() {
  useEffect(() => {
    const root = document.documentElement;

    const updateScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      root.style.setProperty(
        "--scroll-progress",
        `${max > 0 ? window.scrollY / max : 0}`,
      );
    };

    const updatePointer = (event: PointerEvent) => {
      root.style.setProperty("--pointer-x", `${event.clientX}px`);
      root.style.setProperty("--pointer-y", `${event.clientY}px`);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("revealed");
        });
      },
      { threshold: 0.12 },
    );

    document
      .querySelectorAll<HTMLElement>("[data-reveal]")
      .forEach((node) => observer.observe(node));
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("pointermove", updatePointer, { passive: true });
    updateScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("pointermove", updatePointer);
    };
  }, []);

  return (
    <main>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <div className="progress" aria-hidden="true" />

      <header className="site-header">
        <a className="monogram" href="#top" aria-label="Dazheng Cheng home">
          DC<span>↗</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#profile">Profile</a>
          <a href="#experience">Experience</a>
          <a href="#research">Research</a>
          <a href="#contact">Contact</a>
        </nav>
        <span className="header-status">
          <i /> Macao · China
        </span>
      </header>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-meta">
          <span>PORTFOLIO / 2026</span>
          <span>FINANCE × BUSINESS × DATA</span>
        </div>

        <div className="hero-copy">
          <p className="eyebrow">HELLO, I’M MUSK.</p>
          <h1 id="hero-title">
            <span>DAZHENG</span>
            <span className="accent-title">CHENG</span>
          </h1>
          <p className="hero-intro">
            A finance student turning market signals, complex documents, and
            international workflows into clear business action.
          </p>
          <div className="hero-actions">
            <a
              className="button button-primary"
              href="./dazheng-cheng-resume.pdf"
              download
            >
              Download résumé <span>↓</span>
            </a>
            <a
              className="button button-ghost"
              href="mailto:277mjkk@gmail.com"
            >
              Start a conversation <span>↗</span>
            </a>
          </div>
        </div>

        <div
          className="signal"
          aria-label="Professional focus: finance, analysis, and international business"
        >
          <div className="signal-ring ring-a" aria-hidden="true" />
          <div className="signal-ring ring-b" aria-hidden="true" />
          <div className="signal-core">
            <small>CORE SIGNAL</small>
            <strong>FIN</strong>
            <span>ANALYSIS / OPS</span>
          </div>
          <span className="signal-label label-one">MARKETS</span>
          <span className="signal-label label-two">DATA</span>
          <span className="signal-label label-three">GLOBAL</span>
        </div>

        <a className="scroll-cue" href="#profile">
          <span>SCROLL TO EXPLORE</span>
          <i aria-hidden="true">↓</i>
        </a>
      </section>

      <div className="ticker" aria-label="Selected profile highlights">
        <div className="ticker-track">
          {[0, 1].map((copy) => (
            <div className="ticker-set" key={copy} aria-hidden={copy === 1}>
              <span>100% DOCUMENT ACCURACY</span>
              <b>✦</b>
              <span>30+ STOCKS RESEARCHED</span>
              <b>✦</b>
              <span>30% RETRIEVAL EFFICIENCY</span>
              <b>✦</b>
              <span>10,000-WORD RESEARCH PAPER</span>
              <b>✦</b>
            </div>
          ))}
        </div>
      </div>

      <div id="content">
        <section className="section profile" id="profile">
          <div className="section-heading" data-reveal>
            <span>01 / PROFILE</span>
            <p>Built for precise thinking and fast-moving business.</p>
          </div>
          <div className="profile-grid">
            <blockquote data-reveal>
              “I bring structure to complexity — then turn it into a decision.”
            </blockquote>
            <div className="profile-copy" data-reveal>
              <p>
                I study finance at Macao University of Science and Technology,
                with practical experience across securities, cross-border
                banking, and behavioral finance research.
              </p>
              <p>
                My edge is the combination: analytical curiosity, disciplined
                execution, and the ability to communicate clearly across data,
                documents, and teams.
              </p>
              <div className="profile-tags" aria-label="Areas of focus">
                <span>Market analysis</span>
                <span>Cross-border business</span>
                <span>Research</span>
                <span>Data operations</span>
              </div>
            </div>
          </div>

          <div className="metric-grid" data-reveal>
            <article>
              <strong>80+</strong>
              <span>cross-border documents</span>
            </article>
            <article>
              <strong>30+</strong>
              <span>stocks researched</span>
            </article>
            <article>
              <strong>50+</strong>
              <span>market analyses</span>
            </article>
            <article>
              <strong>30%</strong>
              <span>retrieval lift</span>
            </article>
          </div>
        </section>

        <section className="section experience" id="experience">
          <div className="section-heading light" data-reveal>
            <span>02 / EXPERIENCE</span>
            <p>Where analysis meets execution.</p>
          </div>

          <div className="experience-list">
            {experience.map((item) => (
              <details
                className="experience-card"
                key={item.company}
                data-reveal
              >
                <summary>
                  <span className="experience-number">{item.number}</span>
                  <span className="experience-title">
                    <small>{item.theme}</small>
                    <strong>{item.company}</strong>
                    <em>{item.unit}</em>
                  </span>
                  <span className="experience-period">{item.period}</span>
                  <span className="experience-toggle" aria-hidden="true">
                    +
                  </span>
                </summary>
                <div className="experience-body">
                  <p>{item.summary}</p>
                  <div className="impact-row">
                    {item.impact.map(([value, label]) => (
                      <div key={label}>
                        <strong>{value}</strong>
                        <span>{label}</span>
                      </div>
                    ))}
                  </div>
                  <ul>
                    {item.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                </div>
              </details>
            ))}
          </div>
          <p className="experience-hint">
            Select an experience to reveal the full signal.
          </p>
        </section>

        <section className="section research" id="research">
          <div className="section-heading" data-reveal>
            <span>03 / RESEARCH</span>
            <p>Behavioral finance, mapped.</p>
          </div>
          <div className="research-grid">
            <div className="research-visual" data-reveal aria-hidden="true">
              <span className="node node-main">
                INVESTOR
                <br />
                DECISIONS
              </span>
              <span className="node node-a">BIAS</span>
              <span className="node node-b">RISK</span>
              <span className="node node-c">CRYPTO</span>
              <span className="node node-d">MARKET</span>
              <i className="research-orbit orbit-a" />
              <i className="research-orbit orbit-b" />
            </div>
            <div className="research-copy" data-reveal>
              <p className="research-date">
                FEB — MAY 2025 · PUBLISHED AUG 2025
              </p>
              <h2>Investor decision-making in the crypto era.</h2>
              <p>
                Developed a framework around six behavioral finance theories
                and eight investor decision indicators, connecting established
                theory with the emerging realities of crypto-asset investment.
              </p>
              <div className="research-facts">
                <div>
                  <strong>30+</strong>
                  <span>Chinese &amp; international sources</span>
                </div>
                <div>
                  <strong>12</strong>
                  <span>SSCI / SCI sources</span>
                </div>
                <div>
                  <strong>10K</strong>
                  <span>words of original research</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section toolkit" id="toolkit">
          <div className="section-heading" data-reveal>
            <span>04 / TOOLKIT</span>
            <p>Tools are useful. Judgment is the multiplier.</p>
          </div>
          <div className="toolkit-grid">
            {toolkit.map((item, index) => (
              <article key={item.title} data-reveal>
                <span>0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section achievements">
          <div className="section-heading light" data-reveal>
            <span>05 / ACHIEVEMENTS</span>
            <p>Competitive by nature. Collaborative by choice.</p>
          </div>
          <div className="achievement-list">
            {achievements.map(([number, title, prize]) => (
              <article key={title} data-reveal>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{prize}</p>
                <i>↗</i>
              </article>
            ))}
          </div>
        </section>

        <section className="section education" id="education">
          <div className="section-heading" data-reveal>
            <span>06 / EDUCATION</span>
            <p>The foundation behind the work.</p>
          </div>
          <div className="education-card" data-reveal>
            <div>
              <span>2023 — 2027</span>
              <h2>Macao University of Science and Technology</h2>
              <p>Bachelor’s Degree in Finance — ABS</p>
            </div>
            <ul>
              <li>Quantitative Finance</li>
              <li>Financial Econometrics</li>
              <li>Stock &amp; Investment Analysis</li>
              <li>Fixed-income Securities</li>
              <li>Financial Statement Analysis</li>
              <li>Macroeconomics</li>
            </ul>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="contact-glow" aria-hidden="true" />
          <p className="eyebrow">OPEN TO THE NEXT CHALLENGE</p>
          <h2>
            LET’S TURN
            <br />
            <em>SIGNAL</em> INTO ACTION.
          </h2>
          <div className="contact-row">
            <a href="mailto:277mjkk@gmail.com">
              277mjkk@gmail.com <span>↗</span>
            </a>
            <a href="tel:+8617765961185">
              +86 177 6596 1185 <span>↗</span>
            </a>
            <span>Macao, China</span>
          </div>
        </section>
      </div>

      <footer>
        <span>© 2026 DAZHENG CHENG</span>
        <a href="#top">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}
