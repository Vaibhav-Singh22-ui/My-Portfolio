"use client";

import { useState } from "react";
import { supabase } from "@/utils/supabase";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const email = "vaibhavsingh9862@gmail.com";

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    setIsSubmitting(true);

    try {
      if (!supabase) {
        throw new Error("Connection client is not initialized.");
      }

      const { error: submitError } = await supabase
        .from("contact_messages")
        .insert([
          {
            name: formData.name.trim(),
            email: formData.email.trim(),
            message: formData.message.trim(),
          },
        ]);

      if (submitError) {
        throw submitError;
      }

      setSubmitted(true);
      setFormData({ name: "", email: "", message: "" });
    } catch (err: any) {
      console.error("Failed to submit message to Supabase:", err);
      setError(err?.message || "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="flex-1 flex flex-col w-full pb-24 pt-12 relative z-10 max-w-7xl mx-auto">
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start w-full">
        
        {/* Left Column: Heading and Copy email */}
        <div className="lg:col-span-5 space-y-8 select-text">
          <div className="flex items-center gap-2 font-display text-xs font-bold uppercase tracking-widest text-foreground/60">
            <span className="w-8 h-px bg-border-gray" />
            <span>CONNECT</span>
          </div>

          <div className="space-y-4">
            <h2 className="font-display text-4xl sm:text-5xl font-black uppercase leading-none tracking-tight">
              GET IN TOUCH<br />
              <span className="font-serif italic font-normal text-slate-700">WITH ME</span>
            </h2>
            <p className="text-sm md:text-base text-foreground/70 leading-relaxed font-medium">
              Copy my email address directly or send a message using the form below. I will get back to you as soon as possible.
            </p>
          </div>

          {/* Clipboard Copy Card */}
          <button 
            onClick={handleCopy}
            className="copy-button group relative w-full sm:w-[350px] p-6 bg-foreground text-background border border-border-gray rounded-xl text-left shadow-lg hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
          >
            <div className="absolute top-4 right-4 text-[10px] font-bold tracking-wider text-background/50 font-display">
              {copied ? "COPIED!" : "CLICK TO COPY"}
            </div>
            <span className="font-display text-[9px] font-bold uppercase tracking-wider text-background/45">Email Address</span>
            <h3 className="font-display text-base font-black tracking-tight mt-1 truncate">
              {email}
            </h3>
            <div className="mt-6 border-t border-background/10 pt-3 flex items-center justify-between font-display text-[9px] font-bold text-background/50 uppercase">
              <span>{copied ? "Copied ✅" : "Copy to clipboard"}</span>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-3.5 h-3.5">
                <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
                <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
              </svg>
            </div>
          </button>
        </div>

        {/* Right Column: General Message Form */}
        <div className="lg:col-span-7">
          <div className="relative p-6 sm:p-8 bg-background border border-border-gray rounded-2xl shadow-xl overflow-hidden min-h-[420px]">
            <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none" />

            {isSubmitting && (
              <div className="absolute inset-0 bg-background/80 backdrop-blur-xs flex flex-col items-center justify-center z-20">
                <div className="w-6 h-6 rounded-full border-3 border-foreground border-t-transparent animate-spin" />
                <p className="font-display text-[10px] font-bold uppercase tracking-widest mt-3">Sending message...</p>
              </div>
            )}

            {submitted && (
              <div className="absolute inset-0 bg-background flex flex-col items-center justify-center p-6 text-center z-20">
                <div className="w-12 h-12 rounded-full bg-emerald-100 border border-emerald-300 flex items-center justify-center text-emerald-600 mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <h3 className="font-display text-base font-extrabold uppercase">Message Sent!</h3>
                <p className="text-xs text-foreground/70 font-medium leading-relaxed max-w-[280px] mt-1 mb-6">
                  Thanks for reaching out! I will write back to you shortly.
                </p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="px-4 py-2 border border-foreground text-foreground font-display text-[10px] font-bold uppercase rounded-lg hover:bg-foreground hover:text-background transition-all clickable"
                >
                  Send another message
                </button>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <div className="border-b border-border-gray/30 pb-4">
                <h3 className="font-display text-sm font-extrabold uppercase tracking-wide">
                  Send a Message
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
                    Your Name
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
                    Email Address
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
              </div>

              <div className="space-y-1.5">
                <label htmlFor="message" className="font-display text-[10px] font-bold uppercase tracking-wider text-foreground/55">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="What would you like to discuss?"
                  rows={4}
                  required
                  className="w-full px-4 py-3 bg-background border border-border-gray/70 focus:border-foreground focus:ring-1 focus:ring-foreground rounded-lg font-medium text-sm outline-hidden resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 border border-foreground bg-foreground text-background font-display text-xs font-black uppercase tracking-wider rounded-lg shadow-md hover:bg-foreground/90 transition-colors cursor-pointer"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>

      </div>

    </main>
  );
}
