import React, { useState, useEffect } from "react";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  Code,
  Palette,
  Zap,
  Globe,
  ExternalLink,
  ArrowDown,
  Menu,
  X,
} from "lucide-react";

// Custom CSS for animations
const customStyles = `
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-20px); }
  }
  @keyframes blob {
    0% { transform: translate(0px, 0px) scale(1); }
    33% { transform: translate(30px, -50px) scale(1.1); }
    66% { transform: translate(-20px, 20px) scale(0.9); }
    100% { transform: translate(0px, 0px) scale(1); }
  }
  @keyframes pulse-glow {
    0%, 100% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.3); }
    50% { box-shadow: 0 0 30px rgba(59, 130, 246, 0.6); }
  }
  @keyframes matrix {
    0% { opacity: 0; transform: translateY(-100px); }
    50% { opacity: 1; }
    100% { opacity: 0; transform: translateY(100px); }
  }
  .animate-float { animation: float 6s ease-in-out infinite; }
  .animate-blob { animation: blob 7s infinite; }
  .animate-pulse-glow { animation: pulse-glow 2s ease-in-out infinite; }
  .animate-matrix { animation: matrix 3s linear infinite; }
  .gradient-text {
    background: linear-gradient(135deg, #040508 0%, #764ba2 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .glass-morphism {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.2);
  }
`;

