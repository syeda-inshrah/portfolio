import { PortfolioPage, pageMetadata } from "@/components/PortfolioPage";
import { Expertise } from "@/components/Expertise";

export const metadata = pageMetadata("expertise", "Explore six technical skill groups, from agentic AI and full-stack engineering to databases and cloud-native systems.");

export default function ExpertisePage() {
  return (
    <PortfolioPage section="expertise">
      <Expertise standalone />
    </PortfolioPage>
  );
}
