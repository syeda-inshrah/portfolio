import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Expertise } from "@/components/Expertise";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { AnchorScroll } from "@/components/motion/AnchorScroll";
import { ScrollScenes } from "@/components/motion/ScrollScenes";
import { WorkGallery } from "@/components/WorkGallery";
import { profile } from "@/lib/content";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <div className="scene-work" data-arch>
          <WorkGallery />
        </div>
        <div className="scene-dark" data-arch>
          <div className="scene-dark__grid">
            <Expertise />
            <Experience />
          </div>
        </div>
        <div className="scene-contact" data-arch>
          <Contact />
        </div>
      </main>
      <footer className="site-footer">
        <p>
          © {profile.copyrightYear} {profile.fullName}
        </p>
        <a href="#home">Back to top</a>
      </footer>
      <ScrollScenes />
      <AnchorScroll />
    </>
  );
}
