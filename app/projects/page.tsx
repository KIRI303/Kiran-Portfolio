import { Work } from "@/components/Work";

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-neutral-900 selection:text-white">
      <div className="page-content">
        <Work />
      </div>
    </main>
  );
}
