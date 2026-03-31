export const personalInfo = {
  name: "Moin Khan",
  title: "Full Stack Developer & ML Engineer",
  location: "New Delhi, India",
  email: "moin46761@gmail.com",
  phone: "+91-9653084366",
  github: "https://github.com/Moinkhan15-03-2004",   // 👈 Replace with your actual GitHub URL
  kaggle: "https://www.kaggle.com/moinkhansanu/competitions",   // 👈 Replace with your actual Kaggle URL
  bio: "I'm a Computer Science undergrad at Bundelkhand University (graduating Jun 2026) with hands-on internship experience in both backend and frontend engineering.",
  bio2: "I combine software development with machine learning to build products that are functional and intelligent. Open to remote and hybrid opportunities.",
};

export const skills = [
  { icon: "⚡", category: "Languages",       items: ["JavaScript", "Python", "C", "C++"] },
  { icon: "🎨", category: "Frontend",        items: ["React.js", "HTML", "CSS", "Tailwind CSS"] },
  { icon: "🔧", category: "Backend",         items: ["Node.js", "Express.js", "REST APIs", "JWT Auth"] },
  { icon: "🗄️", category: "Databases",       items: ["MongoDB", "MySQL", "MVC"] },
  { icon: "🤖", category: "Machine Learning", items: ["NumPy", "Pandas", "Scikit-learn"] },
  { icon: "🧠", category: "Deep Learning",   items: ["ANN", "CNN", "RNN", "Transformers", "Transfer Learning"] },
  { icon: "🛠️", category: "Tools",           items: ["Git", "GitHub", "Postman", "Vercel"] },
];

export const marqueeItems = [
  "JavaScript", "Python", "React.js", "Node.js", "Express.js",
  "MongoDB", "MySQL", "Tailwind CSS", "NumPy", "Pandas",
  "Scikit-learn", "CNN", "Transformers", "Git", "Vercel",
  "TypeScript", "REST APIs", "JWT", "C++", "Deep Learning",
];

export const experience = [
  {
    id: "01",
    role: "Backend Developer Intern",
    company: "Zoro Innovations",
    period: "Jul 2025 – Aug 2025",
    type: "On-site",
    points: [
      "Developed backend APIs using Node.js and MongoDB.",
      "Implemented business logic and optimized database queries.",
    ],
  },
  {
    id: "02",
    role: "Frontend Developer Intern",
    company: "BluOryn Technologies",
    period: "Dec 2024 – Mar 2025",
    type: "Remote",
    points: [
      "Built reusable React components and integrated REST APIs.",
      "Improved UI responsiveness and application structure.",
    ],
  },
];

export const projects = [
  {
    id: "01",
    name: "Wanderlust",
    subtitle: "MERN Application",
    desc: "Full-stack travel listing platform with JWT authentication, RESTful APIs, and optimized MongoDB operations.",
    stack: ["MongoDB", "Express.js", "React", "Node.js", "JWT"],
    github: "https://github.com",  // 👈 Replace with actual repo link
    live: null,
    color: "#5eead4",
    gradient: "linear-gradient(135deg,#0f2027,#203a43,#2c5364)",
    emoji: "🏕️",
  },
  {
    id: "02",
    name: "BackendProject",
    subtitle: "Node.js API System",
    desc: "Modular backend architecture with CRUD APIs, structured routing, and middleware-based request handling.",
    stack: ["Node.js", "Express.js", "REST API", "MVC"],
    github: "https://github.com",  // 👈 Replace with actual repo link
    live: null,
    color: "#818cf8",
    gradient: "linear-gradient(135deg,#1a1a2e,#16213e,#0f3460)",
    emoji: "⚙️",
  },
  {
    id: "03",
    name: "ML Projects",
    subtitle: "Machine Learning",
    desc: "Sentiment Analysis, Image Classification and prediction models with full preprocessing, training, and evaluation pipelines.",
    stack: ["Python", "Scikit-learn", "CNN", "NLP", "Pandas"],
    github: "https://github.com",  // 👈 Replace with actual repo link
    live: null,
    color: "#f472b6",
    gradient: "linear-gradient(135deg,#0d0d0d,#1a0533,#220044)",
    emoji: "🤖",
  },
  {
    id: "04",
    name: "AgencyAI",
    subtitle: "SaaS Landing Page",
    desc: "Responsive React SaaS landing page with modern UI components, deployed on Vercel.",
    stack: ["React", "Tailwind CSS", "Vercel"],
    github: "https://github.com",  // 👈 Replace with actual repo link
    live: "https://vercel.app",    // 👈 Replace with actual live URL
    color: "#fbbf24",
    gradient: "linear-gradient(135deg,#0f0c29,#302b63,#24243e)",
    emoji: "🚀",
  },
];

export const certifications = [
  { icon: "🏆", name: "Decode DSA with C++",            org: "Physics Wallah" },
  { icon: "📊", name: "Data Analytics Job Simulation",  org: "Deloitte × Forage" },
  { icon: "🌐", name: "WEN Bootcamp 3.0",               org: "Wadhwani Foundation" },
  { icon: "🇮🇳", name: "Smart India Hackathon 2023",    org: "Team Lead" },
];

export const stats = [
  { num: "200+", label: "DSA Problems Solved" },
  { num: "4+",   label: "Projects Shipped" },
  { num: "2",    label: "Internships" },
  { num: "2026", label: "Graduation Year" },
];
