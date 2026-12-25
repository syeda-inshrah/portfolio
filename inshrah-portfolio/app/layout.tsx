import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { Header } from "@/components/Header";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const display = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "700"],
  display: "swap",
});

const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Syeda Inshrah Khatoon | AI Engineer & Full-Stack Developer",
  description:
    "Portfolio of Syeda Inshrah Khatoon, an AI engineer and full-stack developer building intelligent applications, automation and practical digital products.",
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    url: "/",
    title: "Syeda Inshrah Khatoon | AI Engineer & Full-Stack Developer",
    description:
      "AI engineer and full-stack developer building intelligent, scalable, real-world solutions.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#F1EBE0",
};

/**
 * Runs before first paint. If motion is allowed on tablet/desktop widths, it adds
 * `intro` so the opening sequence can start from hidden. Phones skip the
 * hide-first intro so the name paints immediately (faster LCP on slow devices). A 2.5s failsafe always reveals the content,
 * so nothing stays hidden if scripts fail to hydrate.
 */
const introScript = `(function(){try{var d=document.documentElement;var p=localStorage.getItem('inshrah-motion');var r=window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(p==='off'||(p!=='on'&&r)){d.dataset.motion='reduced';return;}if(location.pathname!=='/'||!window.matchMedia('(min-width: 768px)').matches)return;d.classList.add('intro');setTimeout(function(){d.classList.remove('intro')},2500);}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <MotionProvider><Header />{children}</MotionProvider>
      </body>
    </html>
  );
}
