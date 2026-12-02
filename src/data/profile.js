// src/data/profile.js
/**
 * @typedef {Object} ProfileData
 * @property {string} name
 * @property {string} title
 * @property {string} tagline
 * @property {string[]} bio
 * @property {{ label: string, value: string }[]} stats
 * @property {string[]} heroTags
 * @property {string} location
 * @property {string} email
 * @property {{ linkedin: string, github: string, resume: string }} links
 * @property {string} siteUrl
 */

/** @type {ProfileData} */
export const profile = {
  name: "Gowtham Chowdry",
  title: "Principal Data Scientist",
  tagline:
    "I build production-grade AI, ML and Generative AI systems for real business problems.",
  bio: [
    "Principal Data Scientist with experience in Artificial Intelligence, Machine Learning, Data Engineering, Advanced Analytics, and Generative AI solutions. Experienced in building enterprise-scale AI systems and data-driven products that support business decision making.",
    "My recent focus includes Hospitality AI solutions, Multi-Agent Systems, Retrieval-Augmented Generation (RAG), and Large Language Model applications. I enjoy designing practical AI systems that solve real business problems and improve operational efficiency.",
  ],
  stats: [
    { label: "Years of experience", value: "TODO" },
    { label: "Focus", value: "GenAI & Multi-Agent Systems" },
    { label: "Domain", value: "Hospitality AI" },
  ],
  heroTags: ["Python", "LangChain", "Ollama", "ChromaDB", "Azure"],
  location: "TODO",
  email: "TODO",
  links: {
    linkedin: "TODO",
    github: "TODO",
    resume: "/Gowtham_Chowdry_Resume.pdf",
  },
  siteUrl: "TODO",
};