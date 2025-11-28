import React, { useState, useEffect, useRef } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ArrowUpRight, 
  Code2, 
  Cpu, 
  Globe, 
  Layers, 
  Smartphone, 
  Terminal,
  Menu,
  X,
  ChevronDown,
  Send,
  CheckCircle,
  Loader2,
  Award,
  GraduationCap,
  Download,
  Video,
  Bot,
  Shield,
  Palette,
  ExternalLink
} from 'lucide-react';

// --- Global Styles & Animations ---
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&display=swap');

    html {
      scroll-behavior: smooth;
    }
    @keyframes blob {
      0% { transform: translate(0px, 0px) scale(1); }
      33% { transform: translate(30px, -50px) scale(1.1); }
      66% { transform: translate(-20px, 20px) scale(0.9); }
      100% { transform: translate(0px, 0px) scale(1); }
    }
    .animate-blob {
      animation: blob 7s infinite;
    }
    .animation-delay-2000 {
      animation-delay: 2s;
    }
    .animation-delay-4000 {
      animation-delay: 4s;
    }
    .glass-nav {
      background: rgba(0, 0, 0, 0.8);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }
    .text-sheen {
      background: linear-gradient(to right, #ffffff, #94a3b8, #ffffff);
      background-size: 200% auto;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      animation: sheen 8s linear infinite;
    }
    @keyframes sheen {
      to {
        background-position: 200% center;
      }
    }
    .cursive-logo {
      font-family: 'Dancing Script', cursive;
    }
  `}</style>
);

// --- Utility Components ---

const Reveal = ({ children, className = "" }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`transition-all duration-1000 ease-out transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'} ${className}`}>
      {children}
    </div>
  );
};

// --- Main Components ---

const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + Math.random() * 10;
      });
    }, 50);
    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[60] bg-black flex items-center justify-center flex-col">
      <div className="w-64 h-1 bg-neutral-800 rounded-full overflow-hidden">
        <div 
          className="h-full bg-white transition-all duration-200 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="mt-4 font-mono text-xs text-neutral-400 tracking-widest">
        INITIALIZING s3b_SYSTEM... {Math.round(progress)}%
      </div>
    </div>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
    setIsOpen(false);
  };
  
  const links = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Certifications", href: "#certifications" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 glass-nav transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
        {/* Animated Cursive Logo */}
        <a href="#" onClick={(e) => window.scrollTo({ top: 0, behavior: 'smooth' })} className="relative group z-50">
           <span className="cursive-logo text-4xl text-white relative z-10 transition-all duration-300 group-hover:text-blue-400">
             s3b
           </span>
           <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></div>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 items-center">
          {links.map(link => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={(e) => scrollToSection(e, link.href)}
              className="text-xs font-bold text-neutral-400 hover:text-white transition-colors uppercase tracking-widest cursor-pointer"
            >
              {link.name}
            </a>
          ))}
          
          <a 
            href="/resume.pdf" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2 bg-white text-black text-xs font-bold uppercase tracking-widest rounded-sm hover:bg-neutral-200 transition-colors"
          >
            <Download size={14} /> Resume
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-white z-50" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>

        {/* Mobile Menu Overlay */}
        {isOpen && (
          <div className="fixed inset-0 bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8 md:hidden animate-fadeIn">
            {links.map(link => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={(e) => scrollToSection(e, link.href)}
                className="text-2xl font-bold text-white hover:text-neutral-400 transition-colors tracking-tight"
              >
                {link.name}
              </a>
            ))}
             <a 
               href="/resume.pdf"
               target="_blank"
               rel="noopener noreferrer"
               className="flex items-center gap-2 px-6 py-3 bg-white text-black font-bold uppercase tracking-widest rounded-sm"
             >
                <Download size={16} /> Resume
            </a>
          </div>
        )}
      </div>
    </nav>
  );
};

