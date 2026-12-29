import type { Project } from "@/types";

/**
 * Unified project database merging:
 * 1. All existing portfolio website projects (preserving screenshots, GitHub links, and live Streamlit demos)
 * 2. All newly added CV projects
 */
export const PROJECTS: Project[] = [
  {
    slug: "mednexus-ai",
    name: "MedNexusAI",
    shortDescription:
      "Multi-agent orchestrated ecosystem for specialized ENT and Dermatology clinical consultation.",
    detailedDescription:
      "MedNexusAI is a modular, multi-agent orchestrated ecosystem designed for specialized ENT and Dermatology consultation workflows. It combines domain-constrained Retrieval-Augmented Generation (RAG) with multimodal vision-language reasoning and persistent conversational memory to deliver knowledge-grounded clinical decision support.",
    category: "Agentic AI / Medical AI / Multi-Agent Systems",
    technologies: [
      "LangGraph",
      "StateGraph",
      "Pinecone",
      "MedEmbed",
      "Moondream VLM",
      "Python",
      "RAG",
    ],
    keyFeatures: [
      "Domain-constrained Retrieval-Augmented Generation (RAG)",
      "Pinecone vector database with MedEmbed embeddings",
      "Moondream vision-language model integration",
      "LangGraph StateGraph multi-agent orchestration",
      "Persistent conversational memory",
      "Specialized ENT and Dermatology consultation workflows",
      "Knowledge-grounded AI responses",
    ],
    researchContribution:
      "Explores Agentic AI, Multi-Agent Systems, Medical AI, Multimodal AI, and Retrieval-Augmented Generation for modular clinical workflows.",
    screenshots: ["/images/posters/mednexus-ai.jpg"],
    status: "Active Research",
    featured: true,
    source: "cv",
  },
  {
    slug: "brain-tumor-detection",
    name: "Brain Tumor Detection Application",
    shortDescription:
      "Deep learning medical imaging application for classifying brain MRI scans into tumor categories.",
    detailedDescription:
      "A deep learning-based medical imaging application built to classify brain MRI scans as healthy or tumor-affected categories, providing prediction visualization to support medical image analysis workflows.",
    category: "Medical Imaging / Deep Learning",
    technologies: ["Python", "TensorFlow", "CNN", "Medical Imaging", "MRI"],
    keyFeatures: [
      "Brain MRI image classification",
      "Deep learning-based predictions",
      "Brain tumor category classification",
      "Prediction visualization",
    ],
    researchContribution:
      "Applies convolutional neural networks to MRI-based diagnostic decision support.",
    screenshots: ["/images/brain/1.png", "/images/brain/2.png", "/images/brain/3.png"],
    status: "Completed",
    featured: true,
    source: "both",
  },
  {
    slug: "explainable-skin-cancer-detection",
    name: "Explainable Skin Cancer Detection",
    shortDescription:
      "CNN-based skin lesion classification application integrating Grad-CAM heatmaps and Flask API.",
    detailedDescription:
      "A CNN-based skin lesion classification application that classifies lesions (benign vs. malignant) and integrates Grad-CAM heatmaps to visualize the spatial regions influencing model predictions, served through a Flask API.",
    category: "Medical AI / Explainable AI",
    technologies: ["Python", "TensorFlow", "CNN", "Grad-CAM", "Flask", "Dermoscopy"],
    keyFeatures: [
      "Skin lesion classification (benign vs. malignant)",
      "CNN-based diagnostic predictions",
      "Grad-CAM visual explanation heatmaps",
      "Flask REST API backend",
    ],
    researchContribution:
      "Demonstrates post-hoc visual explainability (Grad-CAM) in dermoscopic skin lesion classification.",
    screenshots: [
      "/images/skin/1.png",
      "/images/skin/2.png",
      "/images/skin/3.png",
      "/images/skin/4.png",
      "/images/skin/5.png",
      "/images/skin/6.png",
      "/images/skin/7.png",
      "/images/skin/8.png",
      "/images/skin/9.png",
      "/images/skin/10.png",
    ],
    githubUrl: "https://github.com/Salman7292/skin-Cancer-Detection-app",
    status: "Completed",
    featured: true,
    source: "both",
  },
  {
    slug: "all-diagnosis-xai-framework",
    name: "ALL Diagnosis Explainable Deep Learning Framework",
    shortDescription:
      "EfficientNet-B7 + XAI framework for Acute Lymphoblastic Leukemia diagnosis published in Scientific Reports.",
    detailedDescription:
      "Research implementation accompanying the Nature Scientific Reports publication, proposing an EfficientNet-B7 + Explainable AI framework (Grad-CAM, CAM, LIME, Integrated Gradients) evaluated across Taleqani Hospital and C-NMC-19 datasets.",
    category: "Medical AI / Explainable AI",
    technologies: ["Python", "EfficientNet-B7", "Grad-CAM", "CAM", "LIME", "Integrated Gradients"],
    keyFeatures: [
      "Multi-dataset evaluation (Taleqani Hospital, C-NMC-19)",
      "EfficientNet-B7 backbone balancing accuracy and inference speed",
      "Multi-method XAI comparison (Grad-CAM, CAM, LIME, Integrated Gradients)",
    ],
    researchContribution:
      "Published in Scientific Reports (DOI: 10.1038/s41598-025-97297-5), investigating the trade-off between computational efficiency and model transparency.",
    screenshots: ["/images/posters/all-diagnosis.jpg"],
    status: "Completed",
    featured: true,
    source: "existing",
  },
  {
    slug: "medical-dataset-preprocessing-tool",
    name: "Medical Dataset Preprocessing Automation Tool",
    shortDescription:
      "GUI-based application for cleaning, labeling, and augmenting medical imaging datasets.",
    detailedDescription:
      "A desktop/GUI-based data engineering tool designed to streamline cleaning, labeling, and data augmentation pipelines for medical imaging datasets prior to deep learning training.",
    category: "Data Science / Medical Imaging",
    technologies: ["Python", "OpenCV", "NumPy", "Pandas", "Data Augmentation"],
    keyFeatures: [
      "Automated medical dataset cleaning",
      "Structured labeling workflow",
      "Configurable image augmentation pipelines",
    ],
    screenshots: ["/images/posters/medical-preprocessing.jpg"],
    status: "Completed",
    featured: false,
    source: "cv",
  },
  {
    slug: "code-debugging-assistant",
    name: "Code Debugging Web App & Assistant",
    shortDescription:
      "Python-based debugging automation tool that detects code errors, suggests corrections, and enhances code quality.",
    detailedDescription:
      "An interactive Streamlit and Python-based debugging automation assistant designed to identify syntax and logical errors in code and machine learning workflows, suggest corrections, and improve overall code quality.",
    category: "Python / AI Automation",
    technologies: ["Python", "Streamlit", "LLM", "Code Analysis"],
    keyFeatures: [
      "Automated error detection in Python & ML workflows",
      "Actionable correction suggestions",
      "Interactive Streamlit web interface",
    ],
    screenshots: [
      "/images/codedbuging/11.png",
      "/images/codedbuging/12.png",
      "/images/codedbuging/13.png",
      "/images/codedbuging/14.png",
      "/images/codedbuging/15.png",
      "/images/codedbuging/16.png",
    ],
    liveDemoUrl: "https://code-debugging-app-salman.streamlit.app/",
    status: "Maintained",
    featured: false,
    source: "both",
  },
  {
    slug: "ecommerce-recommendation-engine",
    name: "E-commerce Recommendation Engine",
    shortDescription:
      "Hybrid filtering-based recommendation engine for personalized product recommendations.",
    detailedDescription:
      "A machine learning recommendation system combining collaborative and content-based hybrid filtering strategies to generate personalized product recommendations.",
    category: "Machine Learning / Recommendation Systems",
    technologies: ["Python", "Scikit-Learn", "Pandas", "NumPy", "Hybrid Filtering"],
    keyFeatures: [
      "Hybrid collaborative + content-based filtering",
      "Personalized product ranking",
      "Scalable similarity computation",
    ],
    screenshots: ["/images/posters/ecommerce-recommender.jpg"],
    status: "Completed",
    featured: false,
    source: "cv",
  },
  {
    slug: "digital-face-attendance-system",
    name: "Digital Face Attendance System",
    shortDescription:
      "Automated attendance system using face recognition and real-time computer vision detection.",
    detailedDescription:
      "A real-time computer vision application that automates attendance logging using face detection and facial recognition pipelines.",
    category: "Computer Vision",
    technologies: ["Python", "OpenCV", "Face Recognition", "Computer Vision"],
    keyFeatures: [
      "Real-time face detection",
      "Automated identity matching and attendance logging",
      "OpenCV video stream processing",
    ],
    screenshots: ["/images/posters/face-attendance.jpg"],
    status: "Completed",
    featured: false,
    source: "cv",
  },
  {
    slug: "ai-rd-research-assistant",
    name: "AI & R&D Research Assistant",
    shortDescription:
      "Flask + LangChain research assistant for academic exploration and literature summarization.",
    detailedDescription:
      "An AI-powered research and development assistant built with Flask and LangChain to accelerate research exploration, document querying, and technical summarization.",
    category: "Generative AI / LLM Systems",
    technologies: ["Python", "Flask", "LangChain", "LLMs"],
    keyFeatures: [
      "Automated research exploration and summarization",
      "LangChain-powered prompt and retrieval chains",
      "Flask web interface",
    ],
    screenshots: ["/images/rnd/1.png", "/images/rnd/2.png", "/images/rnd/3.png"],
    githubUrl: "https://github.com/Salman7292/AI-and-R-D-Research-Assistant-project",
    status: "Completed",
    featured: false,
    source: "existing",
  },
  {
    slug: "cisnr-chatbot",
    name: "CISNR Chatbot",
    shortDescription:
      "Gemini + Pinecone RAG chatbot built for Centre of Intelligent System Network Research knowledge retrieval.",
    detailedDescription:
      "An organizational Retrieval-Augmented Generation (RAG) chatbot powered by Google Gemini and Pinecone vector search for answering queries over CISNR research documents.",
    category: "Retrieval-Augmented Generation (RAG)",
    technologies: ["Python", "Gemini API", "Pinecone", "RAG", "Embeddings"],
    keyFeatures: [
      "Semantic vector search with Pinecone",
      "Knowledge-grounded responses using Gemini",
      "Domain-specific organizational Q&A",
    ],
    screenshots: ["/images/chatbot/1.png", "/images/chatbot/2.png", "/images/chatbot/3.png"],
    githubUrl:
      "https://github.com/Salman7292/CISNR-Centre-of-Intelligent-System-Network-Research-Chatbot",
    status: "Completed",
    featured: false,
    source: "existing",
  },
  {
    slug: "generative-ai-quiz-generator",
    name: "Generative AI Quiz Generator",
    shortDescription:
      "LLM-powered quiz and exam generator that automatically creates structured assessments.",
    detailedDescription:
      "A Generative AI application that automatically creates quizzes and exams from user-supplied topics or documents.",
    category: "Generative AI / EdTech",
    technologies: ["Python", "Generative AI", "LLMs", "Prompt Engineering"],
    keyFeatures: [
      "Automated quiz and exam generation",
      "Customizable topic and difficulty prompting",
    ],
    screenshots: ["/images/quizgen/1.png"],
    githubUrl: "https://github.com/Salman7292/Ai-quiz-Generator-using-Generative-AI-",
    status: "Completed",
    featured: false,
    source: "existing",
  },
  {
    slug: "quiz-genius-web-app",
    name: "Quiz Genius Web App",
    shortDescription:
      "Interactive LLM web application that creates dynamic quizzes and provides instant feedback.",
    detailedDescription:
      "An interactive web application originally featured in the portfolio that generates dynamic quizzes based on user input and provides immediate scoring and feedback.",
    category: "LLM Web App",
    technologies: ["Python", "Streamlit", "LLMs", "HTML/CSS"],
    keyFeatures: [
      "Dynamic quiz generation from user input",
      "Instant feedback and scoring",
      "Interactive web UI",
    ],
    screenshots: [
      "/images/quiz app/1.png",
      "/images/quiz app/2.png",
      "/images/quiz app/3.png",
      "/images/quiz app/4.png",
    ],
    status: "Completed",
    featured: false,
    source: "existing",
  },
  {
    slug: "data-insight-predictor",
    name: "Data Insight Predictor Web App",
    shortDescription:
      "Interactive ML app that preprocesses datasets and applies classification and regression models.",
    detailedDescription:
      "A Streamlit web application for automated dataset preprocessing, exploratory inspection, and applying classification and regression models to generate predictive insights.",
    category: "Data Science / Machine Learning",
    technologies: ["Python", "Streamlit", "Scikit-Learn", "Pandas", "NumPy"],
    keyFeatures: [
      "Automated dataset preprocessing",
      "Classification and regression model pipelines",
      "Interactive Streamlit deployment",
    ],
    screenshots: [
      "/images/data insight/5.png",
      "/images/data insight/6.png",
      "/images/data insight/7.png",
      "/images/data insight/8.png",
      "/images/data insight/9.png",
      "/images/data insight/10.png",
    ],
    liveDemoUrl: "https://data-insights-predictor.streamlit.app/",
    status: "Maintained",
    featured: false,
    source: "existing",
  },
  {
    slug: "house-price-predictor",
    name: "House Price Predictor Web App",
    shortDescription:
      "Regression-based real estate valuation web app deployed with Streamlit.",
    detailedDescription:
      "A machine learning web application utilizing advanced regression models to predict house prices from property attributes, complete with custom Streamlit UI elements.",
    category: "Machine Learning / Regression",
    technologies: ["Python", "Streamlit", "Scikit-Learn", "Regression", "HTML/CSS"],
    keyFeatures: [
      "Regression-based house price prediction",
      "Custom HTML/CSS UI components in Streamlit",
      "Live interactive inference",
    ],
    screenshots: [
      "/images/House/17.png",
      "/images/House/18.png",
      "/images/House/19.png",
      "/images/House/20.png",
    ],
    liveDemoUrl: "https://house-price-predication-vq5iysamdpsntsnnbh4wmk.streamlit.app/",
    status: "Maintained",
    featured: false,
    source: "existing",
  },
  {
    slug: "face-mask-detection-app",
    name: "Face Mask Detection Web App",
    shortDescription:
      "Computer vision web app identifying whether individuals are wearing face masks.",
    detailedDescription:
      "An image analysis web application deployed on Streamlit that detects whether individuals in uploaded images are wearing face masks.",
    category: "Computer Vision",
    technologies: ["Python", "OpenCV", "Deep Learning", "Streamlit"],
    keyFeatures: [
      "Automated face mask classification",
      "Image upload and real-time inference",
    ],
    screenshots: ["/images/posters/face-mask.svg"],
    liveDemoUrl: "https://face-mask-detection-app-salman.streamlit.app/",
    status: "Maintained",
    featured: false,
    source: "existing",
  },
  {
    slug: "movies-recommendation-app",
    name: "Movies Recommendation Web App",
    shortDescription:
      "Content-based movie recommendation system deployed on Streamlit.",
    detailedDescription:
      "A recommendation web application that suggests movies based on user preferences and viewing history.",
    category: "Machine Learning / Recommendation Systems",
    technologies: ["Python", "Scikit-Learn", "Pandas", "Streamlit"],
    keyFeatures: [
      "Personalized movie recommendations",
      "Interactive Streamlit interface",
    ],
    screenshots: ["/images/posters/movies-recommender.jpg"],
    liveDemoUrl: "https://movies-recommendation-system-salman.streamlit.app/",
    status: "Maintained",
    featured: false,
    source: "existing",
  },
  {
    slug: "dashboard-pro-eda",
    name: "Dashboard Pro for EDA",
    shortDescription:
      "Interactive Exploratory Data Analysis platform with customizable visualization tools.",
    detailedDescription:
      "An interactive Streamlit platform for Exploratory Data Analysis (EDA) offering summary statistics, distribution plots, and correlation visualizations.",
    category: "Data Analysis / Visualization",
    technologies: ["Python", "Streamlit", "Pandas", "Data Visualization"],
    keyFeatures: [
      "Interactive EDA charts and summary statistics",
      "CSV dataset upload and profiling",
    ],
    screenshots: ["/images/posters/dashboard-eda.jpg"],
    liveDemoUrl: "https://dashboard-pro-salman-malik.streamlit.app/",
    status: "Maintained",
    featured: false,
    source: "existing",
  },
];
