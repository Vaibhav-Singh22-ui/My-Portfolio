import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import { supabase } from "@/utils/supabase";

export default async function Home() {
  let projects: any[] = [];
  let skills: any[] = [];
  let aboutCards: any[] = [];

  if (supabase) {
    try {
      const [projectsRes, skillsRes, aboutRes] = await Promise.all([
        supabase.from("projects").select("*").order("year", { ascending: false }),
        supabase.from("skills").select("*").order("display_order", { ascending: true }),
        supabase.from("about_cards").select("*").order("display_order", { ascending: true })
      ]);

      if (projectsRes.data) projects = projectsRes.data;
      if (skillsRes.data) skills = skillsRes.data;
      if (aboutRes.data) aboutCards = aboutRes.data;
    } catch (error) {
      console.error("Error fetching data from Supabase:", error);
    }
  }

  return (
    <>
      <main className="flex-1 flex flex-col w-full relative z-10">
        
        {/* Hero Area */}
        <Hero />

        {/* Biography & Education */}
        <About initialAboutCards={aboutCards} />

        {/* Selected Projects Dossiers */}
        <Projects initialProjects={projects} />

        {/* Skill Matrix Grid */}
        <Skills initialSkills={skills} />

        {/* Contact form & Social Footer */}
        <Contact />

      </main>
    </>
  );
}
