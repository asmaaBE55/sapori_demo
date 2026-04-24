import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export default function WhatsAppFloat() {
  return (
    <motion.a
      href="https://wa.me/41783204929?text=Ciao!%20Vorrei%20informazioni%20su%20Sapore%20%26%20Sapori"
      target="_blank"
      rel="noreferrer"
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.5, type: "spring", stiffness: 180 }}
      className="fixed bottom-6 right-6 z-40 wa-floating flex items-center gap-3 bg-[#25D366] text-white pl-4 pr-5 py-3 rounded-full shadow-xl hover:bg-[#1fbf5c] transition-transform"
      aria-label="Contattaci su WhatsApp"
      data-testid="whatsapp-float-btn"
    >
      <MessageCircle size={22} className="fill-white" />
      <span className="hidden md:inline text-sm font-medium tracking-wide">WhatsApp</span>
    </motion.a>
  );
}
