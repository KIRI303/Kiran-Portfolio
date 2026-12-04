import { About } from "@/components/About";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-neutral-900 selection:text-white">
      <div className="page-content">
        <About />
      </div>
    </main>
  );
}
