import { motion } from 'framer-motion';
import { useState } from 'react';
import { X } from 'lucide-react';

export default function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  // Placeholder images with gradient backgrounds
  const images = [
    { id: 1, span: 'md:col-span-2 md:row-span-2', gradient: 'from-amber-600 to-orange-600' },
    { id: 2, span: '', gradient: 'from-orange-600 to-rose-600' },
    { id: 3, span: '', gradient: 'from-rose-600 to-pink-600' },
    { id: 4, span: 'md:col-span-2', gradient: 'from-pink-600 to-red-600' },
    { id: 5, span: '', gradient: 'from-red-600 to-orange-600' },
    { id: 6, span: '', gradient: 'from-orange-500 to-amber-500' },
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
    <section id="gallery" className="relative py-24 md:py-32 overflow-hidden bg-black">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 -right-40 w-96 h-96 bg-gradient-to-bl from-rose-500/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute -bottom-20 left-1/4 w-80 h-80 bg-gradient-to-tr from-amber-500/10 to-transparent rounded-full blur-3xl" />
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
            <span className="text-white">Explore Our</span>
            <br />
            <span className="bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 bg-clip-text text-transparent">
              Gallery
            </span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mt-4">
            A visual journey through the luxury and elegance of Marmelad.
          </p>
        </motion.div>

        {/* Masonry Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {images.map((image) => (
            <motion.div
              key={image.id}
              className={`group relative cursor-pointer overflow-hidden rounded-2xl bg-gradient-to-br ${image.gradient} ${image.span} aspect-square md:aspect-auto`}
              variants={itemVariants}
              onClick={() => setSelectedImage(image.id)}
              whileHover={{ scale: 1.02 }}
            >
              {/* Placeholder with gradient */}
              <div className="absolute inset-0 flex items-center justify-center text-white/50 text-lg font-semibold">
                Gallery Image {image.id}
              </div>

              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <p className="text-white font-bold">View</p>
                </div>
              </div>

              {/* Subtle parallax effect */}
              <motion.div
                className="absolute inset-0"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.6 }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <motion.div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedImage(null)}
        >
          <motion.div
            className="relative bg-gradient-to-br from-amber-600 to-orange-600 rounded-2xl overflow-hidden max-w-2xl w-full aspect-square"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Placeholder */}
            <div className="absolute inset-0 flex items-center justify-center text-white/30 text-2xl font-semibold">
              Gallery Image {selectedImage}
            </div>

            {/* Close button */}
            <motion.button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 z-10 bg-black/50 hover:bg-black/80 text-white p-2 rounded-full transition-all duration-300"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <X size={24} />
            </motion.button>

            {/* Image info */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6 text-white">
              <p className="text-lg font-semibold">Marmelad Premium Lounge</p>
              <p className="text-sm text-gray-300">Experience the luxury and elegance</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
