import { motion, AnimatePresence } from 'framer-motion';

export const FadeIn = ({ children, delay = 0, duration = 0.5 }) => (
    <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration, delay }}
    >
        {children}
    </motion.div>
);

export const SlideUp = ({ children, delay = 0 }) => (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -30 }}
        transition={{ duration: 0.6, ease: "easeOut", delay }}
    >
        {children}
    </motion.div>
);

export const HoverCard = ({ children, className }) => (
    <motion.div
        whileHover={{ scale: 1.02, y: -5 }}
        whileTap={{ scale: 0.98 }}
        className={className}
        transition={{ type: "spring", stiffness: 300 }}
    >
        {children}
    </motion.div>
);

export const PageTransition = ({ children }) => (
    <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 20 }}
        transition={{ duration: 0.4 }}
    >
        {children}
    </motion.div>
);

export { AnimatePresence };
