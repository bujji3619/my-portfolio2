import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  Cloud, 
  Server, 
  Container, 
  Code, 
  Terminal as TerminalIcon, 
  Network, 
  Github, 
  Linkedin, 
  Mail, 
  MapPin, 
  ExternalLink, 
  CheckCircle2, 
  Award, 
  GraduationCap, 
  Briefcase,
  ChevronRight,
  Cpu,
  Layers,
  Activity,
  ArrowRight,
  Shield,
  Search,
  Database,
  Globe,
  Zap,
  Ship
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const Terminal = () => {
  const [lines, setLines] = useState<string[]>([]);
  const fullLines = [
    "[INFO] Initializing system build: gidugu_portfolio_v2.0",
    "/usr/bin/deploy --target cloud-native",
    "[WARN] Architecture detected: AWS 3-Tier Infrastructure",
    "Fetching dependencies... done.",
    "A git log --oneline -n 3",
    "5e3a2b1 Deployed AWS 3-Tier Architecture with Terraform",
    "9f8d1c4 Automated CI/CD pipelines using Jenkins & GitHub",
    "2b7e9a0 Configured S3 Static Website Hosting",
    "System Ready █"
  ];

  useEffect(() => {
    let currentLine = 0;
    const interval = setInterval(() => {
      if (currentLine < fullLines.length) {
        setLines(prev => [...prev, fullLines[currentLine]]);
        currentLine++;
      } else {
        clearInterval(interval);
      }
    }, 400);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="terminal-window w-full max-w-2xl overflow-hidden">
      <div className="terminal-header">
        <div className="dot bg-[#ff5f56]" />
        <div className="dot bg-[#ffbd2e]" />
        <div className="dot bg-[#27c93f]" />
        <div className="ml-4 text-[10px] opacity-40 font-mono uppercase tracking-widest">bash — 80x24</div>
      </div>
      <div className="p-6 font-mono text-xs leading-relaxed space-y-1">
        {lines.map((line, i) => (
          <div key={i} className={cn(
            line?.startsWith("[INFO]") ? "text-blue-400" : 
            line?.startsWith("[WARN]") ? "text-yellow-400" : 
            line?.startsWith("System Ready") ? "text-green-400" : "text-white/80"
          )}>
            <span className="opacity-30 mr-4">{i + 1}</span>
            {line}
          </div>
        ))}
      </div>
      <div className="scanline" />
    </div>
  );
};

const CAPABILITIES = [
  { 
    title: "Plan & Code", 
    desc: "Git, GitLab, GitHub, OpenStack, Jira, Bitbucket", 
    icon: Code,
    color: "text-blue-400",
    tools: ["Git", "GitLab", "OpenStack", "Jira"]
  },
  { 
    title: "Build & Test", 
    desc: "Jenkins, Gradle, Sonatype Nexus, Maven, JUnit, Selenium", 
    icon: Layers,
    color: "text-orange-400",
    tools: ["Jenkins", "Gradle", "Nexus", "Maven"]
  },
  { 
    title: "Release & Deploy", 
    desc: "AWS, Azure, Docker, Terraform, CloudFormation, Helm", 
    icon: Ship,
    color: "text-cyan-400",
    tools: ["AWS", "Azure", "Docker", "Terraform"]
  },
  { 
    title: "Operate & Monitor", 
    desc: "Kubernetes, Ansible, Chef, Grafana, Graylog, ELK Stack", 
    icon: Activity,
    color: "text-yellow-400",
    tools: ["K8s", "Ansible", "Chef", "Grafana"]
  },
  { 
    title: "Cloud & Virt", 
    desc: "AWS (EC2, S3, VPC), Azure, OpenStack, VMware", 
    icon: Cloud,
    color: "text-purple-400",
    tools: ["EC2", "S3", "VPC", "VMware"]
  },
  { 
    title: "Security & SRE", 
    desc: "Cybersecurity, Shield, IAM, Site Reliability Engineering", 
    icon: Shield,
    color: "text-red-400",
    tools: ["IAM", "Shield", "SRE", "Security"]
  },
  { 
    title: "Networking", 
    desc: "CCNA, TCP/IP, DNS, Load Balancing, VPC Peering", 
    icon: Network,
    color: "text-green-400",
    tools: ["CCNA", "TCP/IP", "DNS", "VPC"]
  },
  { 
    title: "Scripting", 
    desc: "Bash, Python, Shell Scripting, Automation Logic", 
    icon: TerminalIcon,
    color: "text-pink-400",
    tools: ["Bash", "Python", "Shell", "Linux"]
  }
];

const TOOLS_MARQUEE = [
  "AWS", "Azure", "Docker", "Kubernetes", "Terraform", "Jenkins", "Git", "Ansible", 
  "Grafana", "Prometheus", "Linux", "Python", "Bash", "Nginx", "Redis", "PostgreSQL",
  "GitHub", "GitLab", "Maven", "Gradle", "Nexus", "Chef", "Puppet", "ELK"
];

const PROJECTS = [
  {
    title: "AWS 3-Tier Architecture",
    description: "Designed and deployed a scalable 3-tier architecture using EC2, RDS, VPC, and Load Balancer. Automated infrastructure provisioning using Terraform.",
    tags: ["TERRAFORM", "AWS", "IaC"],
    image: "https://picsum.photos/seed/aws-infra/800/600",
    icon: Server,
    url: "https://github.com/bujji3619/terraform-3tier-architecture"
  },
  {
    title: "CI/CD Pipeline with Jenkins",
    description: "Built automated CI/CD pipelines integrating Jenkins, GitHub, and Terraform. Reduced manual deployment effort and improved efficiency.",
    tags: ["JENKINS", "CI/CD", "AUTOMATION"],
    image: "https://picsum.photos/seed/jenkins/800/600",
    icon: Zap,
    url: "https://github.com/bujji3619/Aws-Data-Pipeline-Using-Terraform-Jenkins-Project"
  },
  {
    title: "AWS S3 Static Website",
    description: "Deployed a highly available static website using AWS S3 with Terraform-based automation for consistent environment setup.",
    tags: ["AWS S3", "TERRAFORM"],
    image: "https://picsum.photos/seed/s3/800/600",
    icon: Globe,
    url: "https://github.com/bujji3619/terraform-s3-website"
  },
  {
    title: "Virtual Background Web App",
    description: "Developed a web application enabling real-time virtual background functionality using computer vision techniques.",
    tags: ["PYTHON", "WEB APP"],
    image: "https://picsum.photos/seed/vision/800/600",
    icon: Cpu,
    url: "https://github.com/bujji3619/virtual-background-app-full"
  }
];

export default function App() {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  return (
    <div className="min-h-screen bg-[#050a0a] text-white font-sans selection:bg-[#00f0ff] selection:text-[#050a0a]">
      {/* Header */}
      <nav className="fixed top-0 left-0 w-full z-50 border-b border-white/5 bg-[#050a0a]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="font-bold text-xl tracking-tighter text-[#00f0ff]">
            Gidugu Bujjibabu
          </div>
          <div className="hidden md:flex gap-10 text-[10px] uppercase tracking-[0.3em] font-mono font-medium">
            {['Summary', 'Skills', 'Projects', 'Education'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-[#00f0ff] transition-colors relative group">
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#00f0ff] transition-all group-hover:w-full" />
              </a>
            ))}
          </div>
          <a href="mailto:gidugubujjibabu207@gmail.com" className="px-6 py-2 bg-[#00f0ff] text-[#050a0a] text-[10px] uppercase tracking-widest font-bold rounded-md hover:shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all">
            Contact Me
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 px-6 text-center overflow-hidden">
        <motion.div style={{ opacity, scale }} className="relative z-10 max-w-4xl">
          <div className="inline-block px-4 py-1 rounded-full border border-[#ff9d00]/30 bg-[#ff9d00]/5 text-[#ff9d00] text-[10px] font-mono uppercase tracking-widest mb-8">
            DevOps Architect & Site Reliability Engineer
          </div>
          <h1 className="text-7xl md:text-9xl font-bold tracking-tighter leading-[0.85] mb-8">
            DevOps <span className="text-[#00f0ff]">Architect</span> <br /> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] to-[#ff9d00]">& Cloud Engineer</span>
          </h1>
          <p className="text-xl text-white/60 max-w-2xl mx-auto mb-12 leading-relaxed">
            Specializing in AWS, Terraform, and Jenkins to build high-availability systems. Recently completed an advanced DevOps & Cloud Engineering course.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <a href="https://github.com/bujji3619" target="_blank" rel="noopener noreferrer" className="btn-primary flex items-center gap-2">
              <Github size={16} /> GitHub Profile
            </a>
            <a href="https://drive.google.com/file/d/1XP_qrydRizEANGFYRAazzk3JKd4TZ-aa/view?usp=drivesdk" target="_blank" rel="noopener noreferrer" className="btn-secondary flex items-center gap-2">
              <ExternalLink size={16} /> Download Resume
            </a>
          </div>
        </motion.div>
        
        {/* Background Grid/Lines */}
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1a2a2a_1px,transparent_1px),linear-gradient(to_bottom,#1a2a2a_1px,transparent_1px)] bg-[size:40px_40px]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#00f0ff22,transparent_70%)]" />
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-30">
          <div className="text-[10px] uppercase tracking-[0.4em] font-mono">Scroll to explore</div>
          <div className="w-px h-12 bg-gradient-to-b from-[#00f0ff] to-transparent" />
        </div>
      </section>

      {/* Resilience Section */}
      <section id="summary" className="py-32 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Terminal />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-bold tracking-tighter mb-8">
              Bridging the gap between <span className="text-[#00f0ff]">Code and Infrastructure.</span>
            </h2>
            <p className="text-lg text-white/60 mb-8 leading-relaxed">
              I am a dedicated <span className="text-[#ff9d00]">DevOps Professional</span> who recently completed a comprehensive DevOps & Cloud Engineering program. I focus on automating the software delivery lifecycle and optimizing cloud resources.
            </p>
            <p className="text-lg text-white/60 mb-12 leading-relaxed">
              My expertise lies in AWS 3-Tier architectures, CI/CD pipeline automation with Jenkins, and Infrastructure as Code using Terraform.
            </p>
            <div className="grid grid-cols-2 gap-12 mb-12">
              <div>
                <div className="text-4xl font-bold text-[#00f0ff] mb-2">AWS/Azure</div>
                <div className="text-[10px] uppercase tracking-widest opacity-40 font-mono">Cloud Ecosystems</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-[#ff9d00] mb-2">99.9%</div>
                <div className="text-[10px] uppercase tracking-widest opacity-40 font-mono">Uptime Standard</div>
              </div>
            </div>
            <div className="p-6 rounded-xl border border-[#00f0ff]/20 bg-[#00f0ff]/5 backdrop-blur-sm">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 rounded-lg bg-[#00f0ff]/10 flex items-center justify-center">
                  <Award size={20} className="text-[#00f0ff]" />
                </div>
                <div>
                  <div className="text-[10px] text-[#00f0ff] uppercase tracking-widest font-mono">Featured Training</div>
                  <div className="text-lg font-bold">DevOps & Cloud Engineering</div>
                </div>
              </div>
              <p className="text-sm text-white/50 leading-relaxed">
                Mastered AWS infrastructure, Jenkins CI/CD, Terraform IaC, and Kubernetes orchestration through hands-on professional training.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tech Nebula Section */}
      <section id="skills" className="py-32 px-6 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <div className="text-[10px] text-[#ff9d00] uppercase tracking-[0.5em] font-mono mb-4">Capabilities</div>
            <h2 className="text-5xl md:text-6xl font-bold tracking-tighter uppercase">The Tech Nebula</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {CAPABILITIES.map((cap, i) => (
              <motion.div 
                key={cap.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="glass-card p-8 group relative overflow-hidden border-[#00f0ff]/5 hover:border-[#00f0ff]/20 transition-all"
              >
                <motion.div 
                  animate={{ 
                    y: [0, -6, 0],
                    rotate: [0, 3, -3, 0]
                  }}
                  transition={{ 
                    duration: 5, 
                    repeat: Infinity, 
                    ease: "easeInOut",
                    delay: i * 0.3
                  }}
                  className={cn("w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:bg-white/10 transition-colors shadow-inner", cap.color)}
                >
                  <cap.icon size={28} />
                </motion.div>
                <h3 className="text-lg font-bold mb-3 tracking-tight group-hover:text-[#00f0ff] transition-colors">{cap.title}</h3>
                <p className="text-[11px] text-white/40 leading-relaxed mb-6 h-12 overflow-hidden">{cap.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {cap.tools.map(tool => (
                    <span key={tool} className="text-[8px] font-mono px-1.5 py-0.5 rounded bg-white/5 border border-white/5 text-white/30 group-hover:text-white/60 transition-colors">
                      {tool}
                    </span>
                  ))}
                </div>
                
                <div className="absolute -right-2 -bottom-2 opacity-[0.02] group-hover:opacity-[0.06] transition-opacity pointer-events-none">
                  <cap.icon size={100} />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Tools Marquee */}
          <div className="relative w-full overflow-hidden py-10 border-y border-white/5 bg-white/[0.01]">
            <div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-[#050a0a] to-transparent z-10" />
            <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-[#050a0a] to-transparent z-10" />
            
            <motion.div 
              animate={{ x: [0, -1000] }}
              transition={{ 
                duration: 30, 
                repeat: Infinity, 
                ease: "linear" 
              }}
              className="flex gap-12 whitespace-nowrap items-center"
            >
              {[...TOOLS_MARQUEE, ...TOOLS_MARQUEE].map((tool, i) => (
                <span key={i} className="text-2xl font-bold tracking-tighter text-white/10 hover:text-[#00f0ff]/40 transition-colors cursor-default uppercase">
                  {tool}
                </span>
              ))}
            </motion.div>
          </div>

          <div className="mt-16 flex flex-wrap justify-center gap-4">
            {["Linux Administration", "Ansible", "Networking (VPC, DNS)", "Microservices Architecture", "Site Reliability", "Security Best Practices"].map((tag, i) => (
              <motion.span 
                key={tag} 
                animate={{ y: [0, -5, 0] }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity, 
                  delay: i * 0.2,
                  ease: "easeInOut"
                }}
                className="px-4 py-2 rounded-full border border-white/10 text-[10px] font-mono opacity-50 hover:opacity-100 hover:border-[#00f0ff] transition-all cursor-default bg-white/5"
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* Strategic Implementations */}
      <section id="projects" className="py-32 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-8">
          <div>
            <div className="text-[10px] text-[#00f0ff] uppercase tracking-[0.4em] font-mono mb-4">Case Studies</div>
            <h2 className="text-5xl md:text-6xl font-bold tracking-tighter uppercase">Strategic Implementations</h2>
          </div>
          <p className="text-white/40 text-sm max-w-md leading-relaxed">
            A curated selection of infrastructure projects focusing on zero-downtime deployments and massive scale-up capabilities.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {PROJECTS.map((project, i) => (
            <motion.div 
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card overflow-hidden group"
            >
              <div className="relative h-80 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050a0a] to-transparent opacity-80" />
                <div className="absolute top-6 left-6 flex gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-[9px] font-bold tracking-widest">{tag}</span>
                  ))}
                </div>
              </div>
              <div className="p-10">
                <h3 className="text-3xl font-bold mb-4 tracking-tight">{project.title}</h3>
                <p className="text-white/50 mb-8 leading-relaxed">{project.description}</p>
                <a href={project.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[#00f0ff] font-bold text-xs uppercase tracking-widest group/link">
                  View Infrastructure <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Background & Growth */}
      <section id="education" className="py-32 px-6 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold tracking-tighter mb-20 uppercase">Background & Growth</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
                <Cpu size={24} className="text-[#00f0ff]" />
              </div>
              <div>
                <div className="text-[10px] text-[#00f0ff] uppercase tracking-widest font-mono mb-2">Professional Training</div>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                  <h3 className="text-2xl font-bold tracking-tight">DevOps & Cloud Engineering Course</h3>
                  <span className="text-[10px] font-mono opacity-40 uppercase">Completed 2025</span>
                </div>
                <p className="text-white/50">Intensive training on AWS, Terraform, Jenkins, Docker, and Kubernetes.</p>
              </div>
            </div>
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
                <GraduationCap size={24} className="text-[#ff9d00]" />
              </div>
              <div>
                <div className="text-[10px] text-[#ff9d00] uppercase tracking-widest font-mono mb-2">Academic Journey</div>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                  <h3 className="text-2xl font-bold tracking-tight">Bachelor of Technology in Mechanical Engineering</h3>
                  <span className="text-[10px] font-mono opacity-40 uppercase">Graduated 2025</span>
                </div>
                <p className="text-white/50">Srinivasa Institute of Engineering and Technology</p>
                <div className="mt-4 inline-block px-3 py-1 rounded-md bg-white/5 text-[10px] font-mono text-[#00f0ff]">CGPA: 7.83</div>
              </div>
            </div>
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
                <Briefcase size={24} className="text-cyan-400" />
              </div>
              <div>
                <div className="text-[10px] text-cyan-400 uppercase tracking-widest font-mono mb-2">Pre-University</div>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                  <h3 className="text-2xl font-bold tracking-tight">Intermediate (MPC)</h3>
                  <span className="text-[10px] font-mono opacity-40 uppercase">2019 — 2021</span>
                </div>
                <p className="text-white/50">Vidhyanidhi Junior College</p>
                <div className="mt-4 inline-block px-3 py-1 rounded-md bg-white/5 text-[10px] font-mono text-cyan-400">Percentage: 54%</div>
              </div>
            </div>
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
                <Award size={24} className="text-[#00f0ff]" />
              </div>
              <div>
                <div className="text-[10px] text-[#00f0ff] uppercase tracking-widest font-mono mb-2">Certifications</div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    "CCNA, Linux Internships – Besant Technologies",
                    "Cybersecurity, AI/ML, RPA – EduSkills",
                    "Google AI, TensorFlow.js",
                    "Certified Cybersecurity Educator Professional (CCEP)"
                  ].map(cert => (
                    <div key={cert} className="p-4 rounded-lg border border-white/5 bg-white/[0.02] flex items-center gap-3 text-sm">
                      <CheckCircle2 size={16} className="text-[#00f0ff]" />
                      {cert}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="glass-card p-10 bg-[#00f0ff]/5 border-[#00f0ff]/20 flex flex-col justify-between">
            <div>
              <h3 className="text-3xl font-bold mb-6 tracking-tight">Ready to automate?</h3>
              <p className="text-white/60 leading-relaxed mb-8">
                I'm currently looking for new opportunities in junior DevOps or SRE roles where I can contribute to building reliable cloud systems.
              </p>
              <p className="text-xs text-white/40 mb-4">
                Contact me: <a href="mailto:gidugubujjibabu207@gmail.com" className="text-[#00f0ff] underline">gidugubujjibabu207@gmail.com</a> | +91 9063093319
              </p>
            </div>
            <a href="mailto:gidugubujjibabu207@gmail.com" className="w-full py-4 bg-[#050a0a] text-[#00f0ff] border border-[#00f0ff]/30 font-bold text-xs uppercase tracking-widest rounded-md hover:bg-[#00f0ff] hover:text-[#050a0a] transition-all text-center">
              Let's Talk
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="font-bold text-xl tracking-tighter text-[#00f0ff]">
            Gidugu Bujjibabu
          </div>
          <div className="flex flex-col md:flex-row items-center gap-4 text-[10px] font-mono uppercase tracking-widest opacity-40">
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#00f0ff] transition-colors">LinkedIn</a>
            <a href="https://github.com/bujji3619" target="_blank" rel="noopener noreferrer" className="hover:text-[#00f0ff] transition-colors">GitHub</a>
            <a href="mailto:gidugubujjibabu207@gmail.com" className="hover:text-[#00f0ff] transition-colors">Email</a>
            <span className="text-white/60">|</span>
            <a href="mailto:gidugubujjibabu207@gmail.com" className="text-[#00f0ff] hover:text-[#00f0ff]/80 transition-colors">gidugubujjibabu207@gmail.com</a>
            <span className="text-white/60">|</span>
            <a href="tel:+919063093319" className="hover:text-[#00f0ff] transition-colors">+91 9063093319</a>
          </div>
          <div className="text-[10px] font-mono opacity-20 uppercase tracking-widest">
            © 2026 GIDUGU BUJJIBABU. BUILT WITH NEON NOCTURNE.
          </div>
        </div>
      </footer>
    </div>
  );
}
