/**
 * ==========================================================================
 *  PORTFOLIO CONFIGURATION — EDIT YOUR PLACEHOLDERS HERE
 * ==========================================================================
 *  Update any empty or placeholder value below. Changes automatically sync
 *  across the hero, project cards, project detail modals, contact links,
 *  footer, and Download Resume button.
 *
 *  Tip: Never invent details you haven't completed. Remove optional entries
 *  if you do not need them.
 */

window.PORTFOLIO_CONFIG = {
  // Contact & Social Links (Replace with your real details)
  contact: {
    email: "your.email@example.com", // Example: "divya.dharshini@gmail.com"
    linkedinUrl: "https://linkedin.com/in/your-profile",
    linkedinLabel: "linkedin.com/in/your-profile",
    githubUrl: "https://github.com/your-username",
    githubLabel: "github.com/your-username",
  },

  // Resume PDF Path
  // Place your PDF in ./assets/ (e.g. "assets/Divya_Dharshini_A_Resume.pdf")
  // Leave as "" to show a helpful setup notice when clicked.
  resumeUrl: "",
  resumeFilename: "Divya_Dharshini_A_Resume.pdf",

  // Optional Contact Form Endpoint (e.g. Formspree: "https://formspree.io/f/xxxxxxx")
  // Leave as "" to keep the form in Preview Mode with a mailto fallback.
  formEndpoint: "",

  // Optional Education Details (Leave bracketed text until ready to update)
  education: {
    period: "[Add Start – Expected End Year]",
    score: "[Optional — Add CGPA]",
  },

  // Technical Toolkit Chips (Replace with languages/tools you actually use)
  toolkit: {
    languages: ["[Add Language 1]", "[Add Language 2]", "[Add Language 3]"],
    security: ["[Add Security Tool / Concept]", "[Add Platform / OS]"],
    workflow: ["[Add Version Control / IDE]", "[Add Framework / DB]"],
  },

  // Featured Projects (Update status, technologies, notes, and repo URLs)
  projects: {
    "saas-alert": {
      code: "PRJ // 01",
      category: "Safety & Response",
      title: "Smart Accident Alert & Emergency Response System (SAAS)",
      status: "[Add Status]",
      shortDescription:
        "A safety-focused system concept designed to detect potential accident events promptly and coordinate timely emergency alerts to help reduce response delays.",
      fullDescription:
        "The Smart Accident Alert & Emergency Response System (SAAS) explores how automated event detection and structured alerting workflows can support faster emergency response when incidents occur.",
      objectives: [
        "Detect potential accident events reliably using appropriate input signals.",
        "Dispatch clear, timely alert notifications to designated emergency contacts or responders.",
        "Keep the response pipeline simple, resilient, and mindful of user privacy and data security.",
      ],
      technologies: [
        "[Add Sensors / Hardware]",
        "[Add Backend / API]",
        "[Add Alert Channel]",
      ],
      notes:
        "Placeholder note: Replace this section in config.js with your actual architecture, team role, testing approach, and outcomes once ready.",
      githubUrl: "", // Example: "https://github.com/your-username/saas-accident-alert"
    },

    "ai-threat-intel": {
      code: "PRJ // 02",
      category: "Threat Intelligence",
      title: "AI-Based Threat Intelligence Platform",
      status: "[Add Status]",
      shortDescription:
        "A cybersecurity platform concept aimed at leveraging AI-assisted analysis to aggregate threat indicators, surface actionable insights, and support proactive defense.",
      fullDescription:
        "The AI-Based Threat Intelligence Platform focuses on organizing cyber threat information and exploring how machine-assisted analysis can help prioritize indicators and support defensive decision-making.",
      objectives: [
        "Collect and structure threat indicators into a consistent, searchable format.",
        "Explore AI-assisted classification or pattern recognition to assist threat triage.",
        "Present understandable summaries that help learners and analysts focus on high-priority risks.",
      ],
      technologies: [
        "[Add ML / AI Stack]",
        "[Add Threat Feeds]",
        "[Add Dashboard Tech]",
      ],
      notes:
        "Placeholder note: Update config.js with the exact models, datasets, APIs, and security modules you implemented—avoid listing unverified accuracy metrics.",
      githubUrl: "", // Example: "https://github.com/your-username/ai-threat-intelligence"
    },

    "cyber-analytics": {
      code: "PRJ // 03",
      category: "Security Analytics",
      title: "Cyber Threat Analytics System",
      status: "[Add Status]",
      shortDescription:
        "An analytical framework concept focused on organizing security event data, visualizing risk trends, and improving visibility into evolving cyber threat patterns.",
      fullDescription:
        "The Cyber Threat Analytics System investigates how structured processing and clear visualization of security event logs can improve situational awareness and highlight emerging threat patterns.",
      objectives: [
        "Normalize and structure security log/event data for reliable analysis.",
        "Visualize threat trends, frequencies, and key categories clearly for rapid review.",
        "Support continuous monitoring concepts and evidence-backed defensive learning.",
      ],
      technologies: [
        "[Add Data Processing]",
        "[Add Visualization Tool]",
        "[Add Database]",
      ],
      notes:
        "Placeholder note: Update config.js with your data pipeline, dashboard screenshots link, or live demo URL when available.",
      githubUrl: "", // Example: "https://github.com/your-username/cyber-threat-analytics"
    },
  },

  // Achievements (Replace with verified participation, activities & awards)
  achievements: {
    hackathons: [
      {
        title: "[Hackathon Name — Year]",
        meta: "[Organizer / Problem Domain / Role or Outcome]",
        verified: false,
      },
      {
        title: "[Add Another Hackathon — Optional]",
        meta: "[Team contribution or key takeaway]",
        verified: false,
      },
    ],
    technical: [
      {
        title: "[Workshop / Seminar / CTF Name]",
        meta: "[Institution or Club • Date]",
        verified: false,
      },
      {
        title: "[Club Membership / Technical Event]",
        meta: "[Describe participation or learning highlight]",
        verified: false,
      },
    ],
    academic: [
      {
        title: "[Academic Milestone / Recognition]",
        meta: "[Semester / Awarding Body • Year]",
        verified: false,
      },
      {
        title: "[Verified Course / Certification — Optional]",
        meta: "[Add only completed & verified credentials]",
        verified: false,
      },
    ],
  },
};
