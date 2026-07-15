import { PortfolioContent } from "@/components/portfolio-content";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <main id="top" className="min-h-screen overflow-hidden">
      <SiteHeader />
      <PortfolioContent />
    </main>
  );
}
