import { motion } from "framer-motion";
import { Phone, MapPin, MessageCircle, Clock, Send } from "lucide-react";
import type { FormEvent } from "react";

const WHATSAPP_PHONE = "79848886888";

const formatDate = (value: string) => {
  const [year, month, day] = value.split("-");
  if (!year || !month || !day) {
    return value;
  }

  return `${day}.${month}.${year}`;
};

export function Contacts() {
  const handleBookingSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = String(formData.get("name") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const date = String(formData.get("date") ?? "").trim();
    const time = String(formData.get("time") ?? "").trim();

    if (!name || !phone || !date || !time) {
      return;
    }

    const message = [
      "Новая заявка на бронь стола",
      "",
      `Имя: ${name}`,
      `Телефон: ${phone}`,
      `Дата: ${formatDate(date)}`,
      `Время: ${time}`,
      "",
      "Отправлено с сайта Marmelad",
    ].join("\n");

    const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
    const openedWindow = window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    if (!openedWindow) {
      window.location.href = whatsappUrl;
    }

    form.reset();
  };

  return (
    <section id="contacts" className="relative py-32 z-10 bg-[#0a0a0a]">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6">
              Ждем <span className="text-transparent bg-clip-text marmalade-gradient">Вас</span>
            </h2>
            <p className="text-xl text-white/60 mb-12 font-light max-w-lg">
              Забронируйте столик заранее, чтобы гарантировать идеальный вечер.
            </p>

            <div className="space-y-8 mb-12">
              <a href="tel:+79848886888" className="flex items-center gap-6 group">
                <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center border-white/10 group-hover:border-marmalade-400/50 transition-colors">
                  <Phone className="w-6 h-6 text-marmalade-400" />
                </div>
                <div>
                  <div className="text-sm text-white/40 uppercase tracking-widest mb-1">Телефон</div>
                  <div className="text-2xl font-bold group-hover:text-marmalade-400 transition-colors">+7 (984) 888-68-88</div>
                </div>
              </a>

              <a href="https://wa.me/79848886888" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 group">
                <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center border-white/10 group-hover:border-green-400/50 transition-colors">
                  <MessageCircle className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <div className="text-sm text-white/40 uppercase tracking-widest mb-1">WhatsApp</div>
                  <div className="text-2xl font-bold group-hover:text-green-400 transition-colors">Написать нам</div>
                </div>
              </a>

              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center border-white/10">
                  <MapPin className="w-6 h-6 text-rose-400" />
                </div>
                <div>
                  <div className="text-sm text-white/40 uppercase tracking-widest mb-1">Адрес</div>
                  <div className="text-xl font-bold">Дербент, ул. Гейдара Алиева, 2Ак2</div>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center border-white/10">
                  <Clock className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <div className="text-sm text-white/40 uppercase tracking-widest mb-1">Режим работы</div>
                  <div className="text-xl font-bold">Ежедневно 14:00 - 02:00</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="relative"
            id="booking"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-marmalade-600/20 to-marmalade-900/40 rounded-3xl blur-3xl z-0" />
            <form
              onSubmit={handleBookingSubmit}
              className="glass p-10 md:p-14 rounded-3xl border border-white/10 relative z-10 flex flex-col gap-6"
            >
              <h3 className="text-3xl font-black uppercase tracking-widest mb-4">Бронь стола</h3>

              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-widest text-white/50 font-bold">Ваше имя</label>
                <input type="text" name="name" className="bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder-white/20 focus:outline-none focus:border-marmalade-400 transition-colors" placeholder="Имя" required />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-widest text-white/50 font-bold">Номер телефона</label>
                <input type="tel" name="phone" className="bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder-white/20 focus:outline-none focus:border-marmalade-400 transition-colors" placeholder="+7 (___) ___-__-__" required />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="text-xs uppercase tracking-widest text-white/50 font-bold">Дата</label>
                  <input type="date" name="date" className="bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder-white/20 focus:outline-none focus:border-marmalade-400 transition-colors" required />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs uppercase tracking-widest text-white/50 font-bold">Время</label>
                  <input type="time" name="time" className="bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder-white/20 focus:outline-none focus:border-marmalade-400 transition-colors" required />
                </div>
              </div>

              <button type="submit" className="mt-4 w-full py-5 bg-gradient-to-r from-marmalade-400 to-marmalade-600 hover:from-marmalade-500 hover:to-marmalade-700 transition-all rounded-xl font-bold uppercase tracking-widest text-white flex justify-center items-center gap-2">
                <Send className="w-5 h-5" />
                Оставить заявку
              </button>

              <p className="text-xs text-center text-white/30 mt-4">
                Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности.
              </p>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Footer minimal integrated */}
      <footer className="mt-32 border-t border-white/5 pt-12 pb-8">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-2xl font-black tracking-tighter text-white uppercase opacity-50 hover:opacity-100 transition-opacity">
            Marme<span className="text-transparent bg-clip-text marmalade-gradient">lad</span>
          </div>
          <p className="text-white/30 text-sm">© {new Date().getFullYear()} Marmelad Дербент. Все права защищены.</p>
          <div className="flex gap-4 text-white/30 text-sm">
            <a href="#" className="hover:text-white transition-colors">Политика</a>
            <a href="#" className="hover:text-white transition-colors">Правила</a>
          </div>
        </div>
      </footer>
    </section>
  );
}
