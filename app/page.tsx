"use client"

import { useState } from "react"
import { Menu, X, Github, Linkedin, Mail, ExternalLink } from "lucide-react"

export default function Home() {
  const [activeSection, setActiveSection] = useState("about")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navigation = [
    { label: "About", id: "about" },
    { label: "Experience", id: "experience" },
    { label: "Projects", id: "projects" },
    { label: "Skills", id: "skills" },
    { label: "Achievements", id: "achievements" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-card text-foreground">
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <div className="text-2xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                Shubham
              </div>
              <div className="text-xs text-muted-foreground font-medium">Full Stack Engineer</div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex gap-8">
              {navigation.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`text-sm font-medium transition-all duration-300 pb-2 border-b-2 ${
                    activeSection === item.id
                      ? "text-accent border-accent"
                      : "text-muted-foreground border-transparent hover:text-foreground hover:border-muted"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover:bg-secondary rounded-lg transition-colors"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav className="md:hidden mt-6 flex flex-col gap-2 pb-4">
              {navigation.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveSection(item.id)
                    setMobileMenuOpen(false)
                  }}
                  className={`text-left px-4 py-3 rounded-lg transition-all ${
                    activeSection === item.id
                      ? "bg-gradient-to-r from-primary/20 to-accent/20 text-accent border border-accent/30"
                      : "hover:bg-secondary text-muted-foreground"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-32">
        {/* Hero Section */}
        <section className="mb-24">
          <div className="mb-12">
            <h1 className="text-6xl md:text-7xl font-bold mb-8 text-balance leading-tight">
              Cloud-Focused <br />
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                Full Stack Engineer
              </span>
            </h1>
            <p className="text-lg text-muted-foreground mb-10 max-w-2xl leading-relaxed">
              Building scalable, high-performance web and mobile products with React, Next.js, Node.js, and AWS.
              Specializing in cloud architecture, DevOps automation, and infrastructure optimization.
            </p>
          </div>

          <div className="flex gap-4 flex-wrap">
            <a
              href="mailto:skmaurya9721@gmail.com"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-accent text-primary-foreground px-8 py-4 rounded-xl font-semibold hover:shadow-lg hover:shadow-primary/30 transition-all duration-300 transform hover:scale-105"
            >
              <Mail size={20} />
              Get in touch
            </a>
            <a
              href="https://github.com/shubhammaurya123"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-2 border-accent text-accent px-8 py-4 rounded-xl font-semibold hover:bg-accent/10 transition-all duration-300"
            >
              <Github size={20} />
              GitHub Profile
            </a>
          </div>
        </section>

        {/* About Section */}
        {activeSection === "about" && (
          <section className="mb-24 animate-in fade-in duration-500">
            <h2 className="text-4xl font-bold mb-12 text-balance">About Me</h2>
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p className="text-base md:text-lg">
                I'm a Digital Specialist Engineer at <span className="text-accent font-semibold">Infosys</span> working
                on energy sector solutions. With over 2 years of professional experience, I've architected scalable web
                applications, optimized cloud infrastructure, and led performance improvements that directly impact
                business metrics.
              </p>
              <p className="text-base md:text-lg">
                My expertise spans the full stack with a strategic focus on cloud architecture, DevOps practices, and
                performance optimization. I've consistently delivered solutions that reduce infrastructure costs by
                15-20% and improve application response times by 25%+.
              </p>
              <p className="text-base md:text-lg">
                Beyond work, I'm deeply passionate about competitive programming with{" "}
                <span className="text-accent font-semibold">2000+ problems solved</span>
                and a <span className="text-accent font-semibold">LeetCode rating of 1932</span>. I love mentoring
                junior engineers and establishing coding standards across teams.
              </p>
            </div>
          </section>
        )}

        {/* Experience Section */}
        {activeSection === "experience" && (
          <section className="mb-24 animate-in fade-in duration-500">
            <h2 className="text-4xl font-bold mb-12 text-balance">Experience</h2>
            <div className="space-y-12">
              {[
                {
                  role: "Digital Specialist Engineer",
                  company: "Infosys",
                  period: "Nov 2024 – Present",
                  location: "Pune, India",
                  highlights: [
                    "Optimized client application performance, improving response times by 25%",
                    "Reduced infrastructure costs by 15% through right-sizing and autoscaling",
                    "Standardized Docker-based deployments and automated CI/CD pipelines",
                    "Designed cloud-first resilient solutions on AWS with observability",
                  ],
                },
                {
                  role: "Software Developer",
                  company: "Vidyayatan Technology",
                  period: "Feb 2024 – Nov 2024",
                  location: "Bhopal, MP",
                  highlights: [
                    "Built web and mobile platform for farm labour management",
                    "Implemented GPS tracking, blacklist features, and incident reporting",
                    "Reduced platform costs by 20% through AWS Lambda optimization",
                    "Optimized UI load time by 30% through code-splitting and lazy-loading",
                  ],
                },
                {
                  role: "Frontend Developer Intern",
                  company: "Lio Technology",
                  period: "May 2023 – Feb 2024",
                  location: "Bangalore, India",
                  highlights: [
                    "Built intuitive calendar view improving scheduling efficiency by 12%",
                    "Integrated PDF generation reducing latency by 30%",
                    "Delivered customizable app-settings panel and automation module",
                  ],
                },
              ].map((exp, idx) => (
                <div
                  key={idx}
                  className="group relative border-l-2 border-accent pl-8 pb-2 transition-all duration-300"
                >
                  <div className="absolute -left-4 top-0 w-6 h-6 bg-gradient-to-br from-primary to-accent rounded-full border-2 border-background" />
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-3">
                    <div>
                      <h3 className="text-2xl font-bold text-foreground">{exp.role}</h3>
                      <p className="text-accent font-semibold text-lg">{exp.company}</p>
                    </div>
                    <span className="text-sm text-muted-foreground mt-2 md:mt-1 whitespace-nowrap">{exp.period}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4 font-medium">{exp.location}</p>
                  <ul className="space-y-3">
                    {exp.highlights.map((highlight, i) => (
                      <li key={i} className="flex gap-3 text-muted-foreground text-sm md:text-base group">
                        <span className="text-accent font-bold mt-0.5 flex-shrink-0">→</span>
                        <span className="group-hover:text-accent transition-colors">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Projects Section */}
        {activeSection === "projects" && (
          <section className="mb-24 animate-in fade-in duration-500">
            <h2 className="text-4xl font-bold mb-12 text-balance">Projects</h2>
            <div className="grid gap-6 md:gap-8">
              {[
                {
                  title: "Booking System App",
                  description:
                    "Hotel booking platform enabling city-based hotel discovery with efficient search and smooth UX.",
                  tags: ["ReactJS", "Redux", "Node.js", "Express", "MongoDB"],
                  link: "#",
                },
                {
                  title: "Farm Labour Management Platform",
                  description:
                    "Web and mobile platform with role-based access, GPS tracking, and incident reporting for farm operations.",
                  tags: ["Next.js", "React", "Spring Boot", "AWS", "Docker"],
                  link: "#",
                },
                {
                  title: "Calendar & Scheduling System",
                  description:
                    "Intuitive calendar interface with meeting scheduling automation and performance optimizations.",
                  tags: ["ReactJS", "Material-UI", "Firebase", "TypeScript"],
                  link: "#",
                },
              ].map((project, idx) => (
                <div
                  key={idx}
                  className="group relative border border-border rounded-xl p-8 hover:border-accent/60 transition-all duration-300 bg-card/40 hover:bg-card/80 cursor-pointer overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-2xl font-bold text-foreground">{project.title}</h3>
                      <ExternalLink
                        size={24}
                        className="text-muted-foreground group-hover:text-accent transition-colors flex-shrink-0"
                      />
                    </div>
                    <p className="text-muted-foreground mb-6 text-base leading-relaxed">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1.5 bg-accent/10 text-accent text-xs font-semibold rounded-full border border-accent/20 group-hover:bg-accent/20 transition-all"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills Section */}
        {activeSection === "skills" && (
          <section className="mb-24 animate-in fade-in duration-500">
            <h2 className="text-4xl font-bold mb-12 text-balance">Technical Skills</h2>
            <div className="grid md:grid-cols-2 gap-12">
              {[
                {
                  category: "Frontend",
                  skills: [
                    "React",
                    "Next.js",
                    "Angular",
                    "TypeScript",
                    "Material-UI",
                    "ShadCN",
                    "Tailwind CSS",
                    "Redux",
                    "Zustand",
                  ],
                },
                {
                  category: "Backend",
                  skills: ["Node.js", "Express", "NestJS", "Java", "Spring Boot", "Microservices"],
                },
                {
                  category: "Cloud & DevOps",
                  skills: ["AWS (Lambda, EC2, S3)", "Docker", "CI/CD Pipelines", "Observability", "Kubernetes"],
                },
                {
                  category: "Databases",
                  skills: ["MySQL", "MongoDB", "PostgreSQL", "Firebase"],
                },
              ].map((skillGroup, idx) => (
                <div key={idx} className="group">
                  <h3 className="text-lg font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-6">
                    {skillGroup.category}
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {skillGroup.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-4 py-2.5 bg-gradient-to-br from-primary/10 to-accent/10 text-secondary-foreground rounded-lg font-semibold text-sm border border-primary/20 hover:border-accent/40 transition-all duration-300 hover:bg-primary/20"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Achievements Section */}
        {activeSection === "achievements" && (
          <section className="mb-24 animate-in fade-in duration-500">
            <h2 className="text-4xl font-bold mb-12 text-balance">Achievements & Stats</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  stat: "2000+",
                  label: "Coding Problems Solved",
                },
                {
                  stat: "Rank 1494",
                  label: "Global Rank in Google Kickstart",
                },
                {
                  stat: "500+",
                  label: "LeetCode Problems (Rating: 1932)",
                },
                {
                  stat: "800+",
                  label: "Codeforces Problems (Rating: 1403)",
                },
                {
                  stat: "25%",
                  label: "App Response Time Improvement",
                },
                {
                  stat: "15%",
                  label: "Infrastructure Cost Reduction",
                },
              ].map((achievement, idx) => (
                <div
                  key={idx}
                  className="group border border-border rounded-xl p-8 bg-gradient-to-br from-card/60 to-card/40 hover:border-accent/40 hover:from-primary/5 hover:to-accent/5 transition-all duration-300"
                >
                  <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-3">
                    {achievement.stat}
                  </div>
                  <p className="text-muted-foreground group-hover:text-secondary-foreground transition-colors">
                    {achievement.label}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-gradient-to-t from-card/30 to-transparent py-16 mt-32">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-12 mb-12">
            <div className="max-w-md">
              <h3 className="text-2xl font-bold mb-4 text-balance">Let's connect and create something great</h3>
              <p className="text-muted-foreground leading-relaxed">
                Open to interesting opportunities and innovative projects. Reach out anytime!
              </p>
            </div>
            <div className="flex gap-4">
              <a
                href="mailto:skmaurya9721@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 hover:bg-primary/10 rounded-lg transition-all duration-300 text-foreground hover:text-accent border border-transparent hover:border-accent/30"
                aria-label="Email"
              >
                <Mail size={24} />
              </a>
              <a
                href="https://github.com/shubhammaurya123"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 hover:bg-primary/10 rounded-lg transition-all duration-300 text-foreground hover:text-accent border border-transparent hover:border-accent/30"
                aria-label="GitHub"
              >
                <Github size={24} />
              </a>
              <a
                href="https://linkedin.com/in/shubham-maurya"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 hover:bg-primary/10 rounded-lg transition-all duration-300 text-foreground hover:text-accent border border-transparent hover:border-accent/30"
                aria-label="LinkedIn"
              >
                <Linkedin size={24} />
              </a>
            </div>
          </div>
          <div className="border-t border-border pt-8">
            <p className="text-center text-sm text-muted-foreground">
              © 2025 Shubham Kumar Maurya • Full Stack Engineer
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
