import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Star, Wifi, Gamepad2, Tv, Coffee } from 'lucide-react';

interface HeroSectionProps {
  onReservationClick: () => void;
}

export default function HeroSection({ onReservationClick }: HeroSectionProps) {
  const ref = useRef(null);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section id="hero" ref={ref} className="relative h-screen overflow-hidden bg-black">
      {/* Background gradient with parallax */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-slate-900 via-black to-slate-900"
        style={{ y }}
      />

      {/* Animated gradient orbs */}
      <motion.div
        className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-amber-500/30 via-orange-500/20 to-transparent rounded-full blur-3xl"
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute top-1/3 -left-40 w-60 h-60 bg-gradient-to-br from-rose-500/20 via-orange-500/10 to-transparent rounded-full blur-3xl"
        animate={{ 
          scale: [1.2, 1, 1.2],
          opacity: [0.4, 0.2, 0.4],
        }}
        transition={{ duration: 10, repeat: Infinity, delay: 1 }}
      />

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)',
            backgroundSize: '4rem 4rem',
          }}
        />
      </div>

      {/* Content */}
      <motion.div
        className="relative z-20 h-full flex items-center justify-center px-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{ opacity }}
      >
        <div className="text-center max-w-3xl">
          {/* Rating Badge */}
          <motion.div
            variants={itemVariants}
            className="flex items-center justify-center gap-2 mb-8 backdrop-blur-md bg-white/5 border border-white/10 rounded-full px-4 py-2 w-fit mx-auto"
          >
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className="fill-amber-500 text-amber-500" />
              ))}
            </div>
            <span className="text-sm text-gray-200">4.8 • 266 Reviews</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6"
          >
            <span className="block text-white">Marmelad</span>
            <span className="block bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 bg-clip-text text-transparent">
              Premium Hookah Lounge
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed"
          >
            Hookah, tea, coffee and atmosphere for unforgettable evenings in Derbent
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
          >
            <motion.button
              onClick={onReservationClick}
              className="bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 hover:from-amber-600 hover:via-orange-600 hover:to-rose-600 text-white px-8 py-4 rounded-xl font-bold transition-all duration-300 shadow-lg shadow-amber-500/50 text-base md:text-lg"
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(217, 119, 6, 0.8)' }}
              whileTap={{ scale: 0.95 }}
            >
              Book a Table
            </motion.button>
            <motion.a
              href="https://maps.google.com/?q=2Ak2+Heydar+Aliyev+Street+Derbent"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white/20 hover:border-white/40 text-white px-8 py-4 rounded-xl font-bold transition-all duration-300 backdrop-blur-md bg-white/5 hover:bg-white/10 text-base md:text-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get Directions
            </motion.a>
          </motion.div>

          {/* Feature Badges */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 justify-center max-w-2xl mx-auto"
          >
            {[
              { icon: Wifi, label: 'Wi-Fi' },
              { icon: Gamepad2, label: 'Board Games' },
              { icon: Tv, label: 'Sports' },
              { icon: Coffee, label: 'Café' },
            ].map(({ icon: Icon, label }) => (
              <motion.div
                key={label}
                className="backdrop-blur-md bg-white/5 border border-white/10 rounded-lg px-4 py-3 flex flex-col items-center gap-2 hover:bg-white/10 transition-colors duration-300"
                whileHover={{ scale: 1.05 }}
              >
                <Icon size={20} className="text-amber-500" />
                <span className="text-xs md:text-sm text-gray-300">{label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <motion.div
            className="w-1 h-2 bg-white/50 rounded-full mt-2"
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}
