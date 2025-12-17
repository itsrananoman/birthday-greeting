import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Code, Music, Camera, Coffee, ArrowRight, Zap, Target, Smile, Star } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import GlassCard from '../components/GlassCard';

const highlights = [
    { icon: <Zap />, label: "Creative", desc: "Finding elegance in solutions." },
    { icon: <Target />, label: "Driven", desc: "Pursuing goals with grace." },
    { icon: <Smile />, label: "Radiant", desc: "Lighting up every room." },
    { icon: <Star />, label: "Unique", desc: "One of a kind spirit." },
];



const Highlights = () => {
    const navigate = useNavigate();

    return (
        <PageWrapper className="flex flex-col items-center justify-center min-h-screen px-6 py-20 relative overflow-hidden">

            {/* Background elements */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent-rose/5 rounded-full blur-[120px] pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="text-center mb-16 space-y-4"
            >
                <h2 className="text-3xl md:text-5xl font-heading font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-white/70">
                    Your Highlights
                </h2>
                <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-accent-rose to-transparent mx-auto opacity-50" />
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20 w-full max-w-6xl">
                {highlights.map((item, idx) => (
                    <GlassCard key={idx} delay={idx * 0.1} className="flex flex-col items-center text-center group hover:bg-white/5 transition-all duration-500 cursor-default">
                        <div className="p-4 bg-white/5 rounded-full mb-6 text-accent-gold group-hover:scale-110 group-hover:text-white transition-all duration-300 ring-1 ring-white/10 group-hover:ring-accent-gold/50">
                            {React.cloneElement(item.icon, { className: "w-6 h-6" })}
                        </div>
                        <h3 className="font-heading font-semibold text-xl mb-2 text-white">{item.label}</h3>
                        <p className="text-sm text-gray-400 font-light">{item.desc}</p>
                    </GlassCard>
                ))}
            </div>



            <motion.button
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 1 }}
                onClick={() => navigate('/final')}
                className="mt-20 px-8 py-3 rounded-full border border-white/20 text-white font-medium hover:bg-white hover:text-wine transition-all duration-300 flex items-center gap-3 group tracking-wider"
            >
                The Grand Finale <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
        </PageWrapper>
    );
};

export default Highlights;
