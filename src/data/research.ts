import type { MethodologyCategory, ResearchArea } from "@/types";

export const RESEARCH_OVERVIEW = [
  "My research focuses on advancing explainable, trustworthy, and intelligent artificial intelligence systems. I am particularly interested in understanding how AI models make decisions, how their explanations can be evaluated, and how causal reasoning and uncertainty estimation can improve the reliability of machine learning systems.",
  "My work explores medical imaging, deep learning, agentic AI, multi-agent systems, and mechanistic interpretability, with a particular interest in healthcare applications and other high-impact domains.",
];

export const RESEARCH_AREAS: ResearchArea[] = [
  {
    id: "xai",
    title: "Explainable Artificial Intelligence (XAI)",
    iconName: "Eye",
    description:
      "Researching methods that make artificial intelligence systems more transparent, interpretable, and understandable.",
    directions: [
      "Model interpretability and explainability",
      "Post-hoc and inherently interpretable models",
      "Visual explanations for deep learning models",
      "Feature attribution and importance analysis",
      "Attention-based explanation methods",
      "Prototype-based explainability",
      "Explanation evaluation and reliability",
      "Human-understandable AI decision-making",
    ],
  },
  {
    id: "trustworthy-ai",
    title: "Trustworthy Artificial Intelligence",
    iconName: "ShieldCheck",
    description:
      "Developing AI systems that produce reliable, consistent, robust, and understandable predictions.",
    directions: [
      "Trustworthy machine learning",
      "Model robustness and reliability",
      "Explanation consistency",
      "Uncertainty quantification",
      "Model calibration",
      "Bias and fairness evaluation",
      "Reliability of AI-based medical predictions",
      "Explainability-aware model evaluation",
    ],
  },
  {
    id: "causal-reasoning",
    title: "Causal Reasoning and Causal Inference",
    iconName: "GitBranch",
    description:
      "Exploring causal reasoning techniques to understand relationships between variables and improve AI decision-making.",
    directions: [
      "Causal inference",
      "Causal representation learning",
      "Structural causal models",
      "Counterfactual reasoning",
      "Causal feature attribution",
      "Causal discovery",
      "Causality in deep learning",
      "Causal reasoning for trustworthy AI",
    ],
  },
  {
    id: "medical-imaging",
    title: "Medical Imaging and Healthcare AI",
    iconName: "HeartPulse",
    description:
      "Applying artificial intelligence and deep learning to medical image analysis and healthcare-oriented decision-support applications.",
    modalities: [
      "Magnetic Resonance Imaging (MRI)",
      "Ultrasound Imaging",
      "Dermoscopy",
    ],
    directions: [
      "Medical image classification",
      "Medical image segmentation",
      "Brain tumor detection",
      "Skin lesion classification",
      "Explainable medical image analysis",
      "Attention-based medical image interpretation",
      "Prototype-based medical diagnosis",
      "Trustworthy AI for clinical applications",
    ],
  },
  {
    id: "mechanistic-interpretability",
    title: "Mechanistic Interpretability",
    iconName: "Cpu",
    description:
      "Investigating the internal mechanisms of neural networks and large language models to understand how they represent and process information.",
    directions: [
      "Neural network internal representations",
      "Feature and neuron analysis",
      "Circuit-level interpretability",
      "Transformer interpretability",
      "Mechanistic analysis of large language models",
      "Internal representation analysis",
      "Understanding model computation and information flow",
    ],
  },
  {
    id: "agentic-ai",
    title: "Agentic AI and Multi-Agent Systems",
    iconName: "Network",
    description:
      "Researching autonomous AI agents capable of coordinating, reasoning, and performing specialized tasks.",
    directions: [
      "Multi-agent architectures",
      "Agentic workflow orchestration",
      "Specialized AI agents",
      "Collaborative agent systems",
      "State-based agent orchestration",
      "Tool-using AI agents",
      "Agentic medical AI",
      "Evaluation of multi-agent systems",
    ],
  },
  {
    id: "rag",
    title: "Retrieval-Augmented Generation (RAG)",
    iconName: "Database",
    description:
      "Developing knowledge-grounded language model applications that retrieve relevant information before generating responses.",
    directions: [
      "Retrieval-Augmented Generation",
      "Semantic search and vector databases",
      "Domain-specific knowledge retrieval",
      "Embedding models",
      "Retrieval evaluation",
      "Context relevance and ranking",
      "Reducing hallucinations in LLM applications",
      "Multimodal RAG",
    ],
  },
  {
    id: "deep-learning-cv",
    title: "Deep Learning and Computer Vision",
    iconName: "Scan",
    description:
      "Exploring neural network architectures and computer vision techniques for intelligent image and video analysis.",
    directions: [
      "Convolutional Neural Networks",
      "Attention-based architectures",
      "Prototype Networks",
      "Image classification",
      "Object detection",
      "Image segmentation",
      "Transfer learning",
      "Deep learning optimization",
    ],
  },
];

export const RESEARCH_METHODOLOGIES: MethodologyCategory[] = [
  {
    title: "Mathematical Foundations",
    items: [
      "Linear Algebra",
      "Probability and Statistics",
      "Optimization",
      "Information Theory",
      "Game-Theoretic Valuation",
    ],
  },
  {
    title: "Statistical & Experimental Methods",
    items: [
      "Hypothesis Testing",
      "Experimental Design",
      "Uncertainty Estimation",
      "Model Evaluation",
      "Performance Analysis",
      "Statistical Validation",
    ],
  },
  {
    title: "Advanced Research Methodologies",
    items: [
      "Causal Inference",
      "Explainability Evaluation",
      "Model Interpretability Analysis",
      "Trustworthiness Assessment",
      "Computational Efficiency Analysis",
    ],
  },
];

export const FUTURE_RESEARCH_DIRECTIONS: string[] = [
  "Explainable Agentic AI",
  "Trustworthy Medical AI",
  "Causal Explainability",
  "Mechanistic Interpretability",
  "Efficient Explainable AI",
  "Multimodal Medical AI",
  "Evaluation of AI Trustworthiness",
];

export const COLLABORATION_INTERESTS: string[] = [
  "Explainable and Trustworthy Artificial Intelligence",
  "Medical Imaging and Healthcare AI",
  "Agentic AI and Multi-Agent Systems",
  "Causal Reasoning and Mechanistic Interpretability",
  "Deep Learning and Computer Vision",
  "Large Language Models and Retrieval-Augmented Generation",
  "Reliable and Efficient AI Systems",
];
