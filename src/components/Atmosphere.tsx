import { motion } from "framer-motion";

export function Atmosphere() {
  const features = [
    { title: "Премиум Табак", desc: "Лучшие бленды со всего мира", img: "https://images.unsplash.com/photo-1542614948-26162232b77c?q=80&w=800&auto=format&fit=crop" },
    { title: "Авторский Чай", desc: "Сорта, раскрывающие вкус", img: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?q=80&w=800&auto=format&fit=crop" },
    { title: "Уютные Зоны", desc: "Приватность и комфорт", img: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=800&auto=format&fit=crop" },
  ];

  return (
    <section id="atmosphere" className="relative py-32 z-10 bg-[#050505]">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="text-center mb-24"
        >
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6">
            Ваш идеальный <span className="text-transparent bg-clip-text marmalade-gradient">вечер</span>
          </h2>
          <p className="text-xl text-white/60 max-w-2xl mx-auto font-light">
            Каждая деталь в Marmelad создана для того, чтобы вы могли расслабиться, забыть о суете и насладиться моментом.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.2 }}
              className="group relative h-96 rounded-3xl overflow-hidden cursor-pointer"
            >
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500 z-10" />
              <img
                src={feature.img}
                alt={feature.title}
                className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-20" />
              <div className="absolute bottom-0 left-0 p-8 z-30">
                <h3 className="text-2xl font-bold mb-2 uppercase tracking-wide">{feature.title}</h3>
                <p className="text-white/70">{feature.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
