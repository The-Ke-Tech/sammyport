export const profile = {
  name: "Samwel Omolo",
  fullName: "Samwel Kasamani Omolo",
  roles: ["IT Graduate", "Full-Stack Developer", "IT operations", "troubleshooting hardware and software issues", "Problem Solver", "Tech Enthusiast"],
  tagline:
    "I provide reliable IT support with strong skills in hardware and software troubleshooting, network diagnostics, and hands-on system fixes, and I love turning technical problems into working solutions.",
  about:
    "I'm a recent Information Technology graduate passionate about IT support, hardware and software troubleshooting, network troubleshooting, and hands-on IT work. I enjoy diagnosing issues, fixing systems, learning new tools, and helping teams resolve practical technical problems.",
    location:"Kaimosi, Vihiga County",
     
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
  { category: "Mobile Development", items: [
    { name: "Java", level: 85 }, { name: "Next.js", level: 80 },
    { name: "TypeScript", level: 78 }, { name: "Tailwind CSS", level: 90 },
  ]},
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
    title: "KAFUCES",
    description: "A full-stack web app for managing students, courses and results with role-based login.",
    tags: ["Java", "TypeScript", "Firebase"],
    github: "https://github.com/yourusername/project-one",
    
  },
  {
    title: "Expense Tracker",
    description: "Mobile App that tracks expenses in real time with charts and low-budget alerts.",
    tags: ["Java", "TailwindCSS", "Firebase"],
    github: "https://github.com/yourusername/project-two",
   
  },
  {
    title: "E-Commerce Website",
    description: "Full stack e-commerce platform with user authentication and payment integration.",
    tags: ["React", "Tailwind CSS", "Node.js", "PostgreSQL"],
    github: "https://github.com/yourusername/project-three",
    
  },
];

export const experience = [
  {
    role: "IT Intern",
    company: "Bukura ....",
    period: "May 2026 - Aug 2026",
    points: [
      "Supported daily IT operations, troubleshooting hardware and software issues.",
      "Helped build an internal web tool that saved the team several hours a week.",
      "Documented systems and assisted with network setup and maintenance.",
    ],
  },
  {
    role: "Freelance Web Developer",
    company: "Self-employed",
    period: "2024 - present",
    points: [
      "Designed and delivered responsive websites for small businesses.",
      "Used React and Tailwind CSS to build fast, clean interfaces.",
      "Designed and delivered functional mobile applications for small businesses.",
    ],
  },

   {
    role: "Cluster Leader Sun King | Makanda Cluster (Serem HQ)",
    company: "Sun King / Greenlight Planet Company",
    period: "2026 May - present",
    points: [
      "Coordinated customer support and post-sale follow-ups, ensuring product enquiries and technical service requests were addressed promptly.",

"Diagnosed solar-system faults and coached customers and field agents through structured troubleshooting and practical resolution steps",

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
export const paywall = {
  enabled: false,            // set to false after you've been paid
  delaySeconds: 15,
  photo: "/acc.avif",    // use the same photo name you used in the hero
  amount: "KES 300",      // change to your amount
  mpesaNumber: "0701804627",
  accountName: "Benson Owera",
  whatsapp: "https://wa.me/254701804627", // same number, international format
};
export const cvPaywall = {
  enabled: false,              // set to false after the CV is paid for
  amount: "KES 500",          // change to your CV amount
  mpesaNumber: paywall.mpesaNumber,
  accountName: paywall.accountName,
  whatsapp: paywall.whatsapp,
  reference: "CV-ACCESS",
};