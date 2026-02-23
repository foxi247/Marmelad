import { motion } from 'framer-motion';
import { Phone, MapPin, Mail } from 'lucide-react';

interface ContactSectionProps {
  onCallClick: () => void;
}

export default function ContactSection({ onCallClick }: ContactSectionProps) {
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden bg-gradient-to-b from-black via-slate-900/30 to-black">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 -right-40 w-96 h-96 bg-gradient-to-bl from-amber-500/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-gradient-to-tr from-rose-500/10 to-transparent rounded-full blur-3xl" />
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
            <span className="text-white">Visit or Contact Us</span>
            <br />
            <span className="bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 bg-clip-text text-transparent">
              We're Waiting for You
            </span>
          </h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Contact Info */}
          <motion.div className="space-y-8" variants={itemVariants}>
            {/* Address */}
            <motion.div
              className="backdrop-blur-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-3xl p-8 hover:border-white/40 transition-all duration-500"
              whileHover={{ y: -5 }}
            >
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-gradient-to-br from-amber-500/20 to-rose-500/20">
                    <MapPin className="h-6 w-6 text-amber-500" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Location</h3>
                  <p className="text-gray-400">2Ak2 Heydar Aliyev Street</p>
                  <p className="text-gray-400">Derbent, Republic of Dagestan</p>
                  <p className="text-gray-400">Russia</p>
                  <motion.a
                    href="https://maps.google.com/?q=2Ak2+Heydar+Aliyev+Street+Derbent"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-4 text-amber-500 hover:text-rose-500 font-semibold transition-colors duration-300"
                    whileHover={{ x: 5 }}
                  >
                    Open in Maps →
                  </motion.a>
                </div>
              </div>
            </motion.div>

            {/* Phone */}
            <motion.div
              className="backdrop-blur-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-3xl p-8 hover:border-white/40 transition-all duration-500"
              whileHover={{ y: -5 }}
            >
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-gradient-to-br from-amber-500/20 to-rose-500/20">
                    <Phone className="h-6 w-6 text-amber-500" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Phone</h3>
                  <p className="text-gray-400 mb-4">Call us directly or send a message</p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <motion.a
                      href="tel:+79848886888"
                      className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-gradient-to-r from-amber-500 to-rose-500 text-white font-bold hover:shadow-lg hover:shadow-amber-500/50 transition-all duration-300"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Call Now
                    </motion.a>
                    <motion.a
                      href="https://wa.me/79848886888"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-4 py-2 rounded-lg border border-white/20 text-white font-bold hover:border-white/40 hover:bg-white/10 transition-all duration-300"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      WhatsApp
                    </motion.a>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Hours */}
            <motion.div
              className="backdrop-blur-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-3xl p-8 hover:border-white/40 transition-all duration-500"
              whileHover={{ y: -5 }}
            >
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-gradient-to-br from-amber-500/20 to-rose-500/20">
                    <Mail className="h-6 w-6 text-amber-500" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Hours</h3>
                  <p className="text-gray-400">Contact us for current operating hours</p>
                  <p className="text-gray-500 text-sm mt-2">We're typically open in the evenings</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Map Placeholder */}
          <motion.div
            className="backdrop-blur-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-3xl overflow-hidden h-96 lg:h-auto"
            variants={itemVariants}
          >
            {/* Map placeholder */}
            <div className="w-full h-full bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center text-gray-400">
              <div className="text-center">
                <MapPin className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p className="text-lg font-semibold mb-4">Derbent, Republic of Dagestan</p>
                <motion.a
                  href="https://maps.google.com/?q=2Ak2+Heydar+Aliyev+Street+Derbent"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-6 py-2 bg-gradient-to-r from-amber-500 to-rose-500 text-white rounded-lg font-bold hover:shadow-lg transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  View Full Map
                </motion.a>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* CTA Bar */}
        <motion.div
          className="mt-16 backdrop-blur-xl bg-gradient-to-r from-amber-500/20 via-orange-500/20 to-rose-500/20 border border-white/20 rounded-3xl p-8 md:p-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Experience Marmelad?</h3>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Book your table now and prepare for an unforgettable evening of premium hookah, exquisite flavors, and the finest atmosphere in Derbent.
          </p>
          <motion.button
            onClick={onCallClick}
            className="inline-block bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 hover:from-amber-600 hover:via-orange-600 hover:to-rose-600 text-white px-8 py-4 rounded-xl font-bold transition-all duration-300 shadow-lg shadow-amber-500/50 text-lg"
            whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(217, 119, 6, 1)' }}
            whileTap={{ scale: 0.95 }}
          >
            Book a Table
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
