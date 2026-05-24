import { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const WaterCursor = () => {
    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    // Smooth liquid physics
    const springConfig = { damping: 25, stiffness: 400 };
    const cursorXSpring = useSpring(cursorX, springConfig);
    const cursorYSpring = useSpring(cursorY, springConfig);

    useEffect(() => {
        const moveCursor = (e) => {
            cursorX.set(e.clientX - 10);
            cursorY.set(e.clientY - 10);

            // Interaction Check (Hovering clickable?)
            const target = e.target;
            const isClickable = target.tagName === 'BUTTON' || target.tagName === 'A' || target.closest('button') || target.closest('a');
            setIsHovering(!!isClickable);
        };

        window.addEventListener('mousemove', moveCursor);
        return () => window.removeEventListener('mousemove', moveCursor);
    }, []);

    const [isHovering, setIsHovering] = useState(false);

    // Dynamic styles for the cursor
    // If hovering, it expands.
    const variants = {
        default: {
            height: 20,
            width: 20,
            backgroundColor: "rgba(99, 102, 241, 0.5)",
            filter: "blur(0px)",
            border: "1px solid rgba(255, 255, 255, 0.5)"
        },
        hover: {
            height: 60,
            width: 60,
            backgroundColor: "rgba(99, 102, 241, 0.2)",
            filter: "blur(5px)",
            border: "1px solid rgba(255, 255, 255, 0.8)",
            mixBlendMode: "screen"
        }
    };

    return (
        <motion.div
            className="water-cursor"
            variants={variants}
            animate={isHovering ? "hover" : "default"}
            style={{
                translateX: cursorXSpring,
                translateY: cursorYSpring,
                position: 'fixed',
                left: 0,
                top: 0,
                zIndex: 9999,
                pointerEvents: 'none',
                borderRadius: '50%',
            }}
        >
            {/* Trailing Liquid Effect */}
            <motion.div
                style={{
                    width: '100%', height: '100%', borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(255,255,255,0.8) 0%, rgba(99,102,241,0) 70%)',
                    opacity: 0.6
                }}
            />
        </motion.div>
    );
};

export default WaterCursor;
