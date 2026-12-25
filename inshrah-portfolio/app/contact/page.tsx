import { PortfolioPage, pageMetadata } from "@/components/PortfolioPage";
import { Contact } from "@/components/Contact";

export const metadata = pageMetadata("contact", "Contact Syeda Inshrah Khatoon for AI engineering and full-stack development, find professional profiles or download her CV.");

export default function ContactPage() {
  return (
    <PortfolioPage section="contact">
      <Contact standalone />
    </PortfolioPage>
  );
}
