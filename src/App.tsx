import { SmoothScroll } from "./components/SmoothScroll";
import { ThreeBackground } from "./components/ThreeBackground";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Atmosphere } from "./components/Atmosphere";
import { Menu } from "./components/Menu";
import { Reviews } from "./components/Reviews";
import { Gallery } from "./components/Gallery";
import { Contacts } from "./components/Contacts";

export function App() {
  return (
    <SmoothScroll>
      <div className="bg-[#050505] text-white selection:bg-marmalade-500/30 selection:text-marmalade-100 min-h-screen">
        <ThreeBackground />
        
        {/* Main Content Overlay */}
        <main className="relative z-10">
          <Navbar />
          <Hero />
          <Atmosphere />
          <Menu />
          <Reviews />
          <Gallery />
          <Contacts />
        </main>
      </div>
    </SmoothScroll>
  );
}
