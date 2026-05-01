import { useState, useEffect } from 'react';
import { 
  Cpu, 
  Globe,
  Terminal,
  Layers
} from 'lucide-react';

import { Project, Skill } from './types';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top >= -100 && rect.top <= 300;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const projects: Project[] = [
    {
      id: 1,
      title: "ReBook",
      description: "A specialized e-commerce application tailored specifically for school supplies to simplify the academic shopping experience for students and educators.",
      tags: ["Laravel", "InertiaJs", "React JS", "MySQL"],
      link: "#",
      github: "https://github.com/LVCCWAD/Rebook"
    },
    {
      id: 2,
      title: "Flood Guard AI",
      description: "AI-powered platform designed to optimize flood preparedness, predict risks, and coordinate real-time disaster response.",
      tags: ["Laravel", "React JS", "SupaBase", "Render", "Docker", "Gemini"],
      link: "#",
      github: "https://github.com/garrellmacarilay/open-door-mobile"
    },
    {
      id: 3,
      title: "BasaBata",
      description: "An interactive, web-based e-learning application specifically designed to enhance the literacy and digital learning experience of students at LVCC.",
      tags: ["Laravel", "HTML/CSS/JS"],
      link: "#",
      github: "https://github.com/abeshalaesmas/basabata-app"
    },
    {
      id: 4,
      title: "OpenDoor / OpenDoor Mobile",
      description: "A seamless web and mobile booking appointment system designed to streamline scheduling and enhance user engagement across platforms.",
      tags: ["React JS", "React Native/Typescript", "Laravel", "Render", "Docker"],
      link: "#",
      github: "https://github.com/garrellmacarilay/open-door-mobile"
    },
  ];

  const skills: Skill[] = [
    {
      category: "Frontend",
      icon: <Globe className="w-5 h-5" />,
      items: ["React JS", "React TS", "React Native", "Tailwind"]
    },
    {
      category: "Backend",
      icon: <Terminal className="w-5 h-5" />,
      items: ["Laravel", "Django", "ASP.NET", "PostgreSQL", "MySQL"]
    },
    {
      category: "Infrastructure",
      icon: <Layers className="w-5 h-5" />,
      items: ["Docker", "Render", "Google Cloud/Cloudinary", "CI/CD"]
    },
    {
      category: "Tools",
      icon: <Cpu className="w-5 h-5" />,
      items: ["Git", "Github", "Postman", "Figma", "Jira"]
    }
  ];

  return (
    <div className="min-h-screen font-sans selection:bg-light selection:text-dark">
      <Navbar activeSection={activeSection} />
      <Hero />
      <About />
      <Skills skills={skills} />
      <Projects projects={projects} />
      <Education />
      <Contact />
      <Footer />
    </div>
  );
}
