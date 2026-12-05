import { Hero } from "@/components/Hero";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main id="top" className="min-h-screen bg-background text-foreground selection:bg-neutral-900 selection:text-white">
      <div className="page-content">
        <Hero />
        <Footer />
      </div>
    </main>
  );
}
