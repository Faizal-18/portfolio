import { Award, BookOpen, Briefcase, Code, Github, Linkedin, Mail, MapPin, Phone, Rocket, Shield, Star } from 'lucide-react';

export const data = {
  hero: {
    name: "MOHAMEDH FAIZAL",
    contact: [
      {
        label: "mohamedhfaizal47@gmail.com",
        href: "mailto:mohamedhfaizal47@gmail.com",
        icon: Mail,
      },
      {
        label: "+91 95243 37764",
        href: "tel:+919524337764",
        icon: Phone,
      },
      {
        label: "Madurai, Tamil Nadu, India",
        href: "#",
        icon: MapPin,
      },
      {
        label: "linkedin.com/in/mohamedh-faizal-382357322",
        href: "https://linkedin.com/in/mohamedh-faizal-382357322",
        icon: Linkedin,
      },
      {
        label: "github.com/Faizal-18",
        href: "https://github.com/Faizal-18",
        icon: Github,
      },
    ],
  },
  profile: {
    title: "Profile",
    icon: Code,
    description: "Data Science undergraduate skilled in translating raw data into actionable business insights through statistical modeling, visualization, and automation. Experienced in end-to-end analytics — from data cleaning (Python, SQL) to dashboard deployment (Power BI, Excel). Demonstrated ability to identify trends that inform strategic decision-making.",
  },
  skills: {
    title: "Technical Skills",
    icon: Code,
    categories: [
      {
        name: "Programming & Data Analysis",
        items: ["Python", "SQL", "R"],
      },
      {
        name: "Libraries",
        items: ["Pandas", "NumPy", "Scikit-learn", "Matplotlib", "spaCy", "Hugging Face Transformers"],
      },
      {
        name: "Frameworks",
        items: ["TensorFlow (Keras API)", "PyTorch (basic NN)", "Flask"],
      },
      {
        name: "Visualization & BI Tools",
        items: ["Power BI", "Tableau", "Microsoft Excel"],
      },
      {
        name: "Databases & Cloud",
        items: ["MySQL", "SQLite", "MongoDB", "AWS"],
      },
      {
        name: "Tools",
        items: ["Git", "Docker", "n8n", "VS Code"],
      },
    ],
  },
  projects: {
    title: "Technical Projects",
    icon: Rocket,
    items: [
      {
        title: "Sentiment Analyzer Integrated Survey Agent",
        description: [
          "Developed an automated emotion-analysis survey system integrating XLNet (56.8% test accuracy on GoEmotions) with a FastAPI backend and Streamlit dashboard.",
          "Automated data collection via n8n workflows and visualized aggregate emotion trends for 200+ anonymized responses."
        ],
      },
      {
        title: "SpaceBook — Venue Listing and Booking Platform",
        description: [
          "Developed Flask-MySQL booking system enabling 30+ real-time venue listings with feedback tracking.",
          "Improved booking flow efficiency and integrated session-based validation."
        ],
      },
      {
        title: "Healthcare Data Analysis",
        description: [
          "Conducted exploratory and predictive analysis on 55K+ healthcare records using Pandas, Matplotlib, and Scikit-learn.",
          "Presented key findings using visual dashboards for non-technical audiences."
        ],
      },
    ],
  },
  experience: {
    title: "Experience",
    icon: Briefcase,
    items: [
      {
        role: "Web Designing Intern",
        company: "V7Lancers",
        period: "May 2025 – Jun 2025",
        location: "Remote",
        description: [
          "Developed frontend components using HTML, CSS, and JavaScript to enhance client website UX.",
          "Collaborated with the project team to translate client requirements and design mockups into functional, pixel-perfect web features.",
          "Ensured all new components were fully responsive across desktop and mobile devices and optimized code for faster page load speeds.",
          "Reduced website load time by 25% through optimized CSS and JS minification."
        ],
      },
    ],
  },
  education: {
    title: "Education",
    icon: BookOpen,
    items: [
      {
        institution: "Manikam Ramaswami College of Arts and Science",
        degree: "B. Sc. Computer Science (Data Science and Analytics)",
        period: "June 2023 – May 2026",
        location: "Madurai, Tamil Nadu",
        detail: "Expected CGPA: 8.5 / 10",
      },
    ],
  },
  certifications: {
    title: "Certifications",
    icon: Shield,
    items: [
      "Programming & Data Science: Python for Data Science (NPTEL-IIT Madras), C & Assembly NPTEL-(IIT Madras)",
      "Analytics & Cloud: Power BI and Azure AI Fundamentals (Microsoft), OCI AI Foundations (Oracle), DBMS (NPTEL-IIT Kharagpur)",
    ],
  },
  achievements: {
    title: "Achievements",
    icon: Award,
    items: [
      "3rd Place among 50+ teams – Game-a-thon, SRM University, Chennai – Led the team in a game development contest.",
      "5th Place among 20+ teams – Datathon, Thiagarajar School of Management – Led data analysis and model interpretation.",
      "Best Collaborative Team Lead – TechThrone 2k25 Hackathon – Won internship offer.",
    ],
  },
};

export type DataType = typeof data;
