import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const FireworkParticle = React.memo(({ x, y, color }) => {
    const angle = Math.random() * Math.PI * 2;
    const velocity = Math.random() * 100 + 50;

    return (
        <motion.div
            initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
            animate={{
                x: Math.cos(angle) * velocity,
                y: Math.sin(angle) * velocity,
                opacity: 0,
                scale: 0
            }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute w-2 h-2 rounded-full"
            style={{
                left: x, top: y,
                backgroundColor: color,
                willChange: 'transform, opacity'
            }}
        />
    );
});

const Fireworks = ({ isActive }) => {
    const [explosions, setExplosions] = useState([]);

    useEffect(() => {
        if (!isActive) return;

        const interval = setInterval(() => {
            const id = Date.now();
            const x = Math.random() * window.innerWidth;
            const y = Math.random() * (window.innerHeight / 2); // Top half
            setExplosions(prev => [...prev, { id, x, y, color: ['#ffd700', '#ff007a', '#00ffed'][Math.floor(Math.random() * 3)] }]);

            // Cleanup
            setTimeout(() => {
                setExplosions(prev => prev.filter(e => e.id !== id));
            }, 2000);
        }, 800);

        return () => clearInterval(interval);
    }, [isActive]);

    return (
        <div className="fixed inset-0 pointer-events-none z-0">
            {explosions.map(exp => (
                <div key={exp.id} className="absolute" style={{ left: exp.x, top: exp.y }}>
                    {[...Array(20)].map((_, i) => (
                        <FireworkParticle key={i} x={0} y={0} color={exp.color} />
                    ))}
                </div>
            ))}
        </div>
    );
};

export default React.memo(Fireworks);
