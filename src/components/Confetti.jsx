import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const colors = ['#ffd700', '#e94560', '#ffffff', '#1a1a2e', '#00ff00'];

const ConfettiPiece = React.memo(({ x, delay }) => {
    return (
        <motion.div
            initial={{ y: -20, x: x, opacity: 1, rotate: 0 }}
            animate={{
                y: window.innerHeight + 50,
                rotate: 360 * (Math.random() > 0.5 ? 1 : -1),
                x: x + (Math.random() * 100 - 50)
            }}
            transition={{
                duration: Math.random() * 2 + 2,
                delay: delay,
                ease: "linear",
                repeat: Infinity,
                repeatDelay: Math.random() * 3
            }}
            className="absolute top-0 w-3 h-3 rounded-full"
            style={{
                backgroundColor: colors[Math.floor(Math.random() * colors.length)],
                willChange: 'transform'
            }}
        />
    );
});

const Confetti = ({ count = 50 }) => {
    const [pieces, setPieces] = useState([]);

    useEffect(() => {
        const newPieces = Array.from({ length: count }).map((_, i) => ({
            id: i,
            x: Math.random() * window.innerWidth,
            delay: Math.random() * 5
        }));
        setPieces(newPieces);
    }, [count]);

    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-20">
            {pieces.map(p => (
                <ConfettiPiece key={p.id} x={p.x} delay={p.delay} />
            ))}
        </div>
    );
};

export default React.memo(Confetti);
