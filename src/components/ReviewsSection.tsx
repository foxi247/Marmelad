import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { useState } from 'react';

export default function ReviewsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const reviews = [
    {
      text: 'An absolutely outstanding experience. The atmosphere is incredibly well-designed, and the service is impeccable. Every detail shows careful attention and love for their craft.',
      rating: 5,
    },
    {
      text: 'The best hookah lounge in Derbent by far. The staff is welcoming, the vibe is perfect, and you can really feel the premium quality in every aspect.',
      rating: 5,
    },
    {
      text: 'Spent an unforgettable evening here with friends. The interior is stunning, the drinks are excellent, and the Wi-Fi is reliable. Highly recommended for anyone looking for true luxury.',
      rating: 5,
    },
    {
      text: 'A hidden gem that exceeded all expectations. The board games are a nice touch, and the sports broadcasts kept us entertained throughout the evening.',
      rating: 5,
    },
    {
      text: 'Perfect spot for business lunches or evening hangouts. The ambiance is sophisticated, and the café menu is surprisingly excellent. Will definitely return.',
      rating: 5,
    },
    {
      text: 'The delivery service is fast and reliable. The quality of their products is consistent and premium. They truly understand what hospitality means.',
      rating: 5,
    },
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
    hidden: { opacity: 0, x: 20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="reviews" className="relative py-24 md:py-32 overflow-hidden bg-gradient-to-b from-black via-slate-900/20 to-black">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-1/4 w-80 h-80 bg-gradient-to-bl from-rose-500/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-1/3 w-96 h-96 bg-gradient-to-tr from-amber-500/10 to-transparent rounded-full blur-3xl" />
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
            <span className="text-white">What Guests Say</span>
            <br />
            <span className="bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 bg-clip-text text-transparent">
              4.8 Stars from 266 Reviews
            </span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mt-4">
            Join hundreds of satisfied guests who've experienced the Marmelad difference.
          </p>
        </motion.div>

        {/* Reviews Carousel */}
        <motion.div
          className="relative"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Main Review Card */}
          <motion.div
            key={activeIndex}
            className="backdrop-blur-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-3xl p-8 md:p-12 min-h-80"
            variants={itemVariants}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Rating */}
            <div className="flex gap-1 mb-6">
              {[...Array(reviews[activeIndex].rating)].map((_, i) => (
                <Star key={i} size={20} className="fill-amber-500 text-amber-500" />
              ))}
            </div>

            {/* Review Text */}
            <p className="text-xl md:text-2xl text-white font-light leading-relaxed mb-8">
              "{reviews[activeIndex].text}"
            </p>

            {/* Pagination dots */}
            <div className="flex gap-2">
              {reviews.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === activeIndex
                      ? 'bg-gradient-to-r from-amber-500 to-rose-500 w-8'
                      : 'bg-white/20 w-2 hover:bg-white/40'
                  }`}
                  whileHover={{ scale: 1.2 }}
                />
              ))}
            </div>
          </motion.div>

          {/* Navigation */}
          <div className="flex gap-4 justify-center mt-8 md:mt-12">
            <motion.button
              onClick={() => setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length)}
              className="w-12 h-12 rounded-full border border-white/20 text-white hover:border-white/40 hover:bg-white/10 transition-all duration-300 flex items-center justify-center"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              ←
            </motion.button>
            <motion.button
              onClick={() => setActiveIndex((prev) => (prev + 1) % reviews.length)}
              className="w-12 h-12 rounded-full border border-white/20 text-white hover:border-white/40 hover:bg-white/10 transition-all duration-300 flex items-center justify-center"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              →
            </motion.button>
          </div>
        </motion.div>

        {/* Trust Badges */}
        <motion.div
          className="grid grid-cols-3 gap-6 mt-16 md:mt-24"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          {[
            { number: '266+', label: 'Reviews' },
            { number: '4.8', label: 'Rating' },
            { number: '100%', label: 'Recommended' },
          ].map((badge, index) => (
            <motion.div
              key={badge.label}
              className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-6 text-center hover:border-white/20 transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <p className="text-4xl font-bold bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 bg-clip-text text-transparent mb-2">
                {badge.number}
              </p>
              <p className="text-gray-400">{badge.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
