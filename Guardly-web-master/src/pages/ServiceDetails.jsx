import React from "react";
import { useLocation } from "react-router-dom";
import "./ServiceDetails.css";

import image1 from "../assets/images/image1.png";
import image2 from "../assets/images/image2.jpg";
import image3 from "../assets/images/image3.jpg";

const SERVICE_CONTENT = {
  "ai-security-scan": {
    id: "ai-security-scan",
    title: "AI Security Scan",
    badge: "Service Deep Dive",
    hero: "Continuous AI-powered security scanning for your digital footprint.",
    pills: ["Email & message analysis", "Link reputation checks", "Attachment risk scoring"],
    image: image1,
    metrics: [
      { label: "Threat coverage", value: "95%", note: "Common phishing & scam patterns" },
      { label: "Scan time", value: "< 5s", note: "Per message or URL" },
      { label: "False positives", value: "< 3%", note: "Continuously tuned" }
    ],
    sections: [
      {
        heading: "What this does",
        body:
          "GuardDLY’s AI Security Scan reviews suspicious messages, links, and attachments in real time. It looks for known scam patterns, unsafe redirects, spoofed senders, and risky wording so you can decide safely before you click."
      },
      {
        heading: "When to use it",
        bullets: [
          "You received a message asking for OTPs, passwords, or payment details.",
          "A link looks slightly different from the official website or bank domain.",
          "You are not sure whether an attachment (PDF, invoice, offer letter) is safe to open."
        ]
      },
      {
        heading: "How it keeps you safe",
        bullets: [
          "Highlights the exact risky parts of a message in simple language.",
          "Explains what could happen if you interact with the content.",
          "Suggests safe next steps you can follow immediately."
        ]
      }
    ]
  },
  "real-time-defense": {
    id: "real-time-defense",
    title: "Real-Time Threat Defense",
    badge: "Service Deep Dive",
    hero: "Live monitoring of your accounts and activity to spot active threats early.",
    pills: ["Session activity overview", "Risk spikes detection", "Ongoing threat tracking"],
    image: image2,
    metrics: [
      { label: "Monitoring window", value: "24/7", note: "Always-on checks" },
      { label: "Alert latency", value: "< 60s", note: "From signal to notification" },
      { label: "Channels", value: "Multi", note: "Email + app notifications" }
    ],
    sections: [
      {
        heading: "What this does",
        body:
          "Real-Time Threat Defense turns every risky interaction into a signal. Each time you scan a message or document, GuardDLY builds a picture of your current risk and flags unusual spikes in activity."
      },
      {
        heading: "What you see in the dashboard",
        bullets: [
          "A live risk score that increases with confirmed phishing or scam attempts.",
          "Breakdown of threat types (phishing, malware, spam, financial fraud).",
          "Weekly trend of how many risky events GuardDLY blocked or warned you about."
        ]
      },
      {
        heading: "Why it matters",
        bullets: [
          "Lets you notice patterns — repeated targeting, same sender, or same platform.",
          "Helps you prove that you took action early if an incident is investigated.",
          "Gives you simple, visual proof of how your online behavior is improving."
        ]
      }
    ]
  },
  "privacy-compliance": {
    id: "privacy-compliance",
    title: "Privacy & Compliance",
    badge: "Service Deep Dive",
    hero: "Understand where your personal data appears and how to reduce unnecessary exposure.",
    pills: ["Document scanning", "Personal data mapping", "Simple privacy recommendations"],
    image: image3,
    metrics: [
      { label: "PII types", value: "4+", note: "Name, email, phone, location" },
      { label: "Doc formats", value: "PDF / DOCX / TXT", note: "Common office files" },
      { label: "Report time", value: "< 30s", note: "Typical per file" }
    ],
    sections: [
      {
        heading: "What this does",
        body:
          "Privacy & Compliance scanning looks through your contracts, invoices, reports, and other documents to find where your personal details appear. It then summarizes the risk and suggests where redaction or masking would help."
      },
      {
        heading: "Great for",
        bullets: [
          "Checking if CVs or proposals contain unnecessary personal information.",
          "Reviewing documents before sharing them with vendors, clients, or on email.",
          "Preparing for compliance checks where you must show responsible data handling."
        ]
      },
      {
        heading: "How GuardDLY helps you respond",
        bullets: [
          "Gives a clear risk score and level for each document.",
          "Highlights which data points (name, email, phone, location) were found.",
          "Connects with the PDF editor so you can mask or redact areas before sharing."
        ]
      }
    ]
  }
};

export default function ServiceDetails() {
  const location = useLocation();

  const slug = location.pathname.split("/").pop() || "ai-security-scan";
  const service = SERVICE_CONTENT[slug] || SERVICE_CONTENT["ai-security-scan"];

  return (
    <main className="service-details-page">
      <div className="service-details-inner">
        <a href="/" className="service-back-link">
          <span>←</span> Back to home
        </a>

        <div className="service-details-left">
          <div className="service-badge">
            🛡 GuardDLY · {service.title}
          </div>

          <h1 className="service-title">
            Deep dive into <span>{service.title}</span>
          </h1>

          <p className="service-subtitle">{service.hero}</p>

          <div className="service-pill-row">
            {service.pills.map((pill, i) => (
              <span key={i} className="service-pill">
                {pill}
              </span>
            ))}
          </div>

          {service.sections.map((section, idx) => (
            <section key={idx} className="service-section">
              <h3>{section.heading}</h3>
              {section.body && <p>{section.body}</p>}
              {section.bullets && (
                <ul className="service-bullets">
                  {section.bullets.map((b, i) => (
                    <li key={i}>
                      <span>•</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <aside className="service-details-right">
          <div className="service-details-right-card">
            <div
              className="service-details-image"
              style={{ backgroundImage: `url(${service.image})` }}
            />

            <div className="service-metrics">
              {service.metrics.map((m, i) => (
                <div key={i} className="service-metric">
                  <div className="service-metric-label">{m.label}</div>
                  <div className="service-metric-value">{m.value}</div>
                  <div className="service-metric-note">{m.note}</div>
                </div>
              ))}
            </div>

            <div className="service-cta-row">
              <button
                className="service-cta-main"
                onClick={() => {
                  if (service.id === "ai-security-scan") {
                    window.location.href = "/chatbot";
                  } else if (service.id === "privacy-compliance") {
                    window.location.href = "/scan";
                  } else {
                    window.location.href = "/dashboard";
                  }
                }}
              >
                Start using this feature
              </button>

              <div className="service-cta-secondary">
                No signup required to explore the demo experience.
              </div>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}

