import { About } from "@/components/About";
import { Footer } from "@/components/Footer";

export default function AboutPage() {
  return (
    <main id="top" className="min-h-screen bg-background text-foreground selection:bg-neutral-900 selection:text-white">
      <div className="page-content">
        <About />
        <Footer />
      </div>
    </main>
  );
}
