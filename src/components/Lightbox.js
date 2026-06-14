import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowLeft, ArrowRight } from 'lucide-react';

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
  exit: { opacity: 0, transition: { duration: 0.25 } },
};

const imageVariants = {
  hidden: { scale: 0.9, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { duration: 0.4, ease: [0.25, 1, 0.5, 1] },
  },
  exit: {
    scale: 0.9,
    opacity: 0,
    transition: { duration: 0.25 },
  },
};

const Lightbox = ({ images, currentIndex, onClose, onPrev, onNext }) => {
  useEffect(() => {
    if (currentIndex === null) return;
    document.body.style.overflow = 'hidden';

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [currentIndex, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {currentIndex !== null && (
        <motion.div
          className="lightbox-overlay"
          variants={overlayVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={onClose}
        >
          <motion.button
            className="lightbox-close"
            onClick={onClose}
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
          >
            <X size={24} />
          </motion.button>

          {images.length > 1 && (
            <>
              <motion.button
                className="lightbox-nav lightbox-prev"
                onClick={(e) => { e.stopPropagation(); onPrev(); }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <ArrowLeft size={24} />
              </motion.button>
              <motion.button
                className="lightbox-nav lightbox-next"
                onClick={(e) => { e.stopPropagation(); onNext(); }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <ArrowRight size={24} />
              </motion.button>
            </>
          )}

          <motion.div
            className="lightbox-content"
            onClick={(e) => e.stopPropagation()}
            variants={imageVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <img
              src={images[currentIndex]}
              alt={`Project ${currentIndex + 1}`}
              className="lightbox-image"
            />
            <div className="lightbox-counter">
              {currentIndex + 1} / {images.length}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Lightbox;