// Floating particles component
const FloatingParticles = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="absolute w-2 h-2 bg-blue-400 rounded-full animate-matrix opacity-20"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${3 + Math.random() * 2}s`,
          }}
        />
      ))}
    </div>
  );
};

// Navigation Component
const Navigation = ({ isScrolled, scrollToSection }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navItems = [
    { id: "home", label: "Home", icon: Globe },
    { id: "about", label: "About", icon: Code },
    { id: "projects", label: "Projects", icon: Palette },
    { id: "contact", label: "Contact", icon: Mail },
  ];

  return (
    <>
      <style>{customStyles}</style>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? "glass-morphism shadow-2xl" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold text-white flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Code size={18} />
              </div>
              Ume Afifa
            </div>

            <div className="hidden md:flex space-x-8">
              {navItems.map((item) => {
                const IconComponent = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="relative text-gray-300 hover:text-blue-400 transition-all duration-300 capitalize font-medium group flex items-center gap-2 px-4 py-2 rounded-full hover:bg-white/10"
                  >
                    <IconComponent size={16} />
                    {item.label}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-500 group-hover:w-full transition-all duration-300"></span>
                  </button>
                );
              })}
            </div>

            <button
              className="md:hidden text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden glass-morphism border-t border-white/20">
            <div className="px-6 py-4 space-y-2">
              {navItems.map((item) => {
                const IconComponent = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      scrollToSection(item.id);
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full text-left text-gray-300 hover:text-blue-400 transition-colors capitalize font-medium flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-white/10"
                  >
                    <IconComponent size={16} />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

// Hero Section Component
const Hero = ({ scrollToSection }) => {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center items-center text-center px-6 relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      }}
    >
      <FloatingParticles />

      {/* Animated background shapes */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
      <div
        className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"
        style={{ animationDelay: "2s" }}
      ></div>
      <div
        className="absolute top-1/2 left-1/2 w-64 h-64 bg-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"
        style={{ animationDelay: "4s" }}
      ></div>

      {/* Geometric patterns */}
      <div
        className="absolute top-20 right-20 w-20 h-20 border-2 border-white/20 rotate-45 animate-spin"
        style={{ animationDuration: "20s" }}
      ></div>
      <div className="absolute bottom-20 left-20 w-16 h-16 border-2 border-white/20 rotate-12 animate-pulse"></div>

      <div className="relative z-10 animate-fade-in-down">
        <div className="mb-6 animate-float">
          <div className="w-32 h-32 mx-auto bg-gradient-to-r from-blue-400 to-purple-600 rounded-full flex items-center justify-center shadow-2xl animate-pulse-glow">
            <Code size={48} className="text-white" />
          </div>
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 text-white tracking-wide">
          <span className="block text-3xl md:text-4xl font-normal text-blue-400-200 mb-2">
            Hello, I'm
          </span>
          <span className="gradient-text">Ume Afifa</span>
        </h1>

        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <span className="px-4 py-2 bg-white/20 rounded-full text-white font-medium flex items-center gap-2">
            <Zap size={16} className="text-yellow-300" />
            Web Developer
          </span>
          <span className="px-4 py-2 bg-white/20 rounded-full text-white font-medium flex items-center gap-2">
            <Zap size={16} className="text-pink-300" />
            Frontend Developer
          </span>
        </div>

        <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-2xl animate-fade-in-up delay-200 leading-relaxed">
          Crafting digital experiences with passion and precision. I build
          <span className="font-semibold text-white"> responsive</span>,
          <span className="font-semibold text-white"> modern</span>, and
          <span className="font-semibold text-white"> user-friendly</span>{" "}
          websites that leave lasting impressions.
        </p>
      </div>

      <div className="relative z-10 flex flex-col sm:flex-row gap-4 animate-fade-in-up delay-400">
        <button
          onClick={() => scrollToSection("projects")}
          className="px-8 py-4 bg-white text-gray-800 text-lg font-semibold rounded-full shadow-xl hover:bg-blue-50 hover:scale-105 transform transition-all duration-300 flex items-center gap-2"
        >
          <Palette size={20} />
          View My Work
        </button>

        <button
          onClick={() => scrollToSection("contact")}
          className="px-8 py-4 bg-transparent border-2 border-white text-white text-lg font-semibold rounded-full hover:bg-white hover:text-gray-800 hover:scale-105 transform transition-all duration-300 flex items-center gap-2"
        >
          <Mail size={20} />
          Get In Touch
        </button>
      </div>

      <button
        onClick={() => scrollToSection("about")}
        className="absolute bottom-10 animate-bounce text-white cursor-pointer z-10 p-2 rounded-full hover:bg-white/10 transition-colors"
        aria-label="Scroll down"
      >
        <ArrowDown size={32} />
      </button>
    </section>
  );
};

// Skills icons component
const SkillIcon = ({ name, color }) => {
  const icons = {
    React: () => (
      <div
        className={`w-12 h-12 ${color} rounded-lg flex items-center justify-center text-white font-bold text-xl`}
      >
        R
      </div>
    ),
    Tailwind: () => (
      <div
        className={`w-12 h-12 ${color} rounded-lg flex items-center justify-center text-white font-bold text-xl`}
      >
        T
      </div>
    ),
    JavaScript: () => (
      <div
        className={`w-12 h-12 ${color} rounded-lg flex items-center justify-center text-white font-bold text-xl`}
      >
        JS
      </div>
    ),
    HTML: () => (
      <div
        className={`w-12 h-12 ${color} rounded-lg flex items-center justify-center text-white font-bold text-xl`}
      >
        H
      </div>
    ),
    CSS: () => (
      <div
        className={`w-12 h-12 ${color} rounded-lg flex items-center justify-center text-white font-bold text-xl`}
      >
        C
      </div>
    ),
    Bootstrap: () => (
      <div
        className={`w-12 h-12 ${color} rounded-lg flex items-center justify-center text-white font-bold text-xl`}
      >
        B
      </div>
    ),
  };

  return icons[name]();
};

// About Section Component
const About = () => {
  const [ref, inView] = useState(true); // Simplified for demo

  const skills = [
    { name: "React", color: "bg-blue-500" },
    { name: "Tailwind", color: "bg-teal-500" },
    { name: "JavaScript", color: "bg-yellow-500" },
    { name: "HTML", color: "bg-red-500" },
    { name: "CSS", color: "bg-purple-500" },
    { name: "Bootstrap", color: "bg-green-500" },
  ];

  return (
    <section
      id="about"
      className="min-h-screen flex flex-col justify-center items-center px-6 py-20 relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
      }}
    >
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-20 left-20 w-2 h-20 bg-blue-300/20 rotate-45"></div>
        <div className="absolute top-40 right-32 w-16 h-2 bg-purple-300/20 rotate-12"></div>
        <div className="absolute bottom-32 left-1/4 w-8 h-8 border-2 border-white/20 rotate-45"></div>
        <div className="absolute bottom-20 right-20 w-12 h-12 border-2 border-blue-300/20 rounded-full"></div>
      </div>

      {/* Large decorative code brackets */}
      <div className="absolute top-1/4 left-1/4 text-blue-300 text-9xl font-mono opacity-10 transform -rotate-12 animate-pulse">
        &#60;/&#62;
      </div>
      <div className="absolute bottom-1/4 right-1/4 text-purple-300 text-9xl font-mono opacity-10 transform rotate-12 animate-pulse">
        &#123;&#125;
      </div>

      <div className="relative z-10 text-center max-w-4xl">
        <h2 className="text-5xl font-bold mb-8 text-white">About Me</h2>

        <div className="glass-morphism p-8 rounded-3xl mb-12 shadow-2xl">
          <p className="text-xl text-gray-100 leading-relaxed mb-6">
            I'm <span className="font-bold text-blue-300">Afifa</span>, a
            passionate web developer who transforms ideas into stunning digital
            experiences. With expertise in modern web technologies, I create
            <span className="font-semibold text-blue-300"> responsive</span>,
            <span className="font-semibold text-blue-300"> performant</span>,
            and
            <span className="font-semibold text-blue-300">
              {" "}
              accessible
            </span>{" "}
            applications that users love to interact with.
          </p>

          <p className="text-lg text-gray-200 leading-relaxed">
            My journey in web development is driven by curiosity and the endless
            possibilities of creating something meaningful through code. I
            believe great design and clean code go hand in hand to create
            exceptional user experiences.
          </p>
        </div>

        <div>
          <h3 className="text-2xl font-bold text-white mb-8">My Skills</h3>
          <div className="flex flex-wrap justify-center gap-6">
            {skills.map((skill, index) => (
              <div
                key={skill.name}
                className="flex flex-col items-center gap-2 p-4 glass-morphism rounded-2xl hover:scale-105 transition-all duration-300 group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <SkillIcon name={skill.name} color={skill.color} />
                <span className="text-white font-medium group-hover:text-blue-300 transition-colors">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Projects Section Component
const Projects = () => {
  const projectsData = [
    {
      title: "E-commerce Platform",
      description:
        "A basic static e-commerce website showcasing products, built using HTML, CSS, and JavaScript. It focuses on clean design and simple navigation to display products effectively.",
      tags: ["Html", "Css", "Javascript"],
      gradient: "from-pink-500 to-rose-500",
      icon: "🛍️",
      // codeLink: "https://github.com/umeafifaa01/Glamour-Gallery",
    },

    {
      title: "Creative Portfolio",
      description:
        "A stunning portfolio website showcasing creative work with smooth animations, interactive elements, and optimized performance.",
      tags: ["React", "Tailwind", "JavaScript"],
      gradient: "from-purple-500 to-indigo-500",
      icon: "🎨",
    },
  ];

  return (
    <section
      id="projects"
      className="min-h-screen flex flex-col justify-center items-center px-6 py-16 bg-gray-900 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div
          className="absolute top-20 right-20 w-32 h-32 border border-gray-700 rotate-45 animate-spin"
          style={{ animationDuration: "30s" }}
        ></div>
        <div className="absolute bottom-20 left-20 w-24 h-24 border border-gray-700 rotate-12 animate-pulse"></div>
      </div>

      <div className="relative z-10 w-full max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-6 text-white">
            Featured Projects
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            A collection of projects that showcase my skills and passion for
            creating innovative digital solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projectsData.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

// Enhanced Project Card Component
const ProjectCard = ({ project, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`group relative glass-morphism rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-105 ${
        index % 2 === 0 ? "hover:-rotate-1" : "hover:rotate-1"
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Gradient overlay */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-10 group-hover:opacity-20 transition-opacity duration-300`}
      ></div>

      {/* Content */}
      <div className="relative p-8 h-full flex flex-col">
        {/* Project icon */}
        <div className="text-6xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
          {project.icon}
        </div>

        <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-300 transition-colors">
          {project.title}
        </h3>

        <p className="text-gray-300 mb-6 flex-grow leading-relaxed">
          {project.description}
        </p>
        <div className="mt-4 flex gap-3">
          {project.codeLink && (
            <a
              href={`https://github.com/umeafifaa01/Glamour-Gallery`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all duration-300 flex items-center justify-center gap-2 group-hover:shadow-lg"
              aria-label={`${project.title} code on GitHub`}
            >
              <Github size={16} />
              Code
            </a>
          )}
        </div>
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag, tagIndex) => (
            <span
              key={tag}
              className="px-3 py-1 bg-white/10 text-gray-300 text-sm rounded-full border border-white/20 group-hover:bg-white/20 transition-colors"
              style={{ transitionDelay: `${tagIndex * 50}ms` }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all duration-300 flex items-center justify-center gap-2 group-hover:shadow-lg">
            <Github size={16} />
            Code
          </button>
          {/* <button className="flex-1 px-4 py-2 border border-gray-600 text-gray-300 rounded-xl hover:bg-white/10 hover:border-white/30 transition-all duration-300 flex items-center justify-center gap-2">
            <Github size={16} />
            Code
          </button> */}
        </div>

        {/* Hover effect decoration */}
        <div
          className={`absolute top-4 right-4 w-2 h-2 bg-blue-400 rounded-full transition-all duration-300 ${
            isHovered ? "scale-150 opacity-100" : "scale-100 opacity-50"
          }`}
        ></div>
      </div>
    </div>
  );
};

