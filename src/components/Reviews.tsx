import { motion } from "framer-motion";
import { Star } from "lucide-react";

export function Reviews() {
  const reviews = [
    { text: "Лучшее место в Дербенте! Кальяны просто космос, обслуживание на высшем уровне.", author: "Магомед Р.", rating: 5 },
    { text: "Невероятная атмосфера, музыка и интерьер. Очень крутое место для отдыха с друзьями.", author: "Алина В.", rating: 5 },
    { text: "Табаки премиум класса, ребята знают свое дело. Определенно вернусь снова.", author: "Тимур К.", rating: 5 },
    { text: "Чайная карта удивила. Отличный кальян, отличный чай, отличный вечер.", author: "Зарина М.", rating: 5 },
  ];

  return (
    <section id="reviews" className="relative py-32 z-10 bg-[#050505] overflow-hidden border-y border-white/5">
      <div className="container mx-auto px-6 mb-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4">
            Что <span className="text-transparent bg-clip-text marmalade-gradient">говорят</span> о нас
          </h2>
          <div className="flex items-center gap-3 text-marmalade-400">
            <span className="text-2xl font-bold">4.8</span>
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-current" />
              ))}
            </div>
            <span className="text-white/50 text-sm uppercase tracking-widest ml-2">266 отзывов</span>
          </div>
        </motion.div>
      </div>

      <div className="relative w-full z-10">
        <div className="flex overflow-x-auto gap-6 px-6 pb-12 snap-x snap-mandatory hide-scrollbar">
          {reviews.map((rev, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="snap-center shrink-0 w-[85vw] md:w-[400px] glass p-8 rounded-3xl border border-white/10"
            >
              <div className="flex text-marmalade-400 mb-6">
                {[...Array(rev.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-lg md:text-xl font-light leading-relaxed mb-8 text-white/90">
                "{rev.text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-marmalade-400 to-marmalade-600 flex items-center justify-center font-bold text-lg">
                  {rev.author[0]}
                </div>
                <div>
                  <h4 className="font-bold tracking-wide">{rev.author}</h4>
                  <span className="text-xs text-white/40 uppercase tracking-widest">Яндекс.Карты</span>
                </div>
              </div>
            </motion.div>
          ))}
          <div className="shrink-0 w-6" />
        </div>
      </div>
    </section>
  );
}
