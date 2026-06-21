"use client";

import About from "@/components/About";
import Skills from "@/components/Skills";

const ACTIVITIES = [
  {
    title: "SIH Internal Hackathon",
    role: "Hackathon Participant",
    year: "2025",
    description: "Collaborated in Smart India Hackathon internal loops to pitch and prototype web solutions addressing regional problems."
  },
  {
    title: "Yugantram Technical Fest",
    role: "Technical Fest Participant",
    year: "2025",
    description: "Competed in algorithmic programming sprints and connected with student tech leaders."
  }
];

const CERTIFICATIONS = [
  {
    title: "Responsive Web Design Certification",
    issuer: "FreeCodeCamp",
    year: "2025"
  },
  {
    title: "Data Analytics & Exploratory Data Analysis with Python",
    issuer: "Coursera / Academic Certification",
    year: "2025"
  },
  {
    title: "Power BI Data Visualization Specialist",
    issuer: "Microsoft Skill Certification Path",
    year: "2026"
  }
];

export default function AboutPage() {
  return (
    <main className="flex-1 flex flex-col w-full pb-24 relative z-10">
      
      {/* Biography Section */}
      <About />

      {/* Skills Matrix */}
      <Skills />

      {/* Hackathons & Activities */}
      <section className="py-20 border-b border-border-gray/50 bg-background">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="flex items-center gap-2 font-display text-xs font-bold uppercase tracking-widest text-foreground/60">
            <span className="w-8 h-px bg-border-gray" />
            <span>04 / EXTRA-CURRICULAR ACTIVITIES</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {ACTIVITIES.map((activity, idx) => (
              <div 
                key={idx}
                className="p-6 border border-border-gray/60 rounded-xl bg-background hover:shadow-md transition-all duration-300 relative group"
              >
                <div className="flex justify-between items-start gap-4">
                  <div className="space-y-1">
                    <span className="font-display text-[10px] font-bold uppercase tracking-wider text-foreground/45">
                      {activity.role}
                    </span>
                    <h3 className="font-display text-lg font-extrabold uppercase">
                      {activity.title}
                    </h3>
                  </div>
                  <span className="font-mono text-xs px-2.5 py-0.5 bg-foreground/5 border border-border-gray/30 rounded font-bold">
                    {activity.year}
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-medium text-foreground/70 leading-relaxed mt-4">
                  {activity.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Certifications Timeline */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="flex items-center gap-2 font-display text-xs font-bold uppercase tracking-widest text-foreground/60">
            <span className="w-8 h-px bg-border-gray" />
            <span>05 / CREDENTIALS & CERTIFICATIONS</span>
          </div>

          <div className="border border-border-gray/60 rounded-2xl overflow-hidden divide-y divide-border-gray/40">
            {CERTIFICATIONS.map((cert, idx) => (
              <div 
                key={idx}
                className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-background hover:bg-accent-yellow/5 transition-colors duration-300"
              >
                <div className="space-y-1">
                  <h3 className="font-display text-base sm:text-lg font-extrabold uppercase tracking-tight">
                    {cert.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-foreground/60">
                    Issued by: {cert.issuer}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-mono text-xs font-bold px-2 py-0.5 bg-foreground/5 border border-border-gray/30 rounded">
                    {cert.year}
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

    </main>
  );
}
