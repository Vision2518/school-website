import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import popup from "../assets/popup.png"

const AdmissionPopup = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  const closePopup = () => {
    setIsOpen(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
  className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-md p-3 sm:p-6"
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  exit={{ opacity: 0 }}
  onClick={closePopup}
>
  <motion.div
    className="relative flex h-[95vh] max-w-[95vw] items-center justify-center"
    initial={{ scale: 0.95 }}
    animate={{ scale: 1 }}
    onClick={(e) => e.stopPropagation()}
  >
    <button
      onClick={closePopup}
      className="absolute -right-3 -top-3 z-20 rounded-full bg-white p-2 shadow-lg"
      aria-label="Close popup"
    >
      <X size={22} />
    </button>

    <img
      src={popup}
      alt="Admissions Open 2083 B.S."
      className="max-h-[95vh] max-w-[95vw] w-auto h-auto object-contain rounded-lg shadow-2xl"
    />
  </motion.div>
</motion.div>
      )}
    </AnimatePresence>
  );
};
export default AdmissionPopup;
