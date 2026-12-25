import { PortfolioPage, pageMetadata } from "@/components/PortfolioPage";
import { Experience } from "@/components/Experience";

export const metadata = pageMetadata("experience", "Professional experience at Airev and Leader’s BPO, plus freelance AI engineering and full-stack development.");

export default function ExperiencePage() {
  return (
    <PortfolioPage section="experience">
      <Experience standalone />
    </PortfolioPage>
  );
}
