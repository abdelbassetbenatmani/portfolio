import React from "react";
import SubTitle from "./SubTitle";
const Experience = () => {
  const experiences = [
    {
      title: "Frontend Engineer",
      company: "Armonika Cloud",
      location: "REMOTE",
      period: "JUL 2025 - PRESENT",
      type: "FULL TIME",
      description: "Only frontend engineer on a cloud management console, built from scratch with Next.js 16, React 19 and TypeScript. I own the architecture, design system and state management, and agree on API contracts with the backend engineers.",
      achievements: [
        "Designed the architecture with Feature-Sliced Design, so 30+ product modules follow one clear structure.",
        "Delivered the main services: compute, storage, networks, load balancers, VPN, firewall, databases, Kubernetes.",
        "Created a library of 80+ UI components with shadcn/ui, including dark mode, design tokens, a command palette and virtualized tables for large data.",
        "Put server tools in the browser: an SSH terminal (xterm.js), a code editor (Monaco) and a network map (React Flow).",
        "Developed a one-click deploy flow connected to GitHub, GitLab and Bitbucket through OAuth.",
        "Added live notifications over WebSockets (Centrifugo) and monitoring dashboards with Recharts.",
        "Built the business side of the console: billing, wallet, PDF invoices, quotas and role-based access (RBAC).",
      ],
    },
    {
      title: "Full Stack Developer",
      company: "QuikQuery",
      location: "REMOTE",
      period: "OCT 2024 - AUG 2025",
      type: "CONTRACT · PART TIME",
      description: "Owned AI features, admin dashboards and internal tools from design to production, using Next.js and OpenAI.",
      achievements: [
        "Designed an AI chat widget that can be embedded in other websites and products.",
        "Integrated Notion, Google Drive, Confluence and Zendesk, so teams can use their knowledge in one place.",
        "Wrote AWS Lambda services for the backend and improved frontend performance.",
      ],
    },
    {
      title: "Frontend Developer",
      company: "Elmintad",
      location: "REMOTE",
      period: "MAR 2024 - NOV 2024",
      type: "FULL TIME",
      description: "Built most of the frontend for Next.js websites and a booking platform, and made the main technical decisions.",
      achievements: [
        "Developed the hotel reservation and transportation booking flows, from Figma design to release.",
        "Chose the frontend structure and created shared components used across pages.",
        "Set up SEO and responsive layouts for all screen sizes.",
        "Ran integration tests on the booking flows before release.",
      ],
    },
    {
      title: "Full Stack Developer",
      company: "MyFloraboard",
      location: "REMOTE",
      period: "JAN 2024 - MAR 2024",
      type: "CONTRACT · FULL TIME",
      description: "Took over an old codebase and led the frontend part of a full product redesign.",
      achievements: [
        "Planned and completed the move from old code to separate modules, so new features are easier to add.",
        "Rebuilt the interface with semantic HTML, better accessibility and layouts that work on mobile and desktop.",
      ],
    },
  ];

  return (
    <div className="text-slate-200 font-[Inter] bg-[#0A192F] min-h-screen">
      <div className="container mx-auto px-4 py-8 md:py-16">
        <div className="flex items-center mb-2">
          <SubTitle>My Work</SubTitle>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-10 md:mb-12">
          MY WORK <span className="text-blue-500">EXPERIENCE</span>
        </h1>

        {experiences.map((experience, idx) => (
          <div
            key={idx}
            className="gredient2 rounded-lg p-6 mb-8 grid grid-cols-1 md:grid-cols-4 gap-6"
          >
            <div className="bg-[#0788FF] text-white p-6 rounded-lg">
              <h2 className="text-xl font-bold mb-1">{experience.title}</h2>
              <p className="text-sm text-slate-100 mb-1">{experience.company} | {experience.location}</p>
              <p className="text-xs text-slate-200 mb-4">{experience.period}</p>
              <span className="bg-white text-black text-xs font-semibold px-3 py-1 rounded-full inline-block">
                {experience.type}
              </span>
            </div>
            <div className="text-slate-200 md:col-span-3">
              <h3 className="text-2xl font-semibold mb-3 text-white">
                Key achievements
              </h3>
              <p className="text-sm leading-relaxed mb-3">
                {experience.description}
              </p>
              <ul className="list-disc pl-5 space-y-1 text-sm leading-relaxed">
                {experience.achievements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Experience;
