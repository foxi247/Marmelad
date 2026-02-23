import { motion } from 'framer-motion';
import { Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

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
    <footer className="relative bg-black border-t border-white/10">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute -top-40 right-1/4 w-80 h-80 bg-gradient-to-bl from-rose-500/5 to-transparent rounded-full blur-3xl" />
        <div className="absolute -bottom-40 left-1/4 w-80 h-80 bg-gradient-to-tr from-amber-500/5 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="relative z-10">
        {/* Main Footer */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-4 gap-12"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            {/* Brand Section */}
            <motion.div variants={itemVariants}>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 bg-clip-text text-transparent mb-4">
                Marmelad
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                Premium hookah lounge and café in the heart of Derbent, dedicated to creating unforgettable experiences.
              </p>
              <div className="flex gap-4">
                {[
                  { icon: Facebook, href: '#' },
                  { icon: Instagram, href: '#' },
                  { icon: Twitter, href: '#' },
                ].map(({ icon: Icon, href }) => (
                  <motion.a
                    key={href}
                    href={href}
                    className="text-gray-400 hover:text-amber-500 transition-colors duration-300"
                    whileHover={{ scale: 1.2, rotate: 5 }}
                  >
                    <Icon size={20} />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div variants={itemVariants}>
              <h4 className="text-lg font-bold text-white mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {['Home', 'Atmosphere', 'Menu', 'Reviews', 'Gallery', 'Contact'].map((link) => (
                  <li key={link}>
                    <a href={`#${link.toLowerCase()}`} className="text-gray-400 hover:text-amber-500 transition-colors duration-300 text-sm">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Info */}
            <motion.div variants={itemVariants}>
              <h4 className="text-lg font-bold text-white mb-6">Info</h4>
              <ul className="space-y-3">
                <li>
                  <a href="#" className="text-gray-400 hover:text-amber-500 transition-colors duration-300 text-sm">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-amber-500 transition-colors duration-300 text-sm">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-amber-500 transition-colors duration-300 text-sm">
                    Accessibility
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-amber-500 transition-colors duration-300 text-sm">
                    Sitemap
                  </a>
                </li>
              </ul>
            </motion.div>

            {/* Contact */}
            <motion.div variants={itemVariants}>
              <h4 className="text-lg font-bold text-white mb-6">Contact</h4>
              <p className="text-gray-400 text-sm mb-3">Phone</p>
              <a
                href="tel:+79848886888"
                className="text-amber-500 hover:text-rose-500 font-semibold transition-colors duration-300 block mb-6"
              >
                +7 (984) 888-68-88
              </a>
              <p className="text-gray-400 text-sm mb-2">Location</p>
              <p className="text-gray-400 text-sm">2Ak2 Heydar Aliyev Street, Derbent</p>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          className="border-t border-white/10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
              <p>
                © {currentYear} Marmelad Hookah Lounge. All rights reserved.
              </p>
              <p className="text-center">
                Crafted with <span className="text-rose-500">❤️</span> for premium experiences
              </p>
              <p>
                <a href="https://maps.google.com/?q=2Ak2+Heydar+Aliyev+Street+Derbent" target="_blank" rel="noopener noreferrer" className="text-amber-500 hover:text-rose-500 transition-colors duration-300">
                  Derbent, Dagestan
                </a>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
