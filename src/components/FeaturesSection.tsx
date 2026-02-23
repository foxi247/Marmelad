import { motion } from 'framer-motion';
import { Wifi, Gamepad2, Tv, Truck, Utensils, CreditCard, Clock } from 'lucide-react';

export default function FeaturesSection() {
  const features = [
    { icon: Wifi, label: 'Wi-Fi', description: 'High-speed internet' },
    { icon: Gamepad2, label: 'Board Games', description: 'Wide selection' },
    { icon: Tv, label: 'Sports Broadcasts', description: 'Live events' },
    { icon: Truck, label: 'Delivery & Takeaway', description: 'Quick service' },
    { icon: Utensils, label: 'Business Lunch', description: 'Special rates' },
    { icon: CreditCard, label: 'Card Payment', description: 'All cards' },
    { icon: Clock, label: 'Online Pre-order', description: 'Reserve ahead' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="features" className="relative py-24 md:py-32 overflow-hidden bg-black">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute bottom-20 right-1/3 w-96 h-96 bg-gradient-to-tl from-amber-500/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute top-20 left-1/4 w-80 h-80 bg-gradient-to-br from-rose-500/10 to-transparent rounded-full blur-3xl" />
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
            <span className="text-white">Why Choose</span>
            <br />
            <span className="bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 bg-clip-text text-transparent">
              Marmelad
            </span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mt-4">
            Premium features designed to make your experience unforgettable.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const isCenterItem = index === Math.floor(features.length / 2);
            return (
              <motion.div
                key={feature.label}
                className={`group relative backdrop-blur-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-2xl p-6 hover:border-white/40 transition-all duration-500 cursor-pointer flex flex-col items-center text-center ${
                  isCenterItem ? 'md:col-span-2 lg:col-span-1 lg:row-span-2' : ''
                }`}
                variants={itemVariants}
                whileHover={{ y: -5, scale: 1.05 }}
              >
                <div className="mb-4 p-3 bg-gradient-to-br from-amber-500/20 to-rose-500/20 rounded-xl group-hover:from-amber-500/40 group-hover:to-rose-500/40 transition-all duration-300">
                  <Icon className="w-6 h-6 text-amber-500 group-hover:text-rose-500 transition-colors duration-300" />
                </div>
                <h3 className="text-lg font-bold text-white mb-1 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-amber-400 group-hover:to-rose-400 group-hover:bg-clip-text transition-all duration-300">
                  {feature.label}
                </h3>
                <p className="text-xs text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
