import { motion, useScroll, useTransform } from "framer-motion";
import { Phone, MapPin } from "lucide-react";

export function Navbar() {
  const { scrollY } = useScroll();
  const background = useTransform(scrollY, [0, 50], ["rgba(5, 5, 5, 0)", "rgba(5, 5, 5, 0.8)"]);
  const backdropFilter = useTransform(scrollY, [0, 50], ["blur(0px)", "blur(12px)"]);

  return (
    <motion.header
      style={{ background, backdropFilter }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 transition-all duration-300"
    >
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <a href="/" className="text-2xl font-black tracking-tighter text-white uppercase">
          Marme<span className="text-transparent bg-clip-text marmalade-gradient">lad</span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          <a href="#atmosphere" className="text-sm font-medium text-white/70 hover:text-white transition-colors uppercase tracking-widest">Атмосфера</a>
          <a href="#menu" className="text-sm font-medium text-white/70 hover:text-white transition-colors uppercase tracking-widest">Меню</a>
          <a href="#reviews" className="text-sm font-medium text-white/70 hover:text-white transition-colors uppercase tracking-widest">Отзывы</a>
          <a href="#contacts" className="text-sm font-medium text-white/70 hover:text-white transition-colors uppercase tracking-widest">Контакты</a>
        </nav>

        <div className="flex items-center gap-4">
          <a href="tel:+79848886888" className="hidden sm:flex items-center gap-2 text-sm font-semibold hover:text-marmalade-400 transition-colors">
            <Phone className="w-4 h-4" />
            <span>+7 (984) 888-68-88</span>
          </a>
          <a href="#contacts" className="glass p-2 rounded-full hover:bg-white/10 transition-colors sm:hidden border-white/20">
            <MapPin className="w-5 h-5" />
          </a>
        </div>
      </div>
    </motion.header>
  );
}
