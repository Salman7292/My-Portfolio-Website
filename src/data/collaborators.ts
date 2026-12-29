import type { CollaboratorItem, InstitutionItem } from "@/types";

export const COLLABORATORS: CollaboratorItem[] = [
  {
    name: "Dost Muhammad",
    designation: "Researcher",
    institutionName: "University of Galway — CRT-AI & ADAPT Research Centres",
    institutionShort: "University of Galway",
    logoPath: "/images/institutions/galway.png",
    affiliation:
      "CRT-AI and ADAPT Research Centres, School of Computer Science, University of Galway, Ireland",
    email: "d.muhammad1@universityofgalway.ie",
    relationship: "Academic Reference & Research Collaborator",
    researchAlignment: [
      "Explainable Artificial Intelligence (XAI)",
      "Mechanistic Interpretability",
      "Trustworthy Biomedical Vision",
      "Medical Imaging",
    ],
  },
  {
    name: "Dr. Khalil Ullah",
    designation: "Assistant Professor",
    institutionName: "University of Malakand",
    institutionShort: "UoM",
    logoPath: "/images/institutions/uom.jpeg",
    affiliation: "Department of Software Engineering, University of Malakand, Pakistan",
    email: "khalil.ullah@uom.edu.pk",
    relationship: "Academic Reference & Research Collaborator",
    researchAlignment: [
      "Software Engineering",
      "Clinical AI Workflows",
      "Applied Machine Learning",
    ],
  },
];

export const AFFILIATED_INSTITUTIONS: InstitutionItem[] = [
  {
    name: "City University of Science and Information Technology (CUSIT)",
    shortName: "CUSIT Peshawar",
    role: "Lab Engineer (Computer Science)",
    location: "Peshawar, Pakistan",
    logoPath: "/images/institutions/cusit.png",
  },
  {
    name: "National Center of Artificial Intelligence (NCAI), UET Peshawar",
    shortName: "NCAI UET Peshawar",
    role: "Computer Vision & Data Analysis Intern",
    location: "Peshawar, Pakistan",
    logoPath: "/images/institutions/ncai.png",
  },
  {
    name: "University of Galway — CRT-AI & ADAPT Centres",
    shortName: "University of Galway",
    role: "Research Collaboration",
    location: "Galway, Ireland",
    logoPath: "/images/institutions/galway.png",
  },
  {
    name: "University of Malakand",
    shortName: "UoM",
    role: "B.S. Software Engineering (Gold Medallist)",
    location: "Chakdara, Pakistan",
    logoPath: "/images/institutions/uom.jpeg",
  },
];
