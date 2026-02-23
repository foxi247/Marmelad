import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function AtmosphereSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref });
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 1]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.8, 1]);

  const cards = [
    {
      title: 'Soft Lounge Zones',
      description: 'Comfortable seating with ambient lighting for a relaxed evening',
    },
    {
      title: 'Private Areas for Groups',
      description: 'Exclusive spaces perfect for gatherings and special occasions',
    },
    {
      title: 'Calm Evening Vibes',
      description: 'Curated atmosphere designed for unforgettable moments',
    },
  ];

  return (
    <section id="atmosphere" ref={ref} className="relative py-24 md:py-32 overflow-hidden bg-black">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-amber-500/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-gradient-to-tr from-rose-500/10 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
            <span className="text-white">Experience Our</span>
            <br />
            <span className="bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 bg-clip-text text-transparent">
              Premium Atmosphere
            </span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mt-4">
            Every detail is designed to create an unforgettable experience in our carefully curated spaces.
          </p>
        </motion.div>

        {/* Highlight Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          style={{ opacity, scale }}
        >
          {cards.map((card, index) => (
            <motion.div
              key={card.title}
              className="group relative backdrop-blur-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-3xl p-8 hover:border-white/40 hover:from-white/20 transition-all duration-500 cursor-pointer overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/0 via-orange-500/0 to-rose-500/0 group-hover:from-amber-500/10 group-hover:via-orange-500/10 group-hover:to-rose-500/10 transition-all duration-500" />

              {/* Number indicator */}
              <div className="mb-4 relative z-10">
                <span className="text-5xl font-bold text-gradient-to-r from-amber-500 to-rose-500 opacity-20 group-hover:opacity-40 transition-opacity">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>

              {/* Content */}
              <div className="relative z-10">
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-amber-400 group-hover:to-rose-400 group-hover:bg-clip-text transition-all duration-500">
                  {card.title}
                </h3>
                <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                  {card.description}
                </p>
              </div>

              {/* Bottom accent */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
            </motion.div>
          ))}
        </motion.div>

        {/* Descriptive text */}
        <motion.div
          className="mt-20 backdrop-blur-md bg-white/5 border border-white/10 rounded-3xl p-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <p className="text-lg text-gray-300 leading-relaxed max-w-3xl mx-auto">
            Marmelad is more than a hookah lounge—it's a sanctuary for those who appreciate the finer things in life. 
            Our thoughtfully designed spaces blend modern luxury with warm comfort, where every evening becomes a cherished memory. 
            From soft ambient lighting to premium furnishings, every element has been carefully selected to enhance your experience.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
