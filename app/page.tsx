import { Hero } from "@/components/home/hero";
import { WorkIndex } from "@/components/home/work-index";
import { AiShelf } from "@/components/home/ai-shelf";
import { KidsUniverse } from "@/components/home/kids-universe";
import { About } from "@/components/home/about";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { PageBackdrop } from "@/components/home/page-backdrop";

export default function Home() {
  return (
    <>
      {/* Navbar renders its own fixed <header> and, on mobile, a fullscreen
          menu overlay — both need to sit outside <main> so the "make the
          rest of the page inert while the menu is open" behavior in
          Navbar doesn't accidentally disable the menu's own controls. */}
      <Navbar />
      <PageBackdrop />
      <main className="relative z-[1]">
        <Hero />
        <WorkIndex />
        <AiShelf />
        <About />
        <KidsUniverse />
        <Footer />
      </main>
    </>
  );
}
