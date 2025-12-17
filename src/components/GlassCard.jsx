import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

const GlassCard = ({ children, className, delay = 0 }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay, ease: "easeOut" }}
            className={clsx(
                "relative backdrop-blur-xl bg-glass border border-glass-border shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] rounded-[2rem] p-8",
                className
            )}
        >
            {/* Premium glossy overlay */}
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none opacity-50" />
            {children}
        </motion.div>
    );
};

export default React.memo(GlassCard);
