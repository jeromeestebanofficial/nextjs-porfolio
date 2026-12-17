import { About } from "./about";
import { Contact } from "./contact";
import { Hero } from "./hero";
import { Process } from "./process";
import { MotionProvider } from "./reveal";
import { SiteFooter } from "./site-footer";
import { SiteNav } from "./site-nav";
import { Stack } from "./stack";
import { Work } from "./work";

export function PortfolioHome() {
  return (
    <MotionProvider>
      <a
        href="#main-content"
        className="sr-only z-[60] rounded-[10px] bg-ink px-4 py-3 text-white focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
      >
        Skip to content
      </a>
      <SiteNav />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Work />
        <About />
        <Stack />
        <Process />
        <Contact />
      </main>
      <SiteFooter />
    </MotionProvider>
  );
}
