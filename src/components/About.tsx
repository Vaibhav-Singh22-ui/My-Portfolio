"use client";

import { useEffect, useRef, useState } from "react";
import { supabase } from "@/utils/supabase";
import { Code, Cpu, GraduationCap, Sparkles } from "lucide-react";

interface AboutCardData {
  icon: string;
  title: string;
  desc_text: string;
}

interface AboutProps {
  initialAboutCards?: AboutCardData[];
}

const ICON_MAP: Record<string, React.ReactNode> = {
  Code: <Code className="w-5 h-5 text-foreground" />,
  Cpu: <Cpu className="w-5 h-5 text-foreground" />,
  GraduationCap: <GraduationCap className="w-5 h-5 text-foreground" />,
  Sparkles: <Sparkles className="w-5 h-5 text-foreground" />,
};

const STATIC_CARDS = [
  {
    icon: <Code className="w-5 h-5 text-foreground" />,
    title: "Software Dev",
    desc: "Building clean, fast, and structured interfaces using React, Next.js, and TypeScript."
  },
  {
    icon: <Cpu className="w-5 h-5 text-foreground" />,
    title: "Data Analytics",
    desc: "Extracting insights and statistical plots using NumPy, Pandas, Matplotlib, and Seaborn."
  },
  {
    icon: <GraduationCap className="w-5 h-5 text-foreground" />,
    title: "B.Tech Studies",
    desc: "Pursuing Computer Science B.Tech at Geeta University (2025-2029) with a 8.0 CGPA."
  },
  {
    icon: <Sparkles className="w-5 h-5 text-foreground" />,
    title: "Problem Solver",
    desc: "Participating in hackathons and coding events to create web solutions."
  }
];

export default function About({ initialAboutCards }: AboutProps) {
  const [active, setActive] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [aboutCards, setAboutCards] = useState<AboutCardData[]>(initialAboutCards || []);

  useEffect(() => {
    if (initialAboutCards && initialAboutCards.length > 0) {
      setAboutCards(initialAboutCards);
    }
  }, [initialAboutCards]);

  useEffect(() => {
    if (!initialAboutCards || initialAboutCards.length === 0) {
      const fetchData = async () => {
        if (supabase) {
          try {
            const { data, error } = await supabase
              .from("about_cards")
              .select("*")
              .order("display_order", { ascending: true });
            if (error) throw error;
            if (data && data.length > 0) {
              setAboutCards(data);
            }
          } catch (err) {
            console.error("Error fetching about cards client-side:", err);
          }
        }
      };
      fetchData();
    }
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const cards = (aboutCards && aboutCards.length > 0)
    ? aboutCards.map((card) => ({
        icon: ICON_MAP[card.icon] || <Code className="w-5 h-5 text-foreground" />,
        title: card.title,
        desc: card.desc_text
      }))
    : STATIC_CARDS;

  return (
    <section 
      id="about" 
      ref={sectionRef} 
      className="relative py-24 md:py-32 border-b border-border-gray/50 overflow-hidden bg-background"
    >
      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        
        {/* Top Section Header */}
        <div className="w-full flex flex-col items-center justify-center text-center">
          <div className="flex items-center gap-3 font-display text-base sm:text-lg font-bold uppercase tracking-widest text-black">
            <span className="w-12 h-px bg-black/60" />
            <span>ABOUT ME</span>
            <span className="w-12 h-px bg-black/60" />
          </div>
        </div>

        {/* Dynamic Grid Cards Details section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, idx) => (
            <div
              key={idx}
              className={`group relative overflow-hidden p-6 border border-border-gray/60 rounded-xl bg-background shadow-xs hover:shadow-md hover:border-foreground/40 hover:bg-accent-yellow/5 transition-all duration-300 transform scale-reveal ${
                active ? "active" : ""
              }`}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              {/* Icon Container */}
              <div className="w-10 h-10 rounded-lg bg-foreground/5 border border-border-gray/30 flex items-center justify-center mb-6">
                {card.icon}
              </div>

              {/* Title & Desc */}
              <h3 className="font-display text-base font-extrabold uppercase text-[#242424] mb-2">
                {card.title}
              </h3>
              <p className="text-xs sm:text-sm font-medium text-foreground/70 leading-relaxed">
                {card.desc}
              </p>

              {/* Decorative slide-up border */}
              <div className="absolute inset-x-0 bottom-0 h-1 bg-accent-yellow transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center" />
            </div>
          ))}
        </div>



      </div>
    </section>
  );
}
