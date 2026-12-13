export type Skill = {
  name: string;
  verified: boolean; // only verified skills render (owner-confirmed)
};

export type SkillCategory = {
  category: string;
  items: Skill[];
};

const verified = (names: string[]): Skill[] =>
  names.map((name) => ({ name, verified: true }));

export const skills: SkillCategory[] = [
  {
    category: "Languages",
    items: verified(["Python", "C", "C++"]),
  },
  {
    category: "Backend & Data",
    items: verified([
      "Django",
      "Flask",
      "Streamlit",
      "REST APIs",
      "PostgreSQL",
      "MySQL",
      "SQLite",
    ]),
  },
  {
    category: "Machine Learning",
    items: verified([
      "CNN",
      "Deep Learning",
      "Scikit-learn",
      "NumPy",
      "Pandas",
      "Matplotlib",
      "Mel Spectrograms",
    ]),
  },
  {
    category: "LLM & Agents",
    items: verified([
      "LangChain",
      "LangGraph",
      "RAG",
      "AI Agents",
      "LangSmith",
      "n8n",
    ]),
  },
  {
    category: "MLOps & LLMOps",
    items: verified(["MLOps", "LLMOps"]),
  },
  {
    category: "Dev Tools",
    items: verified(["Git", "GitHub", "Docker", "Linux"]),
  },
];
