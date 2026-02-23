import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function Gallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -100]);

  const images = [
    "https://images.unsplash.com/photo-1542614948-26162232b77c?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1610408542031-6ec63040187f?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1596489392231-15b6781297d0?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1516035255474-0f1e8ddfa6d4?w=600&auto=format&fit=crop&q=80"
  ];

  return (
    <section id="gallery" className="relative py-32 z-10 bg-[#0a0a0a] overflow-hidden" ref={containerRef}>
      <div className="container mx-auto px-6 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4 text-center">
            Наша <span className="text-transparent bg-clip-text marmalade-gradient">Галерея</span>
          </h2>
        </motion.div>
      </div>

      <div className="flex gap-4 md:gap-8 justify-center items-start h-[80vh] overflow-hidden px-4 md:px-0 max-w-7xl mx-auto">
        {/* Column 1 */}
        <motion.div style={{ y: y1 }} className="flex flex-col gap-4 md:gap-8 w-1/3 mt-32">
          <div className="relative rounded-2xl md:rounded-[2rem] overflow-hidden aspect-[4/5] group">
            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
            <img src={images[0]} alt="Галерея" className="w-full h-full object-cover" />
          </div>
          <div className="relative rounded-2xl md:rounded-[2rem] overflow-hidden aspect-square group">
            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
            <img src={images[3]} alt="Галерея" className="w-full h-full object-cover" />
          </div>
        </motion.div>

        {/* Column 2 */}
        <motion.div style={{ y: y2 }} className="flex flex-col gap-4 md:gap-8 w-1/3 -mt-32">
          <div className="relative rounded-2xl md:rounded-[2rem] overflow-hidden aspect-square group">
            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
            <img src={images[1]} alt="Галерея" className="w-full h-full object-cover" />
          </div>
          <div className="relative rounded-2xl md:rounded-[2rem] overflow-hidden aspect-[3/4] group">
            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
            <img src={images[4]} alt="Галерея" className="w-full h-full object-cover" />
          </div>
        </motion.div>

        {/* Column 3 */}
        <motion.div style={{ y: y3 }} className="flex flex-col gap-4 md:gap-8 w-1/3 mt-16">
          <div className="relative rounded-2xl md:rounded-[2rem] overflow-hidden aspect-[3/4] group">
            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
            <img src={images[2]} alt="Галерея" className="w-full h-full object-cover" />
          </div>
          <div className="relative rounded-2xl md:rounded-[2rem] overflow-hidden aspect-square group">
            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
            <img src={images[5]} alt="Галерея" className="w-full h-full object-cover" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
