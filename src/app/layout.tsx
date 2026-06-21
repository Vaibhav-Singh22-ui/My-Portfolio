import type { Metadata } from "next";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import Loader from "@/components/Loader";

export const metadata: Metadata = {
  title: "Vaibhav Pratap Singh — Portfolio",
  description: "Software Developer & Data Analyst portfolio of Vaibhav Pratap Singh, showcasing B.Tech projects, Python analysis, and visual web interfaces.",
  metadataBase: new URL("https://vaibhavsingh.com"),
  openGraph: {
    title: "Vaibhav Pratap Singh — Portfolio",
    description: "Software Developer & Data Analyst portfolio.",
    url: "https://vaibhavsingh.com",
    siteName: "Vaibhav Pratap Singh",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased overscroll-none scroll-smooth">
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-accent-yellow selection:text-foreground">
        
        {/* Entrance Drawing Loader */}
        <Loader />

        {/* Custom cursor overlay */}
        <CustomCursor />

        {/* Sticky Header Navbar */}
        <Navbar />

        {/* Global Design Guides (Vertical lines) */}
        <div className="hidden md:block fixed left-[5%] top-0 bottom-0 w-px bg-border-gray/50 z-30 pointer-events-none" />
        <div className="hidden md:block fixed right-[5%] top-0 bottom-0 w-px bg-border-gray/50 z-30 pointer-events-none" />

        {/* Outer Layout wrapper */}
        <div className="flex-1 flex flex-col relative w-full px-4 md:px-[5%] overflow-x-hidden pt-16 sm:pt-20">
          {children}
        </div>

      </body>
    </html>
  );
}
