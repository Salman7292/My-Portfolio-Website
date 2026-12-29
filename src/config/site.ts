import type { SkillGroupItem } from "@/types";

export const SITE_CONFIG = {
  name: "Muhammad Salman",
  shortName: "M. Salman",
  title: "AI Researcher | Explainable AI (XAI) Specialist",
  roleLine:
    "Muhammad Salman — AI Researcher | Explainable AI (XAI) | Trustworthy AI | Medical AI | Agentic AI",
  tagline:
    "Building transparent, reliable AI systems for medical imaging and multi-agent workflows.",
  heroDescription:
    "AI Researcher & Software Engineer focusing on Explainable AI (XAI), Causal Reasoning, Mechanistic Interpretability, and Medical AI.",
  biography: [
    "I am Muhammad Salman, an AI Researcher and Software Engineer with a Bachelor's degree in Software Engineering from the University of Malakand, Pakistan, where I graduated as a Gold Medallist.",
    "My research interests span Explainable Artificial Intelligence (XAI), Trustworthy AI, Causal Reasoning, Deep Learning, Medical Imaging, Mechanistic Interpretability, and Agentic AI.",
    "My research focuses on developing intelligent systems that go beyond predictive accuracy by emphasizing transparency, interpretability, reliability, and computational efficiency. I am particularly interested in understanding how deep learning models make decisions, evaluating the trustworthiness of AI-generated explanations, and developing robust AI methodologies for real-world applications.",
    "My work explores the intersection of explainable machine learning, medical image analysis, multi-agent intelligence, and large language models. I am also interested in integrating causal reasoning, uncertainty estimation, and rigorous evaluation methodologies to improve the reliability of AI systems.",
    "Through research and practical implementation, I aim to contribute to the development of transparent, efficient, and trustworthy artificial intelligence systems, particularly in healthcare and other high-impact domains.",
  ],
  email: "salmanuom04@gmail.com",
  phone: "+92-3165806974",
  location: "Peshawar, Pakistan",
  affiliation: "City University of Science and Information Technology (CUSIT), Peshawar",
  almaMater: "University of Malakand, Pakistan",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://muhammadsalman.dev",
  profileImage: "/images/profile/professional-headshot.png",
  secondaryProfileImage: "/images/profile/professional-headshot.png",
  ogImage: "/images/hero-bg1.png",
  cv: "/documents/Muhammad_Salman.pdf",
  social: {
    github: "https://github.com/Salman7292",
    linkedin: "https://www.linkedin.com/in/muhammad-salman-036b27284/",
    kaggle: "https://www.kaggle.com/salmankey",
    googleScholar: "",
    orcid: "",
    researchGate: "",
  },
  languages: [
    { name: "English", level: "Fluent" },
    { name: "Urdu", level: "Fluent" },
    { name: "Pashto", level: "Native" },
  ],
  keywords: [
    "Muhammad Salman",
    "AI Researcher",
    "Explainable AI",
    "XAI",
    "Trustworthy AI",
    "Medical AI",
    "Causal Reasoning",
    "Mechanistic Interpretability",
    "Agentic AI",
    "Multi-Agent Systems",
    "University of Malakand",
    "CUSIT Peshawar",
  ],
};

export const SKILLS_DATABASE: SkillGroupItem[] = [
  {
    category: "Programming & Development",
    skills: ["Python", "Flask", "Streamlit", "API Development", "REST API Integration"],
  },
  {
    category: "Deep Learning Frameworks",
    skills: ["TensorFlow", "PyTorch"],
  },
  {
    category: "AI Frameworks",
    skills: ["LangChain", "LangGraph"],
  },
  {
    category: "AI Architectures",
    skills: [
      "Convolutional Neural Networks",
      "Attention Models",
      "Prototype Networks",
      "Vision-Language Models",
    ],
  },
  {
    category: "Agentic & LLM Systems",
    skills: [
      "Agentic AI",
      "Multi-Agent Systems",
      "StateGraph Orchestration",
      "Retrieval-Augmented Generation",
      "Pinecone Vector Database",
    ],
  },
  {
    category: "Medical Imaging",
    skills: ["Ultrasound", "MRI", "Dermoscopy"],
  },
  {
    category: "Data Science & Development Tools",
    skills: ["Git", "GitHub", "Jupyter Notebook", "Visual Studio Code", "NumPy", "Pandas", "OpenCV"],
  },
  {
    category: "Mathematical & Statistical Foundations",
    skills: [
      "Probability and Statistics",
      "Linear Algebra and Optimization",
      "Information Theory",
      "Game-Theoretic Valuation",
      "Uncertainty Estimation",
      "Hypothesis Testing",
      "Experimental Design",
      "Causal Inference",
    ],
  },
];
