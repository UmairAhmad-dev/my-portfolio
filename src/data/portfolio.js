export const personalInfo = {
  name: "Umair Ahmad",
  title: "Frontend Developer",
  subtitle: "Computer Science Student",
  email: "umairahmad.dev@gmail.com",
  phone: "+92 333 9807997",
  linkedin: "https://www.linkedin.com/in/umair-ahmad-aa3903290/",
  github: "https://github.com/UmairAhmad-dev",
  location: "Pakistan",
};

export const about = `I am a dedicated Computer Science student at COMSATS University, Sahiwal, with a strong focus on frontend web development. I have a solid foundation in HTML, CSS, and JavaScript, complemented by practical experience in building dynamic applications with React.js. Alongside my frontend web expertise, I possess basic knowledge of C++, Java and Python. I am also proficient in Microsoft Office and social media management, which supports my professional workflow in technical documentation and presentations. As a growth-oriented developer, my goal is to leverage my skills in React and responsive design to build high-quality, user-friendly web applications in a professional environment.`;

export const skills = {
  frontend: ["React.js", "JavaScript", "HTML5", "CSS3"],
  tools: ["Git & GitHub", "VS Code"],
  programming: ["C++ (Basic)", "Java (Basic)", "Python (Basic)"],
  other: ["Social Media Management"],
};

export const projects = [
  {
    title: "React Job Portal",
    description:
      "Developed a modern frontend application using React 19 and Vite featuring dynamic job listings and real-time search functionality.",
    highlights: [
      "Implemented React Router for seamless navigation between Home, Job Details, and Saved Jobs pages",
      "Utilized localStorage to allow users to save and persist their favorite job listings",
      "Designed a professional, responsive UI with reusable components and color-coded badges",
    ],
    tech: ["React 19", "Vite", "React Router", "LocalStorage"],
    github: "https://github.com/UmairAhmad-dev/react-job-portal",
    live: "https://react-job-portal-dokl.vercel.app/",
  },
  {
    title: "Weather Web App",
    description:
      "Developed a simple webpage application using HTML, CSS, and JavaScript that allows users to enter a city name and view the current temperature.",
    highlights: [
      "Implemented DOM manipulation to dynamically update the UI based on user input",
      "Utilized JavaScript for fetching and displaying weather data",
      "Deployed the project on Vercel for public access",
    ],
    tech: ["HTML", "CSS", "JavaScript", "API Integration"],
    github: "https://github.com/UmairAhmad-dev/weather-app",
    live: "https://weather-app-beta-ivory-19.vercel.app",
  },
];

export const education = [
  {
    degree: "Bachelor's of Computer Science",
    institution: "COMSATS University, Sahiwal",
    period: "2023 – 2027",
    status: "In Progress",
  },
  {
    degree: "FSC (Pre-Engineering)",
    institution: "Concordia College Sahiwal",
    period: "2021 – 2023",
    status: "Completed",
  },
  {
    degree: "Matriculation",
    institution: "Allied School, Sahiwal",
    period: "2019 – 2021",
    status: "Completed",
  },
];

export const certificates = [
  {
    title: "JavaScript Certification",
    issuer: "HackerRank",
    description: "Successfully passed the JavaScript test",
  },
  {
    title: "Frontend Developer (React JS) Certification",
    issuer: "HackerRank",
    description: "Successfully passed the React JS test",
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
