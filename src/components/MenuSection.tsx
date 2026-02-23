import { motion } from 'framer-motion';
import { Flame, Leaf, Coffee, UtensilsCrossed } from 'lucide-react';

export default function MenuSection() {
  const categories = [
    {
      icon: Flame,
      name: 'Hookah',
      description: 'Premium blends and flavors',
    },
    {
      icon: Leaf,
      name: 'Premium Tea',
      description: 'Exotic loose-leaf selections',
    },
    {
      icon: Coffee,
      name: 'Coffee',
      description: 'Specialty coffee drinks',
    },
    {
      icon: UtensilsCrossed,
      name: 'Café',
      description: 'Snacks and light bites',
    },
  ];

  return (
    <section id="menu" className="relative py-24 md:py-32 overflow-hidden bg-gradient-to-b from-black via-slate-900/30 to-black">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-gradient-to-br from-rose-500/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-gradient-to-tr from-amber-500/10 to-transparent rounded-full blur-3xl" />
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
            <span className="text-white">Curated Menu</span>
            <br />
            <span className="bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 bg-clip-text text-transparent">
              of Exceptional Flavors
            </span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mt-4">
            Each category thoughtfully selected to complement your experience at Marmelad.
          </p>
        </motion.div>

        {/* Menu Categories Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.name}
                className="group relative backdrop-blur-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-2xl p-8 hover:border-white/40 hover:from-white/20 transition-all duration-500 cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <div className="mb-4">
                  <Icon className="w-10 h-10 text-amber-500 group-hover:text-rose-500 transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{category.name}</h3>
                <p className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                  {category.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <p className="text-gray-400 mb-6">Interested in our full menu?</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href="https://wa.me/79848886888?text=I%20would%20like%20to%20see%20the%20full%20menu"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-bold transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View on WhatsApp
            </motion.a>
            <motion.a
              href="tel:+79848886888"
              className="border border-white/20 hover:border-white/40 text-white px-8 py-3 rounded-lg font-bold transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Call for Menu
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
