// src/data/skills.js
/**
 * @typedef {Object} SkillGroup
 * @property {string} id
 * @property {string} title
 * @property {string[]} items
 */

/** @type {SkillGroup[]} */
export const skillGroups = [
  { id: "core", title: "Core", items: ["Python", "Data Science", "Machine Learning"] },
  {
    id: "genai",
    title: "GenAI & LLM",
    items: ["Generative AI", "LangChain", "Ollama", "ChromaDB"],
  },
  { id: "data", title: "Data & Analytics", items: ["SQL", "Power BI"] },
  { id: "cloud", title: "Cloud & Apps", items: ["Azure", "Streamlit"] },
];