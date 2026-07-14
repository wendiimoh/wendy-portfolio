import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaPython,
  FaGitAlt,
  FaGithub,
  FaWindows,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiFlutter,
  SiFirebase,
  SiMysql,
  SiLinux,
} from "react-icons/si";

import { VscVscode } from "react-icons/vsc";

export const skills = [
  {
    category: "Frontend Development",
    items: [
      { name: "React", icon: FaReact },
      { name: "JavaScript", icon: FaJs },
      { name: "HTML5", icon: FaHtml5 },
      { name: "CSS3", icon: FaCss3Alt },
      { name: "Tailwind CSS", icon: SiTailwindcss },
    ],
  },
  {
    category: "Programming & Databases",
    items: [
      { name: "Python", icon: FaPython },
      { name: "Flutter", icon: SiFlutter },
      { name: "Firebase", icon: SiFirebase },
      { name: "MySQL", icon: SiMysql },
    ],
  },
  {
    category: "IT Support & Tools",
    items: [
      { name: "Windows", icon: FaWindows },
      { name: "Linux", icon: SiLinux },
      { name: "Git", icon: FaGitAlt },
      { name: "GitHub", icon: FaGithub },
      { name: "VS Code", icon: VscVscode },
    ],
  },
];