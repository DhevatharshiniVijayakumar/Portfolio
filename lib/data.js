// All portfolio content lives here. Edit this file to update the site.
// Replace every "#" link with your real URL.

export const profile = {
  name: "Dhevatharshini V",
  role: "CSE (AI & ML) student",
  tagline:
    "I build IoT and mobile systems that keep working where connectivity and resources are limited.",
  degree: "BE CSE (AI & ML)",
  college: "Sri Eshwar College of Engineering",
  years: "2025 – 2029",
  email: "dhevatharshinivijayakumar@gmail.com",
  phone: "+91 90036 98422",
  availability: "Open to internships and collaborations",
  links: {
    github: "https://github.com/DhevatharshiniVijayakumar", // e.g. https://github.com/your-username
    linkedin: "https://www.linkedin.com/in/dhevatharshinivijayakumar/", // e.g. https://www.linkedin.com/in/your-id
    resume: "/resume.pdf", // your resume is at public/resume.pdf
  },
};

export const stats = [
  { value: "8.6", label: "CGPA in BE CSE (AI & ML)" },
  { value: "1000+", label: "Problems solved on SkillRack" },
  { value: "2", label: "Projects built end to end" },
  { value: "2", label: "Hackathon and expo recognitions" },
];

export const about = [
  "I'm a Computer Science and Engineering student specialising in AI and Machine Learning at Sri Eshwar College of Engineering, Coimbatore.",
  "I like projects where software meets the real world: a mobile app that shares your location in an emergency, and a sensor-based prototype that screens milk quality. Both started from a practical problem, and I built them to work with limited connectivity and low-cost hardware.",
  "Alongside projects, I practise data structures and algorithms regularly on SkillRack, LeetCode and CodeChef to keep my problem-solving sharp.",
];

export const focus = [
  {
    title: "Embedded and IoT",
    text: "ESP32 prototypes that combine sensors, a camera and a backend.",
  },
  {
    title: "Mobile apps",
    text: "Flutter and Dart apps built around real-world needs.",
  },
  {
    title: "Problem solving",
    text: "Consistent DSA practice across three coding platforms.",
  },
];

export const projects = [
  {
    title: "Emergency Location Sharing System",
    subtitle: "For rural and remote areas",
    year: "2025",
    description:
      "A Flutter mobile app that helps people in rural and low-connectivity areas get help faster by sharing their live location in an emergency.",
    highlights: [
      "An emergency trigger starts GPS location capture straight away.",
      "Shares the user's real-time location so responders know where to go.",
      "Built with Flutter and Dart as a mobile-first experience.",
    ],
    stack: ["Flutter", "Dart", "GPS", "Mobile app"],
    github: "#",
  },
  {
    title: "DairyGuard AI",
    subtitle: "Intelligent milk quality assessment",
    year: "2026",
    description:
      "A portable IoT prototype for rapid screening of milk quality and spoilage risk, built to give quick results without a lab.",
    highlights: [
      "ESP32 with a colour sensor (TCS34725), a temperature sensor (DS18B20) and an ESP32-CAM.",
      "FastAPI REST backend with SQLite for storing readings.",
      "Streamlit interface to view and assess results.",
    ],
    stack: [
      "Python",
      "FastAPI",
      "Streamlit",
      "ESP32",
      "ESP32-CAM",
      "TCS34725",
      "DS18B20",
      "SQLite",
      "REST API",
    ],
    github: "#",
  },
];

export const skills = [
  { group: "Programming", items: ["C", "C++", "Python"] },
  { group: "Core concepts", items: ["DSA", "OOP", "DBMS"] },
  { group: "Web", items: ["HTML", "CSS", "JavaScript"] },
  { group: "Data analysis", items: ["Pandas", "NumPy", "Matplotlib"] },
  { group: "Mobile and IoT", items: ["Flutter", "Dart", "ESP32"] },
  { group: "Tools", items: ["VS Code", "Git", "Canva", "Excel", "PowerPoint"] },
];

export const achievements = [
  {
    title: "Runner-up",
    detail: "Freshathon Project Expo",
    note: "College level",
  },
  {
    title: "Finalist",
    detail: "SelfE Hackathon",
    note: "4th edition",
  },
];

export const codingProfiles = [
  {
    name: "SkillRack",
    value: "1000+",
    unit: "problems solved",
    extra: "408 bronze medals · Rank 26130",
    href: "#",
  },
  {
    name: "LeetCode",
    value: "100+",
    unit: "problems solved",
    extra: "",
    href: "#",
  },
  {
    name: "CodeChef",
    value: "80+",
    unit: "problems solved",
    extra: "",
    href: "#",
  },
];

export const education = [
  {
    level: "BE CSE (AI & ML)",
    school: "Sri Eshwar College of Engineering",
    score: "CGPA 8.6",
    years: "2025 – 2029",
  },
  {
    level: "Higher Secondary (HSC)",
    school: "Vivek Vidyalaya Matric Higher Secondary School",
    score: "94%",
    years: "2024 – 2025",
  },
  {
    level: "Secondary (SSC)",
    school: "Vivek Vidyalaya Matric Higher Secondary School",
    score: "97%",
    years: "2023 – 2024",
  },
];

export const certifications = [
  { name: "Joy of Computing using Python", issuer: "NPTEL" },
  { name: "C Training", issuer: "EduPyramids" },
  { name: "Data Structures in C (hands-on)", issuer: "SkillRack" },
  { name: "C Programming Basics", issuer: "Infosys" },
  { name: "HTML5, CSS, JavaScript", issuer: "Infosys Springboard" },
];