const Hero = () => {
  const scrollToSection = (id) => {
    const element = document.querySelector(id);
    if (element) {
      const offset = 80; 
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black pt-20">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
        <div className="absolute top-0 -left-4 w-96 h-96 bg-neutral-800 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 -right-4 w-96 h-96 bg-blue-900 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-96 h-96 bg-neutral-900 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>
      
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <Reveal>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-neutral-800 bg-neutral-900/50 text-neutral-400 text-xs font-medium mb-8 backdrop-blur-sm tracking-widest uppercase">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-20"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-blue-500"></span>
            </span>
            Available for Projects
          </div>
        </Reveal>

        <Reveal>
          <h1 className="text-5xl md:text-8xl font-bold text-white tracking-tighter mb-8 leading-none">
            I am <span className="cursive-logo text-blue-500 font-normal">s3b</span>. <br />
            <span className="text-sheen">Creative Developer</span>
          </h1>
        </Reveal>

        <Reveal>
          <p className="text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto mb-12 leading-relaxed font-light">
             Building digital products, brands, and experiences that don't just function — they communicate.
          </p>
        </Reveal>

        <Reveal>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button 
              onClick={() => scrollToSection('#projects')}
              className="px-8 py-4 bg-white hover:bg-neutral-200 text-black rounded-sm font-bold transition-all flex items-center justify-center gap-2 tracking-wide"
            >
              View Work <ArrowUpRight size={18} />
            </button>
            <button 
              onClick={() => scrollToSection('#contact')}
              className="px-8 py-4 bg-transparent hover:bg-neutral-900 text-white border border-neutral-800 rounded-sm font-bold transition-all flex items-center justify-center tracking-wide"
            >
              Contact Me
            </button>
          </div>
        </Reveal>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-neutral-600">
        <ChevronDown />
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-32 bg-black px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <Reveal>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 tracking-tight">
              About <span className="text-neutral-500">Me</span>
            </h2>
            <div className="space-y-6 text-neutral-400 text-lg font-light leading-relaxed">
              <p>
                I’m a <strong className="text-white">Creative Technologist</strong> and Web Developer who builds interactive digital experiences — not just websites, but environments that feel alive.
              </p>
              <p>
                My work blends code, design, and motion to create interfaces that move, react, and speak. From cyber-style portfolios to interactive simulations and real-time systems, I focus on building products that blend aesthetics with robotics and web engineering.
              </p>
              <p>
                Currently working with organizations to push the boundaries of what's possible on the web and in embedded systems.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div className="grid grid-cols-2 gap-6">
              {[
                { label: "Experience", value: "2+ Years" },
                { label: "Projects", value: "10+ Done" },
                { label: "Domains", value: "Web & Robotics" },
                { label: "Status", value: "Working" }
              ].map((stat, i) => (
                <div key={i} className="p-8 bg-neutral-900/30 border border-neutral-800 hover:border-white transition-colors duration-300">
                  <h3 className="text-3xl font-bold text-white mb-2">{stat.value}</h3>
                  <p className="text-xs text-neutral-500 uppercase tracking-widest">{stat.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

// --- Updated Skills Section (Static Grid, No Marquee) ---
const Skills = () => {
  const categories = [
    {
      title: "Core Languages",
      icon: <Code2 className="text-blue-500" />,
      skills: ["JavaScript", "C++", "Solidity", "Embedded C"]
    },
    {
      title: "Web & App Dev",
      icon: <Globe className="text-purple-500" />,
      skills: ["React.js", "Node.js", "React Native", "Tailwind CSS", "Three.js"]
    },
    {
      title: "Design & Media",
      icon: <Palette className="text-pink-500" />,
      skills: ["Graphics Design (Canva/PS)", "Video Editing (Filmora)", "AI Interaction"]
    }
  ];

  return (
    <section id="skills" className="py-24 bg-black px-6 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <h2 className="text-3xl font-bold text-white mb-16 tracking-tight text-center">
            Technical <span className="text-neutral-500">Arsenal</span>
          </h2>
        </Reveal>
        
        <div className="grid md:grid-cols-3 gap-8">
          {categories.map((cat, idx) => (
            <Reveal key={idx} className="h-full">
              <div className="bg-neutral-900/20 border border-neutral-800 p-8 h-full hover:border-neutral-600 transition-all duration-300">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-neutral-900 rounded-lg">{cat.icon}</div>
                  <h3 className="text-xl font-bold text-white">{cat.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill, i) => (
                    <span key={i} className="px-3 py-1 text-sm text-neutral-400 bg-neutral-900 border border-neutral-800 rounded-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

const Education = () => {
  return (
    <section id="education" className="py-24 bg-black px-6">
      <div className="max-w-4xl mx-auto">
        <Reveal>
          <div className="flex items-center gap-4 mb-12">
            <div className="p-3 bg-neutral-900 rounded-full text-white">
              <GraduationCap size={24} />
            </div>
            <h2 className="text-3xl font-bold text-white tracking-tight">Education</h2>
          </div>
        </Reveal>

        <Reveal>
          <div className="relative pl-8 border-l border-neutral-800 hover:border-white transition-colors duration-300">
            <div className="absolute -left-1.5 top-1.5 w-3 h-3 bg-neutral-800 rounded-full border border-black group-hover:bg-white transition-colors"></div>
            <span className="text-xs font-mono text-neutral-500 mb-2 block">2020 - 2024</span>
            <h3 className="text-xl font-bold text-white mb-1">B.Tech in Computer Science & Engineering</h3>
            <p className="text-neutral-500 text-sm font-light leading-relaxed max-w-xl">
              Specialized in core computer science fundamentals, robotics, and web technologies.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

const Certifications = () => {
  const certs = [
    {
      name: "Cyber Security Fundamentals",
      issuer: "IBM",
      date: "2024",
      icon: <Shield className="text-blue-500" />,
      link: "https://www.credly.com/badges/ab846641-b8e2-4f64-8f7a-dd293608e99c/linked_in_profile " // Replace with actual certificate URL
    },
    {
      name: "Oracle Cloud Infrastructure AI Foundation",
      issuer: "Oracle",
      date: "2025",
      icon: <Cpu className="text-orange-500" />,
      link: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=CF337A76A294BD607ED621E5250AD37911E11082336A95858E7F94410961064F" // Replace with actual certificate URL
    },
    {
      name: "Fusion AI Agent Studio Foundation",
      issuer: "Oracle",
      date: "2025",
      icon: <Bot className="text-purple-500" />,
      link: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=3F98BCA1D35A79A3DDB5598670FFCB9F375ED68D1A89A9A6C02B64D14635006F" // Replace with actual certificate URL
    },
    {
      name: "Ethical Hacking",
      issuer: "Internshala",
      date: "2023",
      icon: <Shield className="text-red-500" />,
      link: "#" // Replace with actual certificate URL
    }
  ];

  return (
    <section id="certifications" className="py-24 bg-black px-6 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <h2 className="text-3xl font-bold text-white mb-12 tracking-tight flex items-center gap-3">
             Certifications <div className="h-px bg-neutral-800 flex-grow ml-4"></div>
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {certs.map((cert, index) => (
            <Reveal key={index} className="h-full">
              <a 
                href={cert.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="block h-full p-6 bg-neutral-900/20 border border-neutral-800 hover:border-blue-500/50 hover:bg-neutral-900/40 rounded-sm transition-all duration-300 group relative"
              >
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ExternalLink size={14} className="text-blue-400" />
                </div>
                
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-neutral-900 rounded-md text-white group-hover:scale-110 transition-transform">
                    {cert.icon}
                  </div>
                  <span className="text-[10px] font-mono text-neutral-600 border border-neutral-800 px-2 py-1 rounded">
                    {cert.date}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-white mb-2 group-hover:text-blue-400 transition-colors leading-tight pr-4">
                  {cert.name}
                </h3>
                <p className="text-xs text-neutral-500">{cert.issuer}</p>
                <span className="text-[10px] text-blue-500 mt-3 inline-block opacity-0 group-hover:opacity-100 transition-opacity">Verify Credential →</span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  const projects = [
    {
      title: "s3ob - Anime Marketplace",
      desc: "A marketplace where users can buy and sell anime products. Integrated product management and dashboard.",
      tags: ["React", "Three.js", "Node.js"],
      colSpan: "md:col-span-2",
      image: "/s3og.jpg", // Replace with your actual project image URL
      link: "https://s3bog.vercel.app"
    },
    {
      title: "Hacking Visualization",
      desc: "Futuristic cyber security simulation featuring CCTV feeds, AI face tracking, and terminal simulation.",
      tags: ["C#", "React", "Three.js", "TS"],
      colSpan: "md:col-span-1",
      image: "/hack.jpg", // Replace with your actual project image URL
      link: "https://hacking-visualization.vercel.app"
    },
    {
      title: "Smart Cart (Robotics)",
      desc: "Raspberry Pi cart with auto-follow, return-to-base, and real-time product tracking sensors.",
      tags: ["Embedded C", "Raspberry Pi", "Sensors"],
      colSpan: "md:col-span-1",
      image: "https://placehold.co/600x800/101010/ef4444?text=Smart+Cart", // Replace with your actual project image URL
      link: "#" 
    },
    {
      title: "Third Eye for Blind",
      desc: "Assistive wearable device using ESP32 and ultrasonic sensors for obstacle detection.",
      tags: ["ESP32", "Ultrasonic", "HC05"],
      colSpan: "md:col-span-2",
      image: "https://placehold.co/800x600/101010/eab308?text=Third+Eye+Wearable", // Replace with your actual project image URL
      link: "#" 
    }
  ];

  return (
    <section id="projects" className="py-32 bg-black px-6">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-16 tracking-tight">
            Selected <span className="text-neutral-500">Works</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <Reveal key={idx} className={`${project.colSpan} h-full`}>
              <a 
                href={project.link}
                target={project.link !== "#" ? "_blank" : "_self"}
                rel="noopener noreferrer"
                className="group block relative h-80 rounded-xl border border-neutral-800 overflow-hidden hover:border-neutral-600 transition-all duration-500 cursor-pointer"
              >
                {/* Image Background */}
                <div className="absolute inset-0">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-40"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent"></div>
                </div>
                
                <div className="absolute bottom-0 left-0 p-8 z-20 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="flex gap-2 mb-4">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-[10px] font-mono text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2 py-1 rounded-sm uppercase tracking-wider backdrop-blur-md">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                  <p className="text-neutral-400 text-sm line-clamp-2 max-w-sm">{project.desc}</p>
                </div>

                <div className="absolute top-6 right-6 z-20 bg-white text-black p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 hover:scale-110">
                  <ArrowUpRight size={20} />
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formState, setFormState] = useState('idle');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormState('submitting');
    
    // Create form data object
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    
    try {
      // Send data to FormSubmit (Free Email Service)
      // We add specific configuration fields here for a professional look
      const response = await fetch("https://formsubmit.co/ajax/sanskarb66@gmail.com", {
        method: "POST",
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          ...data,
          // IMPORTANT: This ensures that when you click "Reply" in Gmail, 
          // it goes to the person's email, not FormSubmit.
          _replyto: data.email,
          _subject: `New Portfolio Message from ${data.name}`, // Makes the email subject clear
          _template: "table", // Formats the email nicely
          _captcha: "false" // Disables captcha for smoother experience
        })
      });

      if (response.ok) {
        setFormState('success');
        e.target.reset(); // Clear form
      } else {
        alert("Something went wrong. Please try again.");
        setFormState('idle');
      }
    } catch (error) {
      console.error(error);
      alert("Error sending message. Please try again.");
      setFormState('idle');
    }
  };

  return (
    <section id="contact" className="py-32 bg-black px-6 relative overflow-hidden border-t border-neutral-900">
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-neutral-900/20 to-transparent pointer-events-none"></div>

      <div className="max-w-4xl mx-auto relative z-10">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tighter">
              Let's build something <br />
              <span className="text-neutral-500">extraordinary.</span>
            </h2>
            <p className="text-neutral-400 text-lg font-light">
              Have a project in mind? Fill out the form or drop me a line.
            </p>
            <a href="mailto:sanskarb66@gmail.com" className="text-blue-500 mt-4 block hover:underline">sanskarb66@gmail.com</a>
          </div>
        </Reveal>

        <Reveal>
          <div className="bg-neutral-900/50 border border-neutral-800 p-8 rounded-xl max-w-lg mx-auto backdrop-blur-sm">
             {formState === 'success' ? (
               <div className="flex flex-col items-center justify-center py-12 text-center animate-fadeIn">
                 <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mb-4 text-green-500">
                   <CheckCircle size={32} />
                 </div>
                 <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                 <p className="text-neutral-400 text-sm">I'll get back to you as soon as possible.</p>
                 <button 
                    onClick={() => setFormState('idle')}
                    className="mt-6 text-sm text-neutral-500 hover:text-white underline"
                 >
                   Send another message
                 </button>
               </div>
             ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input 
                  type="text" 
                  name="name" 
                  required 
                  placeholder="Name" 
                  className="w-full bg-black border border-neutral-800 p-4 text-white focus:outline-none focus:border-white transition-colors rounded-sm placeholder-neutral-500" 
                />
                <input 
                  type="email" 
                  name="email" 
                  required 
                  placeholder="Email" 
                  className="w-full bg-black border border-neutral-800 p-4 text-white focus:outline-none focus:border-white transition-colors rounded-sm placeholder-neutral-500" 
                />
                <textarea 
                  name="message" 
                  rows="4" 
                  required 
                  placeholder="Message" 
                  className="w-full bg-black border border-neutral-800 p-4 text-white focus:outline-none focus:border-white transition-colors rounded-sm resize-none placeholder-neutral-500"
                ></textarea>
                <button type="submit" disabled={formState === 'submitting'} className="w-full bg-white text-black font-bold py-4 hover:bg-neutral-200 transition-colors rounded-sm flex items-center justify-center gap-2 disabled:opacity-50">
                  {formState === 'submitting' ? <><Loader2 className="animate-spin" size={20} /> Sending...</> : <>Send Request <Send size={18} /></>}
                </button>
              </form>
             )}
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-20 flex justify-center gap-8">
            <a href="https://github.com/sanskar108" target="_blank" rel="noopener noreferrer" className="p-4 bg-neutral-900 rounded-full text-neutral-400 hover:text-white hover:bg-neutral-800 transition-all">
              <Github size={24} />
            </a>
            <a href="https://www.linkedin.com/in/sanskarbhardwaj82" target="_blank" rel="noopener noreferrer" className="p-4 bg-neutral-900 rounded-full text-neutral-400 hover:text-white hover:bg-neutral-800 transition-all">
              <Linkedin size={24} />
            </a>
          </div>
        </Reveal>

        <footer className="mt-20 pt-10 border-t border-neutral-900 text-neutral-600 text-xs uppercase tracking-widest text-center">
          © {new Date().getFullYear()} s3b Portfolio. Designed & Built with precision.
        </footer>
      </div>
    </section>
  );
};

// --- App Root ---

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="bg-black min-h-screen text-white selection:bg-white selection:text-black font-sans">
      <GlobalStyles />
      
      {loading ? (
        <LoadingScreen onComplete={() => setLoading(false)} />
      ) : (
        <div className="animate-fadeIn">
          <Navbar />
          <Hero />
          <About />
          <Skills />
          <Education />
          <Certifications />
          <Projects />
          <Contact />
        </div>
      )}
    </div>
  );
}