import type { Metadata } from "next";
import Link from "next/link";
import { nav, profile } from "@/lib/content";
import styles from "./PortfolioPage.module.css";

type Section = (typeof nav)[number]["id"];

export function pageMetadata(section: Section, description: string): Metadata {
  const title = `${nav.find(item => item.id === section)?.label} | ${profile.fullName}`;
  const url = `/${section}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: profile.fullName }],
    },
  };
}

export function PortfolioPage({ section, children }: { section: Section; children: React.ReactNode }) {
  const index = nav.findIndex(item => item.id === section);
  const next = nav[index + 1];
  return (
    <>
      <main id="main" tabIndex={-1} className={`${styles.page} ${styles[section]}`}>
        {children}
      </main>
      <footer className="site-footer">
        <p>© {profile.copyrightYear} {profile.fullName}</p>
        <Link href={next ? `/${next.id}` : "/"}>{next ? next.label : "Home"} <span aria-hidden="true">↗</span></Link>
      </footer>
    </>
  );
}
