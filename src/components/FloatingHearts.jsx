import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const FloatingHearts = () => {
    const [hearts, setHearts] = useState([]);

    useEffect(() => {
        // Generate initial set of hearts
        const initialHearts = Array.from({ length: 15 }).map((_, i) => ({
            id: i,
            x: Math.random() * 100, // Random horizontal position %
            scale: Math.random() * 0.5 + 0.3, // Random size
            duration: Math.random() * 10 + 10, // Slower duration (10-20s)
            delay: Math.random() * 5,
            opacity: Math.random() * 0.3 + 0.1, // 10-40% opacity
        }));
        setHearts(initialHearts);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
            {hearts.map((heart) => (
                <motion.div
                    key={heart.id}
                    className="absolute bottom-[-10%] text-accent-rose blur-[2px]"
                    style={{
                        left: `${heart.x}%`,
                        scale: heart.scale,
                        opacity: heart.opacity,
                        willChange: 'transform',
                    }}
                    animate={{
                        y: [0, -1200], // Float up off screen
                        x: [0, Math.sin(heart.id) * 50], // Gentle sway
                    }}
                    transition={{
                        duration: heart.duration,
                        repeat: Infinity,
                        delay: heart.delay,
                        ease: "linear",
                    }}
                >
                    <svg width="100" height="100" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                </motion.div>
            ))}
        </div>
    );
};

export default React.memo(FloatingHearts);
