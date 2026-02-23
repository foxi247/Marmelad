import { motion } from "framer-motion";
import { MapPin, Star } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden w-full">
      {/* Content */}
      <div className="container relative z-10 px-6 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-screen">
          <div className="max-w-3xl pt-20 pb-32 lg:py-0">
            <motion.div
              initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 border-white/20"
            >
              <Star className="w-4 h-4 text-marmalade-400 fill-marmalade-400" />
              <span className="text-sm font-medium tracking-wider uppercase text-marmalade-100">Рейтинг 4.8 (266 отзывов)</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1, delay: 0.4 }}
              className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-6 leading-[1.1] text-glow text-white"
            >
              Атмосфера <br />
              <span className="text-transparent bg-clip-text marmalade-gradient">
                вечера в Дербенте
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="text-lg md:text-2xl text-white/70 font-light mb-10 max-w-xl"
            >
              Премиальный кальян и уют для настоящих ценителей. Marmelad — место, где время замедляет ход.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a href="#booking" className="group relative px-8 py-4 bg-marmalade-600 hover:bg-marmalade-500 transition-colors rounded-2xl overflow-hidden text-center">
                <div className="absolute inset-0 bg-gradient-to-r from-marmalade-400 to-marmalade-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <span className="relative z-10 font-semibold text-lg flex items-center justify-center gap-2">
                  Забронировать стол
                </span>
              </a>
              <a href="#map" className="group px-8 py-4 glass hover:bg-white/10 transition-colors rounded-2xl text-center border-white/20">
                <span className="font-semibold text-lg flex items-center justify-center gap-2 text-white">
                  <MapPin className="w-5 h-5" />
                  Построить маршрут
                </span>
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="text-xs uppercase tracking-[0.2em] text-white/50">Вниз</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-16 bg-gradient-to-b from-marmalade-400/50 to-transparent"
        />
      </motion.div>
    </section>
  );
}