// Enhanced Contact Section Component
const Contact = () => {
  const contactLinks = [
    {
      href: "https://github.com/umeafifaa01",
      icon: Github,
      label: "GitHub",
      description: "Check out my code",
      color: "from-gray-600 to-gray-800",
      external: true,
    },
    {
      href: "https://www.linkedin.com/in/contactumeafifaa",
      icon: Linkedin,
      label: "LinkedIn",
      description: "Let's connect professionally",
      color: "from-blue-600 to-blue-800",
      external: true,
    },
    {
      href: "mailto:umeaafifaa2040@gmail.com",
      icon: Mail,
      label: "Email",
      description: "Send me a message",
      color: "from-red-500 to-pink-600",
      external: false,
    },
    {
      href: "tel:+917204960815",
      icon: Phone,
      label: "Phone",
      description: "Give me a call",
      color: "from-green-500 to-teal-600",
      external: false,
    },
  ];

  return (
    <section
      id="contact"
      className="min-h-screen flex flex-col justify-center items-center px-6 py-16 relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #232526 0%, #414345 100%)",
      }}
    >
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
      </div>

      {/* Decorative wave pattern */}
      <svg
        className="absolute bottom-0 left-0 w-full h-auto opacity-10 text-blue-400"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 320"
      >
        <path
          fill="currentColor"
          fillOpacity="1"
          d="M0,224L60,208C120,192,240,160,360,165.3C480,171,600,213,720,208C840,203,960,155,1080,149.3C1200,144,1320,171,1380,184L1440,197L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
        />
      </svg>

      <div className="relative z-10 text-center w-full max-w-6xl">
        <h2 className="text-5xl font-bold mb-6 text-white">
          Let's Create Together
        </h2>
        <p className="text-xl text-gray-300 mb-16 max-w-2xl mx-auto">
          Ready to bring your ideas to life? I'd love to hear from you and
          discuss how we can work together on your next project.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {contactLinks.map((contact, index) => (
            <ContactLink key={index} contact={contact} index={index} />
          ))}
        </div>

        {/* Call to action */}
        <div className="mt-16 glass-morphism p-8 rounded-3xl">
          <h3 className="text-2xl font-bold text-white mb-4">
            Ready to start a project?
          </h3>
          <p className="text-gray-300 mb-6">
            I'm always excited to work on new challenges and create amazing
            digital experiences.
          </p>
          <button className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-full hover:from-blue-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-lg animate-pulse-glow">
            Start a Conversation
          </button>
        </div>
      </div>
    </section>
  );
};

