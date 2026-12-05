import { Work } from "@/components/Work";
import { Footer } from "@/components/Footer";

export default function ProjectsPage() {
  return (
    <main id="top" className="min-h-screen bg-background text-foreground selection:bg-neutral-900 selection:text-white">
      <div className="page-content">
        <Work />
        <Footer />
      </div>
    </main>
  );
}
