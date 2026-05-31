import { ResumeGenerator } from "@/components/resume-generator";
import { FileText } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-border/50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <FileText className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-foreground">Resume Tailor PDF Generator</h1>
              <p className="text-sm text-muted-foreground">Transform your JSON resume into polished PDFs</p>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="border-b border-border/30 bg-gradient-to-b from-background to-card/50">
        <div className="container mx-auto px-4 py-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground tracking-tight text-balance">
            Create ATS-Friendly
            <span className="text-primary"> Resume PDFs</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Paste your GPT-generated resume JSON, validate it, preview with multiple templates, 
            and export a polished PDF ready for job applications.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary" />
              <span>3 Professional Templates</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary" />
              <span>Resume &amp; Cover Letter</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary" />
              <span>A4 PDF Export</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Generator Section */}
      <main className="flex-1 container mx-auto px-4 py-12">
        <ResumeGenerator />
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 py-6">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>Resume Tailor PDF Generator &middot; Client-side PDF generation &middot; Your data stays private</p>
        </div>
      </footer>
    </div>
  );
}
