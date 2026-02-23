import { motion } from "framer-motion";
import { Coffee, Flame, CupSoda, Pizza } from "lucide-react";

export function Menu() {
  const categories = [
    { name: "Кальян", icon: Flame, color: "text-marmalade-500", shadow: "shadow-marmalade-500/20" },
    { name: "Чай", icon: CupSoda, color: "text-green-500", shadow: "shadow-green-500/20" },
    { name: "Кофе", icon: Coffee, color: "text-yellow-600", shadow: "shadow-yellow-600/20" },
    { name: "Закуски", icon: Pizza, color: "text-rose-500", shadow: "shadow-rose-500/20" },
  ];

  return (
    <section id="menu" className="relative py-32 z-10 bg-[#0a0a0a] overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-30">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-marmalade-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-rose-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6">
            Наше <span className="text-transparent bg-clip-text marmalade-gradient">Меню</span>
          </h2>
          <p className="text-xl text-white/60 max-w-2xl mx-auto font-light">
            Тщательно отобранные вкусы для истинных гурманов.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((cat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -10 }}
              className={`group glass p-8 rounded-3xl border border-white/5 hover:border-white/20 transition-all cursor-pointer text-center relative overflow-hidden`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity`} />
              <div className={`mx-auto w-16 h-16 rounded-2xl flex items-center justify-center bg-white/5 mb-6 group-hover:scale-110 transition-transform shadow-lg ${cat.shadow}`}>
                <cat.icon className={`w-8 h-8 ${cat.color}`} />
              </div>
              <h3 className="text-xl font-bold uppercase tracking-widest text-white/90">{cat.name}</h3>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-20 text-center">
          <motion.a
            href="#booking"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block px-10 py-5 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full font-bold uppercase tracking-widest text-sm transition-colors border border-white/10"
          >
            Смотреть полное меню
          </motion.a>
        </div>
      </div>
    </section>
  );
}
