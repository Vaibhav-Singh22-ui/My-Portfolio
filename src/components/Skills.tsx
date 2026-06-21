"use client";

import { useEffect, useRef, useState } from "react";
import { supabase } from "@/utils/supabase";

interface SkillCategory {
  title: string;
  skills: string[];
}

const SKILLS_DATA: SkillCategory[] = [
  {
    title: "Frontend Development",
    skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Bootstrap", "Responsive Web Design"]
  },
  {
    title: "Programming Languages",
    skills: ["C", "C++", "Python", "JavaScript"]
  },
  {
    title: "Data Analytics",
    skills: ["NumPy", "Pandas", "Matplotlib", "Seaborn", "Power BI", "Data Cleaning", "Data Visualization", "Exploratory Data Analysis (EDA)"]
  },
  {
    title: "Tools & Technologies",
    skills: ["Git", "GitHub", "VS Code", "Power BI"]
  },
  {
    title: "Soft Skills",
    skills: ["Problem Solving", "Teamwork", "Creativity", "Leadership", "Communication", "Quick Learning"]
  }
];

interface DatabaseSkill {
  title: string;
  skills: string[];
  display_order: number;
}

interface SkillsProps {
  initialSkills?: DatabaseSkill[];
}

export default function Skills({ initialSkills }: SkillsProps) {
  const [skillsData, setSkillsData] = useState<DatabaseSkill[]>(initialSkills || []);

  useEffect(() => {
    if (initialSkills && initialSkills.length > 0) {
      setSkillsData(initialSkills);
    }
  }, [initialSkills]);

  useEffect(() => {
    if (!initialSkills || initialSkills.length === 0) {
      const fetchData = async () => {
        if (supabase) {
          try {
            const { data, error } = await supabase
              .from("skills")
              .select("*")
              .order("display_order", { ascending: true });
            if (error) throw error;
            if (data && data.length > 0) {
              setSkillsData(data);
            }
          } catch (err) {
            console.error("Error fetching skills client-side:", err);
          }
        }
      };
      fetchData();
    }
  }, []);

  const skillsList = (skillsData && skillsData.length > 0)
    ? skillsData
    : SKILLS_DATA;

  const [revealActive, setRevealActive] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealActive(true);
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section 
      id="skills" 
      ref={sectionRef} 
      className="relative py-24 md:py-32 border-b border-border-gray/50 bg-background"
    >
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Section Title */}
        <div className="w-full flex flex-col items-center justify-center text-center">
          <div className="flex items-center gap-3 font-display text-base sm:text-lg font-bold uppercase tracking-widest text-black">
            <span className="w-12 h-px bg-black/60" />
            <span>SKILLS & EXPERTISE</span>
            <span className="w-12 h-px bg-black/60" />
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
          {skillsList.map((category, idx) => (
            <div 
              key={idx}
              className={`group relative overflow-hidden p-6 border border-border-gray/60 rounded-xl bg-background hover:shadow-md hover:bg-accent-yellow/5 transition-all duration-300 transform scale-reveal ${revealActive ? "active" : ""}`}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              {/* Category Header */}
              <div className="flex items-center justify-between border-b border-border-gray/40 pb-3 mb-4 select-none">
                <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-foreground">
                  {category.title}
                </h3>
                <span className="font-mono text-[10px] text-foreground/35">CATE-0{idx + 1}</span>
              </div>

              {/* Skills Tags */}
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, sIdx) => (
                  <span 
                    key={sIdx}
                    className="px-3 py-1 bg-foreground/5 border border-border-gray/30 hover:border-foreground/80 hover:bg-foreground/10 rounded-md font-sans text-xs font-semibold text-foreground/80 transition-all duration-200 select-all"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Decorative slide-up border */}
              <div className="absolute inset-x-0 bottom-0 h-1 bg-accent-yellow transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center" />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
