export const profile = {
  name: "Samwel Omolo",
  fullName: "Samwel Kasamani Omolo",
  roles: ["IT Graduate", "Full-Stack Developer", "Problem Solver", "Tech Enthusiast"],
  tagline:
    "I build fast, modern web experiences with Next.js, React and TypeScript, and I love turning ideas into working products.",
  about:
    "I'm a recent Information Technology graduate passionate about software development, cloud and cybersecurity. I enjoy learning new tools, building real projects and collaborating with teams to solve practical problems.",
  location: "Kaimosi, Vihiga County",
  email: "you@example.com",
  github: "https://github.com/yourusername",
  linkedin: "https://linkedin.com/in/yourusername",
  whatsapp: "https://wa.me/254700000000",
  cv: "/cv.pdf", // put your CV in the /public folder as cv.pdf
};

export const stats = [
  { label: "Projects Built", value: "10+" },
  { label: "Certifications", value: "5+" },
  { label: "Technologies", value: "15+" },
  { label: "Coffee Cups", value: "∞" },
];

export const skills = [
  { category: "Frontend", items: [
    { name: "React", level: 85 }, { name: "Next.js", level: 80 },
    { name: "TypeScript", level: 78 }, { name: "Tailwind CSS", level: 90 },
  ]},
  { category: "Backend & Data", items: [
    { name: "Node.js", level: 75 }, { name: "SQL / MySQL", level: 80 },
    { name: "REST APIs", level: 78 }, { name: "Python", level: 70 },
  ]},
  { category: "Tools & Other", items: [
    { name: "Git & GitHub", level: 85 }, { name: "Networking", level: 70 },
    { name: "Linux", level: 68 }, { name: "Cybersecurity Basics", level: 65 },
  ]},
];

export const projects = [
  {
    title: "Student Management System",
    description: "A full-stack web app for managing students, courses and results with role-based login.",
    tags: ["Next.js", "TypeScript", "MySQL"],
    github: "https://github.com/yourusername/project-one",
    live: "#",
  },
  {
    title: "Smart Inventory Tracker",
    description: "Dashboard that tracks stock levels in real time with charts and low-stock alerts.",
    tags: ["React", "Tailwind", "Node.js"],
    github: "https://github.com/yourusername/project-two",
    live: "#",
  },
  {
    title: "Network Monitoring Tool",
    description: "Lightweight tool that scans devices on a LAN and reports uptime and latency.",
    tags: ["Python", "Networking", "Linux"],
    github: "https://github.com/yourusername/project-three",
    live: "#",
  },
];

export const experience = [
  {
    role: "IT Intern",
    company: "Company Name",
    period: "May 2026 - Present",
    points: [
      "Supported daily IT operations, troubleshooting hardware and software issues.",
      "Helped build an internal web tool that saved the team several hours a week.",
      "Documented systems and assisted with network setup and maintenance.",
    ],
  },
  {
    role: "Freelance Web Developer",
    company: "Self-employed",
    period: "2025 - 2026",
    points: [
      "Designed and delivered responsive websites for small businesses.",
      "Used React and Tailwind CSS to build fast, clean interfaces.",
    ],
  },
];

export const education = [
  {
    role: "BSc. Information Technology",
    company: "Kaimosi Friends University",
    period: "2021 - 2026",
    points: ["Relevant units: Data Structures, Databases, Web Development, Networking, Cybersecurity."],
  },
];

export const certifications = [
  { title: "Google IT Support Professional", issuer: "Coursera / Google", date: "2025", icon: "🎓", url: "#", file: "/certs/google-it.pdf" },
  { title: "CCNA: Introduction to Networks", issuer: "Cisco", date: "2025", icon: "🌐", url: "#", file: "/certs/ccna.jpg" },
  { title: "Meta Front-End Developer", issuer: "Coursera / Meta", date: "2025", icon: "⚛️", url: "#", file: "/certs/meta-frontend.jpg" },
  { title: "AWS Cloud Practitioner", issuer: "Amazon Web Services", date: "2026", icon: "☁️", url: "#", file: "/certs/aws.pdf" },
  { title: "Cybersecurity Fundamentals", issuer: "IBM / SkillsBuild", date: "2025", icon: "🔐", url: "#", file: "/certs/ibm-cyber.jpg" },
  { title: "Python for Everybody", issuer: "University of Michigan", date: "2024", icon: "🐍", url: "#", file: "/certs/python.pdf" },
];