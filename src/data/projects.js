// src/data/projects.js
/**
 * @typedef {Object} ProjectItem
 * @property {string} id
 * @property {string} title
 * @property {string} summary
 * @property {string} problem
 * @property {string[]} stack
 * @property {{ github?: string, demo?: string, writeup?: string }} links
 * @property {boolean} [featured]
 */

/** @type {ProjectItem[]} */
export const projects = [
  {
    id: "offer-reco",
    title: "Hospitality Offer Recommendation AI",
    summary: "TODO",
    problem: "TODO",
    stack: ["Python", "Machine Learning", "Azure"],
    links: { github: "", demo: "", writeup: "" },
    featured: true,
  },
  {
    id: "multi-agent",
    title: "Hospitality Multi-Agent System",
    summary: "TODO",
    problem: "TODO",
    stack: ["Python", "LangChain", "Ollama"],
    links: { github: "", demo: "", writeup: "" },
    featured: true,
  },
  {
    id: "rag-apps",
    title: "RAG Applications",
    summary: "TODO",
    problem: "TODO",
    stack: ["LangChain", "ChromaDB", "Ollama", "Streamlit"],
    links: { github: "", demo: "", writeup: "" },
    featured: false,
  },
  {
    id: "llm-business",
    title: "LLM-Powered Business Solutions",
    summary: "TODO",
    problem: "TODO",
    stack: ["Generative AI", "Python", "Azure"],
    links: { github: "", demo: "", writeup: "" },
    featured: false,
  },
];