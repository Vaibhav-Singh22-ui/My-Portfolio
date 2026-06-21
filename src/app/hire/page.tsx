"use client";

import { useState } from "react";

export default function HirePage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    whatsapp: "",
    purpose: "Hiring",
    message: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const phone = "917817042181"; // Vaibhav's WhatsApp number

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError("Please fill in your Name, Email, and Message.");
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);

      const messageText = `Hi Vaibhav, my name is ${formData.name.trim()}. I would like to get in touch regarding: [${formData.purpose}].\n\nMessage: ${formData.message.trim()}\n\nMy Details:\nEmail: ${formData.email.trim()}\nWhatsApp: ${formData.whatsapp.trim() || "Not provided"}`;
      const whatsappUrl = `https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(messageText)}`;
      
      setTimeout(() => {
        window.open(whatsappUrl, "_blank");
      }, 1500);
    }, 1200);
  };

  return (
    <main className="flex-1 flex flex-col w-full pb-24 pt-12 relative z-10 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start w-full">
        
        {/* Left Column: Briefing details */}
        <div className="lg:col-span-5 space-y-8">
          <div className="flex items-center gap-2 font-display text-xs font-bold uppercase tracking-widest text-foreground/60">
            <span className="w-8 h-px bg-border-gray" />
            <span>HIRE VAIBHAV</span>
          </div>

          <div className="space-y-4">
            <h2 className="font-display text-4xl sm:text-5xl font-black uppercase leading-none tracking-tight">
              HIRE ME FOR<br />
              <span className="font-serif italic font-normal text-slate-700">YOUR SYSTEM</span>
            </h2>
            <p className="text-sm md:text-base text-foreground/70 leading-relaxed font-medium">
              Submit details of your project, framework, or full-time position. When you submit, a formatted message will be generated to send directly to my WhatsApp!
            </p>
          </div>

          {/* Quick Stats list */}
          <div className="space-y-4">
            <div className="p-4 border border-border-gray/50 rounded-xl bg-background/50 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-600 shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 2.564 1.489 4.618 1.49 5.337 0 9.691-4.303 9.693-9.592.001-2.561-1.0-4.97-2.817-6.79-1.817-1.82-4.235-2.822-6.794-2.823-5.343 0-9.697 4.303-9.7 9.593-.001 2.01.52 3.974 1.514 5.696L1.83 22.224l6.096-1.581c-.538-.346-.867-.549-1.278-.49z" />
                </svg>
              </div>
              <div className="font-display">
                <span className="text-[10px] font-bold uppercase tracking-wider text-foreground/45">Quick Connect</span>
                <p className="text-sm font-bold mt-0.5">+91 7817042181</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Inquiry Form */}
        <div className="lg:col-span-7">
          <div className="relative p-6 sm:p-8 bg-background border border-border-gray rounded-2xl shadow-xl overflow-hidden min-h-[500px]">
            <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none" />

            {isSubmitting && (
              <div className="absolute inset-0 bg-background/80 backdrop-blur-xs flex flex-col items-center justify-center z-20">
                <div className="w-8 h-8 rounded-full border-4 border-foreground border-t-transparent animate-spin" />
                <p className="font-display text-xs font-bold uppercase tracking-widest mt-4">Generating Inquiry...</p>
              </div>
            )}

            {submitted && (
              <div className="absolute inset-0 bg-background flex flex-col items-center justify-center p-6 text-center z-20 transition-all duration-500">
                <div className="w-16 h-16 rounded-full bg-emerald-100 border border-emerald-300 flex items-center justify-center text-emerald-600 mb-6">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-8 h-8">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <h3 className="font-display text-xl font-extrabold uppercase">Dossier Compiled!</h3>
                <p className="text-xs sm:text-sm text-foreground/70 font-medium leading-relaxed max-w-[320px] mt-2 mb-6">
                  Redirecting to WhatsApp to send message.
                </p>
                <a 
                  href={`https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(`Hi Vaibhav, my name is ${formData.name}.`)}`} 
                  target="_blank" 
                  rel="noreferrer"
                  className="px-5 py-2.5 bg-emerald-500 border border-emerald-600 text-white font-display text-xs font-bold uppercase rounded-lg shadow hover:bg-emerald-600 transition-colors clickable"
                >
                  Send Manually via WhatsApp
                </a>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <div className="border-b border-border-gray/30 pb-4">
                <h3 className="font-display text-sm font-extrabold uppercase tracking-wide">
                  Send a Hiring Inquiry
                </h3>
              </div>

              {error && (
                <div className="p-3 border border-red-500/30 bg-red-500/5 text-red-700 text-xs font-semibold rounded-lg">
                  ⚠️ {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label htmlFor="name" className="font-display text-[10px] font-bold uppercase tracking-wider text-foreground/55">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. John Doe"
                    required
                    className="w-full px-4 py-2.5 bg-background border border-border-gray/70 focus:border-foreground focus:ring-1 focus:ring-foreground rounded-lg font-medium text-sm outline-hidden"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="email" className="font-display text-[10px] font-bold uppercase tracking-wider text-foreground/55">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@company.com"
                    required
                    className="w-full px-4 py-2.5 bg-background border border-border-gray/70 focus:border-foreground focus:ring-1 focus:ring-foreground rounded-lg font-medium text-sm outline-hidden"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="whatsapp" className="font-display text-[10px] font-bold uppercase tracking-wider text-foreground/55">
                    WhatsApp Number (Optional)
                  </label>
                  <input
                    type="tel"
                    id="whatsapp"
                    name="whatsapp"
                    value={formData.whatsapp}
                    onChange={handleChange}
                    placeholder="e.g. +91 99999 99999"
                    className="w-full px-4 py-2.5 bg-background border border-border-gray/70 focus:border-foreground focus:ring-1 focus:ring-foreground rounded-lg font-medium text-sm outline-hidden"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="purpose" className="font-display text-[10px] font-bold uppercase tracking-wider text-foreground/55">
                    Job Type
                  </label>
                  <select
                    id="purpose"
                    name="purpose"
                    value={formData.purpose}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 bg-background border border-border-gray/70 focus:border-foreground focus:ring-1 focus:ring-foreground rounded-lg font-display text-xs font-bold uppercase outline-hidden cursor-pointer"
                  >
                    <option value="Hiring">Full-Time Position</option>
                    <option value="Freelance">Freelance Project</option>
                    <option value="Collab">Research Collaboration</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="message" className="font-display text-[10px] font-bold uppercase tracking-wider text-foreground/55">
                  Message / Job Brief *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your team or project details..."
                  rows={5}
                  required
                  className="w-full px-4 py-3 bg-background border border-border-gray/70 focus:border-foreground focus:ring-1 focus:ring-foreground rounded-lg font-medium text-sm outline-hidden resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 border border-foreground bg-foreground text-background font-display text-xs font-black uppercase tracking-wider rounded-lg shadow-md hover:bg-foreground/90 transition-colors cursor-pointer"
              >
                Submit & Open WhatsApp
              </button>
            </form>
          </div>
        </div>

      </div>
    </main>
  );
}
