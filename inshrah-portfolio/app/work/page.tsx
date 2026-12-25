import { PortfolioPage, pageMetadata } from "@/components/PortfolioPage";
import { WorkGallery } from "@/components/WorkGallery";

export const metadata = pageMetadata("work", "Explore five projects by Syeda Inshrah Khatoon, including Axonvia, Aurel Estates, Velora Commerce, Aurel CRM and SpecKit Hackathon.");

export default function WorkPage() {
  return (
    <PortfolioPage section="work">
      <WorkGallery standalone />
    </PortfolioPage>
  );
}
