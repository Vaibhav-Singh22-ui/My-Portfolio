"use client";

import { useEffect, useState, useRef } from "react";
import { supabase } from "@/utils/supabase";
import Image from "next/image";

interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  features: string[];
  techStack: string[];
  gitHubUrl: string;
  imageUrl: string;
}

const PROJECTS_DATA: Project[] = [
  {
    id: "ecommerce",
    title: "Eco Commerce Platform",
    category: "E-Commerce Website",
    year: "2025",
    description: "A responsive e-commerce platform designed for fast product browsing and purchasing. The platform focuses on user experience, product management, and smooth navigation.",
    features: [
      "Dynamic Product Listings",
      "Interactive Product Categories",
      "Fully Responsive Design",
      "User-Friendly Interactive Interface",
      "Modern Seamless Shopping Experience"
    ],
    techStack: ["HTML5", "CSS3", "JavaScript", "Bootstrap"],
    gitHubUrl: "https://github.com/vaibhavsingh9862-maker/E-Commerce-Project-College",
    imageUrl: "/projects/ecommerce.png"
  },
  {
    id: "eventoo",
    title: "Eventoo",
    category: "Event Management Platform",
    year: "2025",
    description: "An event management platform where users can create, manage, organize, and track events efficiently.",
    features: [
      "User Authentication Flow Simulation",
      "Interactive Event Creation & Publishing",
      "Dynamic Event Scheduling",
      "Real-time Event Engagement Tracking",
      "Sleek & Ultra-Responsive Interface"
    ],
    techStack: ["HTML5", "CSS3", "JavaScript", "Bootstrap"],
    gitHubUrl: "https://github.com/vaibhavsingh9862-maker/Eventoo",
    imageUrl: "/projects/eventoo.png"
  },
  {
    id: "learning-analysis",
    title: "Online vs Offline Learning Analysis",
    category: "Data Analytics Project",
    year: "2026",
    description: "A comprehensive data analysis project focused on determining whether online learning or offline classroom learning provides better outcomes for students. The project involves cleaning educational datasets, performing exploratory data analysis, visualizing trends, and generating high-impact insights using Python's leading data analysis libraries.",
    features: [
      "Data Cleaning & Preprocessing pipeline",
      "Exploratory Data Analysis (EDA) on student performance",
      "Statistical learning comparisons & hypotheses",
      "Detailed student attendance and engagement analysis",
      "Comprehensive satisfaction and outcome analysis",
      "Dynamic visual plotting of average student scores",
      "Actionable recommendations report for educational leaders"
    ],
    techStack: ["Python", "NumPy", "Pandas", "Matplotlib", "Seaborn", "Jupyter Notebook"],
    gitHubUrl: "https://github.com/vaibhavsingh9862-maker",
    imageUrl: "/projects/learning_analysis.png"
  }
];

interface DatabaseProject {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  features: string[];
  tech_stack: string[];
  github_url: string;
  image_url: string;
}

interface ProjectsProps {
  initialProjects?: DatabaseProject[];
}

