// ============================================================
//  ALL SITE CONTENT LIVES HERE.
//  Edit this one file to change text, links, stack, services or projects.
//  You never need to touch the components for normal updates.
// ============================================================

export const profile = {
  name: "Syed Turab Haider",
  role: "Agentic AI Engineer",
  // The hero headline is shown in three lines; the middle line is gold.
  headlineTop: "I build",
  headlineAccent: "AI agents",
  headlineBottom: "that get work done.",
  intro:
    "I design and build agentic AI systems: RAG pipelines, multi-agent workflows, and automation.",
  status: "Available for remote projects",
  location: "Islamabad, Pakistan",
  timezone: "PKT (UTC+5)",
  education: "BS Software Engineering, COMSATS University Islamabad",
  lookingFor: "Remote projects and roles",
  photo: "", // optional: put photo.jpg in /public, then set "/photo.jpg"
  about: [
    "I'm Syed Turab Haider, a software engineering student at COMSATS University Islamabad.",
    "I build AI agents, RAG pipelines, and automation workflows using Python, FastAPI, LangChain, LangGraph, n8n, Make, and Retell.",
  ],
};

export const nav = [
  { id: "about", label: "About" },
  { id: "stack", label: "Stack" },
  { id: "projects", label: "Work" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
];

export const focusAreas = [
  "AI agents",
  "RAG pipelines",
  "Multi-agent systems",
  "Workflow automation",
  "Voice agents",
];

export const journey = [
  {
    when: "2026-2030",
    title: "BS Software Engineering",
    text: "COMSATS University Islamabad.",
  },
  {
    when: "Now",
    active: true,
    title: "Agentic AI Engineer",
    text: "Building agents, RAG pipelines, and automation workflows with Python, FastAPI, LangChain, and LangGraph.",
  },
];

// TODO: replace the GitHub and email placeholders once you have them.
// Leave a value as "" to hide that link automatically.
export const links = {
  linkedin: "https://www.linkedin.com/in/syed-turab-haider-15536336b",
  github: "https://github.com/turab-builds",
  email: "turab.builds@gmail.com", // TODO: your public email
  resume: "", // put resume.pdf in /public, then set this to "/resume.pdf"
};

// icon names must match the keys in src/components/TechIcon.jsx
export const techStack = [
  { group: "Languages", items: [
    { name: "Python", icon: "python" },
    { name: "Java", icon: "java" },
  ]},
  { group: "Backend", items: [
    { name: "FastAPI", icon: "fastapi" },
  ]},
  { group: "Agents and RAG", items: [
    { name: "LangChain", icon: "langchain" },
    { name: "LangGraph", icon: "langgraph" },
  ]},
  { group: "Automation and voice", items: [
    { name: "n8n", icon: "n8n" },
    { name: "Make", icon: "make" },
    { name: "Retell", icon: "retell" },
  ]},
];

// What clients can hire you for. Edit, add, or remove freely.
export const services = [
  {
    title: "AI agents and RAG systems",
    text: "Agents that use tools, follow a plan, and answer from your own documents.",
    deliverables: [
      "Tool-using agents built with LangChain and LangGraph",
      "Question answering over your documents",
      "A FastAPI endpoint to plug it into your product",
    ],
    tools: ["Python", "FastAPI", "LangChain", "LangGraph"],
  },
  {
    title: "Workflow automation",
    text: "Connect your apps so repetitive work runs without anyone touching it.",
    deliverables: [
      "Lead capture and follow-up flows",
      "CRM and spreadsheet sync",
      "Alerts and notifications to email or chat",
    ],
    tools: ["n8n", "Make"],
  },
  {
    title: "Voice AI agents",
    text: "A phone agent that answers calls, qualifies callers, and books appointments.",
    deliverables: [
      "Inbound call handling script and flow",
      "Appointment booking and call summaries",
      "Handover to a human when needed",
    ],
    tools: ["Retell", "n8n"],
  },
  {
    title: "APIs and backends",
    text: "Clean, documented services that hold your logic and talk to other systems.",
    deliverables: [
      "REST APIs with FastAPI",
      "Webhook and third-party integrations",
      "Clear API documentation",
    ],
    tools: ["Python", "FastAPI"],
  },
];

// Topics shown in the contact form dropdown.
export const contactTopics = [
  "AI agent or RAG project",
  "Workflow automation",
  "Voice AI agent",
  "Remote role or internship",
  "Something else",
];

// ------------------------------------------------------------
//  PROJECTS: to add one, copy the example block below, paste it
//  inside the array, and fill it in. Newest first looks best.
//  The filter tabs on the site build themselves from "category".
//
//  {
//    title: "Support Agent",
//    category: "AI & Automation",
//    subtitle: "Customer support triage agent",
//    summary: "One or two sentences on the problem it solves and the result.",
//    // Optional: shows a Trigger / Engine / Action row on the card.
//    flow: {
//      trigger: "Incoming support email",
//      engine: "LangGraph agent with a document lookup tool",
//      action: "Draft reply saved for review",
//    },
//    stack: ["Python", "FastAPI", "LangGraph"],
//    image: "",     // e.g. "/projects/support-agent.png" (file in /public/projects)
//    github: "https://github.com/your-username/support-agent",
//    demo: "",      // live link, or "" to hide the button
//    status: "Built", // optional small badge, or "" to hide
//  },
// ------------------------------------------------------------
export const projects = [];