// Enhanced Contact Link Component
const ContactLink = ({ contact, index }) => {
  const { href, icon: Icon, label, description, color, external } = contact;
  const [isHovered, setIsHovered] = useState(false);

  const linkProps = external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <a
      href={href}
      {...linkProps}
      className="group block"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div
        className={`h-full p-6 glass-morphism rounded-3xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 relative overflow-hidden`}
      >
        {/* Gradient overlay */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`}
        ></div>

        <div className="relative z-10 text-center">
          <div
            className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-br ${color} rounded-2xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}
          >
            <Icon size={28} className="text-white" />
          </div>

          <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">
            {label}
          </h3>

          <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors">
            {description}
          </p>

          {/* Hover indicator */}
          <div
            className={`absolute top-2 right-2 w-2 h-2 bg-blue-400 rounded-full transition-all duration-300 ${
              isHovered ? "scale-150 opacity-100" : "scale-100 opacity-0"
            }`}
          ></div>
        </div>
      </div>
    </a>
  );
};

// Enhanced Footer Component
const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12 border-t border-gray-800 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/10 to-purple-900/10"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-3 mb-4 md:mb-0">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
              <Code size={20} />
            </div>
            <div>
              <h3 className="text-xl font-bold">Ume Afifa</h3>
              <p className="text-gray-400 text-sm">Web Developer & Designer</p>
            </div>
          </div>

          <div className="text-center md:text-right">
            <p className="text-gray-400 mb-2">
              &copy; 2025 Ume Afifa. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Main App Component
const App = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <Navigation isScrolled={isScrolled} scrollToSection={scrollToSection} />
      <Hero scrollToSection={scrollToSection} />
      <About />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
};

export default App;