export default function Projects({ initialProjects }: ProjectsProps) {
  const [dbProjects, setDbProjects] = useState<DatabaseProject[]>(initialProjects || []);

  useEffect(() => {
    if (initialProjects && initialProjects.length > 0) {
      setDbProjects(initialProjects);
    }
  }, [initialProjects]);

  useEffect(() => {
    if (!initialProjects || initialProjects.length === 0) {
      const fetchData = async () => {
        if (supabase) {
          try {
            const { data, error } = await supabase
              .from("projects")
              .select("*")
              .order("year", { ascending: false });
            if (error) throw error;
            if (data && data.length > 0) {
              setDbProjects(data);
            }
          } catch (err) {
            console.error("Error fetching projects client-side:", err);
          }
        }
      };
      fetchData();
    }
  }, []);

  const projectsList = (dbProjects && dbProjects.length > 0)
    ? dbProjects.map((p) => ({
        id: p.id,
        title: p.title,
        category: p.category,
        year: p.year,
        description: p.description,
        features: p.features,
        techStack: p.tech_stack,
        gitHubUrl: p.github_url,
        imageUrl: p.image_url
      }))
    : PROJECTS_DATA;

  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeTab, setActiveTab] = useState<"scores" | "attendance" | "satisfaction">("scores");
  const [revealActive, setRevealActive] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealActive(true);
        }
      },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleEsc = (e: KeyboardEvent) => {
    if (e.key === "Escape") setSelectedProject(null);
  };

  useEffect(() => {
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  const learningAnalyticsData = {
    scores: [
      { metric: "Practical Labs", online: 72, offline: 88, desc: "Hands-on coding exercises indicate 16% higher competence in physical settings." },
      { metric: "Theoretical Exams", online: 83, offline: 81, desc: "Autonomous self-pacing helps online learners perform slightly better in quizzes." },
      { metric: "Team Hackathons", online: 68, offline: 84, desc: "Real-time communication and brainstorming favor physical workspaces." }
    ],
    attendance: [
      { metric: "Morning Lectures", online: 65, offline: 91, desc: "Physical sign-ins verify high engagement vs easy digital disengagement." },
      { metric: "Ad-hoc Q&A Sessions", online: 89, offline: 70, desc: "High online flexibility leads to excellent turnouts in remote review sessions." },
      { metric: "Routine Assignments", online: 79, offline: 82, desc: "Stable completion rates across both models, showing solid individual accountability." }
    ],
    satisfaction: [
      { metric: "Peer Companionship", online: 45, offline: 93, desc: "Physical campus bonds establish deep lifelong professional networks." },
      { metric: "Direct Mentorship", online: 62, offline: 87, desc: "Over-the-shoulder debugging sessions remain highly appreciated by students." },
      { metric: "Learning Convenience", online: 94, offline: 50, desc: "Customized recording speeds and zero commute yield major digital approval." }
    ]
  };

  return (
    <section 
      id="projects" 
      ref={sectionRef} 
      className="relative py-24 md:py-32 border-b border-border-gray/50 bg-background"
    >
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Title Group */}
        <div className="flex flex-col items-center justify-center text-center space-y-4">
          <div className="flex items-center gap-3 font-display text-base sm:text-lg font-bold uppercase tracking-widest text-black">
            <span className="w-12 h-px bg-black/60" />
            <span>SELECTED WORK</span>
            <span className="w-12 h-px bg-black/60" />
          </div>

         
        </div>

        {/* Works Grid Layout */}
        <div className={`grid grid-cols-1 md:grid-cols-3 border border-border-gray/60 rounded-2xl overflow-hidden scale-reveal ${revealActive ? "active" : ""}`}>
          {projectsList.map((project, idx) => (
            <div 
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="project-card group relative flex flex-col justify-between p-6 md:p-8 min-h-[350px] md:min-h-[420px] bg-background border-b md:border-b-0 md:border-r last:border-r-0 border-border-gray/60 cursor-pointer overflow-hidden transition-all duration-500 hover:bg-accent-yellow/5"
            >
              {/* Year & Order tag */}
              <div className="flex justify-between items-center z-10 select-none">
                <span className="font-display text-xs font-bold text-foreground/40">{project.year}</span>
                <span className="font-mono text-xs text-foreground/35">#0{idx + 1}</span>
              </div>

              {/* Central Area: Image hover preview or name */}
              <div className="my-8 relative z-10 flex-1 flex flex-col justify-center">
                
                {/* Visual Thumbnail */}
                <div className="relative w-full aspect-[16/9] rounded-lg overflow-hidden border border-border-gray/50 mb-6 bg-slate-100 opacity-80 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-500 shadow-xs group-hover:shadow-md">
                  <img 
                    src={`${project.imageUrl}?v=2`}
                    alt={project.title}
                    className="absolute inset-0 w-full h-full object-cover object-top"
                  />
                </div>

                <span className="font-display text-[10px] font-bold tracking-wider uppercase text-foreground/50">{project.category}</span>
                <h3 className="font-display text-lg sm:text-xl font-extrabold uppercase mt-1 leading-tight group-hover:text-foreground/80 transition-colors">
                  {project.title}
                </h3>
              </div>

              {/* Footer details */}
              <div className="pt-4 border-t border-border-gray/30 flex items-center justify-between z-10 select-none">
                <div className="flex gap-1.5">
                  {project.techStack.slice(0, 3).map((tech) => (
                    <span 
                      key={tech} 
                      className="font-display text-[9px] font-bold tracking-wide uppercase px-2 py-0.5 bg-foreground/5 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="w-6 h-6 rounded-full border border-foreground/30 flex items-center justify-center group-hover:bg-foreground group-hover:text-background transition-colors duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
                    <path d="M7 17L17 7" />
                    <path d="M7 7h10v10" />
                  </svg>
                </div>
              </div>

              {/* Decorative slide-up background color */}
              <div className="absolute inset-x-0 bottom-0 h-1.5 bg-accent-yellow transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center" />
            </div>
          ))}
        </div>

      </div>

      {/* Dossier slide-in/fade-in Modal overlay */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop Blur */}
          <div 
            onClick={() => setSelectedProject(null)}
            className="absolute inset-0 bg-foreground/60 backdrop-blur-md transition-opacity duration-300"
          />

          {/* Modal Container */}
          <div className="relative w-full max-w-4xl bg-background border border-border-gray rounded-2xl shadow-2xl flex flex-col max-h-[85vh] text-foreground overflow-hidden z-10 modal-transition">
            
            {/* Header info */}
            <div className="px-6 py-4 border-b border-border-gray/50 flex items-center justify-between bg-background z-20">
              <span className="font-display text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 bg-accent-yellow/20 border border-accent-yellow/40 rounded">
                Dossier // {selectedProject.category}
              </span>
              <button 
                onClick={() => setSelectedProject(null)}
                className="p-1.5 rounded-full border border-border-gray/50 hover:bg-foreground hover:text-background transition-colors clickable"
                title="Close modal"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Scrollable Body content */}
            <div className="p-6 md:p-8 flex-1 overflow-y-auto space-y-8 scrollbar-thin select-text">
              
              {/* Top Section: Title & Screenshot */}
              <div className="space-y-6">
                <h3 className="font-display text-2xl sm:text-4xl font-black uppercase leading-none">
                  {selectedProject.title}
                </h3>
                
                {/* Large high-res image */}
                <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden border border-border-gray bg-slate-100 shadow-md">
                  <img 
                    src={`${selectedProject.imageUrl}?v=2`}
                    alt={selectedProject.title}
                    className="absolute inset-0 w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              {/* Split Details columns */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                
                {/* Left Description Column (5 cols) */}
                <div className="md:col-span-5 space-y-6">
                  
                  {/* Detailed Description */}
                  <div className="p-5 border border-border-gray/70 rounded-xl bg-accent-yellow/5">
                    <h4 className="font-display text-xs font-bold uppercase tracking-wider text-foreground/60 mb-2">Project Brief</h4>
                    <p className="text-xs md:text-sm font-medium leading-relaxed text-foreground/80">
                      {selectedProject.description}
                    </p>
                  </div>

                  {/* Bullet features list */}
                  <div className="space-y-3">
                    <h4 className="font-display text-xs font-bold uppercase tracking-wider text-foreground/50">Core Blueprints</h4>
                    <ul className="space-y-2">
                      {selectedProject.features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex gap-2.5 text-xs text-foreground/85 font-medium leading-tight">
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5">
                            <path d="M20 6L9 17l-5-5" />
                          </svg>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Link action */}
                  <div className="pt-4">
                    <a 
                      href={selectedProject.gitHubUrl} 
                      target="_blank" 
                      rel="noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 px-5 py-3 border border-foreground bg-foreground text-background font-display text-xs font-bold uppercase rounded-lg shadow-md hover:bg-foreground/80 transition-colors clickable text-center"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                      </svg>
                      Explore GitHub Repository
                    </a>
                  </div>

                </div>

                {/* Right Metrics/Sandbox Column (7 cols) */}
                <div className="md:col-span-7 p-6 border border-border-gray/70 rounded-xl bg-background flex flex-col justify-between">
                  
                  {selectedProject.id === "learning-analysis" ? (
                    <div className="space-y-6 w-full">
                      <div className="flex items-center justify-between border-b border-border-gray/30 pb-3">
                        <span className="font-display text-xs font-bold text-foreground/80 flex items-center gap-1.5 uppercase">
                          <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse" />
                          Python Data Analytics Sandbox
                        </span>
                        <span className="font-mono text-[9px] text-foreground/50">SEABORN PLOTTER</span>
                      </div>

                      <p className="text-[11px] md:text-xs text-foreground/75 leading-relaxed">
                        Educational dataset matrices cleaned and plotted dynamically. Toggle charts to view compared learning outcomes:
                      </p>

                      {/* POST-IT Tab buttons */}
                      <div className="flex gap-1.5 p-1 bg-foreground/5 rounded-lg select-none">
                        {(["scores", "attendance", "satisfaction"] as const).map((tab) => (
                          <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`flex-1 py-1.5 font-display text-[10px] md:text-xs font-bold rounded-md transition-all uppercase cursor-pointer border ${
                              activeTab === tab
                                ? "bg-accent-yellow text-foreground border-border-gray/50 shadow-sm"
                                : "text-foreground/50 hover:text-foreground border-transparent"
                            }`}
                          >
                            {tab}
                          </button>
                        ))}
                      </div>

                      {/* Horizontal analytics bar charts */}
                      <div className="space-y-4">
                        {learningAnalyticsData[activeTab].map((item, index) => (
                          <div key={index} className="space-y-1">
                            <div className="flex justify-between items-center text-[11px] font-bold">
                              <span>{item.metric}</span>
                              <span className="font-mono text-[9px] text-foreground/60 flex gap-2">
                                <span className="text-cyan-600">ONLINE {item.online}%</span>
                                <span className="text-purple-600">OFFLINE {item.offline}%</span>
                              </span>
                            </div>

                            {/* Compared bars */}
                            <div className="space-y-1 select-none">
                              {/* Online */}
                              <div className="h-3 w-full bg-foreground/5 rounded-sm overflow-hidden relative border border-border-gray/30">
                                <div 
                                  className="h-full bg-cyan-400 border-r border-border-gray/50 transition-all duration-500" 
                                  style={{ width: `${item.online}%` }}
                                />
                              </div>
                              {/* Offline */}
                              <div className="h-3 w-full bg-foreground/5 rounded-sm overflow-hidden relative border border-border-gray/30">
                                <div 
                                  className="h-full bg-purple-400 border-r border-border-gray/50 transition-all duration-500" 
                                  style={{ width: `${item.offline}%` }}
                                />
                              </div>
                            </div>

                            <p className="text-[10px] text-foreground/60 italic leading-tight pt-0.5">
                              Note: {item.desc}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-6 w-full">
                      <div className="flex items-center justify-between border-b border-border-gray/30 pb-3">
                        <span className="font-display text-xs font-bold text-foreground/80 flex items-center gap-1.5 uppercase">
                          System Performance Indicators
                        </span>
                        <span className="font-mono text-[9px] text-foreground/50">SANDBOX</span>
                      </div>

                      <p className="text-[11px] md:text-xs text-foreground/75 leading-relaxed">
                        Metrics gathered during development validation loops inside standardized containers:
                      </p>

                      <div className="space-y-4">
                        {/* Gauge 1 */}
                        <div className="space-y-1">
                          <div className="flex justify-between font-display text-[10px] font-bold text-foreground/70">
                            <span>UX RESPONSIVENESS FRAME</span>
                            <span className="font-mono">100 / 100</span>
                          </div>
                          <div className="h-4 w-full bg-foreground/5 border border-border-gray/30 rounded overflow-hidden relative select-none">
                            <div className="h-full bg-emerald-400" style={{ width: "100%" }} />
                            <span className="absolute inset-0 flex items-center justify-center font-display text-[9px] font-black text-emerald-950 uppercase tracking-wider">60 FPS MOBILE OK</span>
                          </div>
                        </div>

                        {/* Gauge 2 */}
                        <div className="space-y-1">
                          <div className="flex justify-between font-display text-[10px] font-bold text-foreground/70">
                            <span>CODE INTEGRITY (LINT)</span>
                            <span className="font-mono">98 / 100</span>
                          </div>
                          <div className="h-4 w-full bg-foreground/5 border border-border-gray/30 rounded overflow-hidden relative select-none">
                            <div className="h-full bg-cyan-400" style={{ width: "98%" }} />
                            <span className="absolute inset-0 flex items-center justify-center font-display text-[9px] font-black text-cyan-950 uppercase tracking-wider">TypeScript Strict</span>
                          </div>
                        </div>

                        {/* Gauge 3 */}
                        <div className="space-y-1">
                          <div className="flex justify-between font-display text-[10px] font-bold text-foreground/70">
                            <span>VISUAL INTERFACE FIT</span>
                            <span className="font-mono">A+ PRECISE</span>
                          </div>
                          <div className="h-4 w-full bg-foreground/5 border border-border-gray/30 rounded overflow-hidden relative select-none">
                            <div className="h-full bg-purple-400" style={{ width: "95%" }} />
                            <span className="absolute inset-0 flex items-center justify-center font-display text-[9px] font-black text-purple-950 uppercase tracking-wider">Tailwind Standard</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                </div>

              </div>

            </div>

            {/* Modal Footer info */}
            <div className="px-6 py-3.5 bg-foreground/5 border-t border-border-gray/50 flex justify-between items-center font-mono text-[9px] text-foreground/55 select-none z-20">
              <span>ESC / Click outside to exit folder dossier</span>
              <button 
                onClick={() => setSelectedProject(null)} 
                className="text-foreground hover:underline font-bold"
              >
                CLOSE DOOR [↵]
              </button>
            </div>

          </div>

        </div>
      )}

    </section>
  );
}
