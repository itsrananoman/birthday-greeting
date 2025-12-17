import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronDown, Sparkles } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import AnimatedText from '../components/AnimatedText';
import Confetti from '../components/Confetti';
import GlassCard from '../components/GlassCard';

const BIRTHDAY_NAME = "You";

const Reveal = () => {
    const navigate = useNavigate();

    return (
        <PageWrapper className="flex flex-col items-center justify-center h-screen relative overflow-hidden">
            <Confetti count={150} />

            {/* Premium Glow Background */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                transition={{ duration: 2 }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-accent-gold/20 to-accent-rose/20 blur-[100px] rounded-full pointer-events-none"
            />

            <div className="z-10 text-center space-y-8 px-4 w-full max-w-4xl">

                <GlassCard className="flex flex-col items-center !p-12 md:!p-16 border-white/10">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, type: "spring" }}
                        className="mb-8"
                    >
                        <Sparkles className="w-12 h-12 text-accent-gold animate-pulse-slow" />
                    </motion.div>

                    <div className="space-y-2">
                        <AnimatedText
                            text="This Moment Is Yours"
                            className="text-3xl md:text-5xl font-heading font-bold text-white justify-center tracking-tight"
                            speed={0.05}
                        />
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1, duration: 0.8 }}
                            className="text-5xl md:text-8xl font-heading font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-accent-gold via-yellow-200 to-accent-gold drop-shadow-sm"
                        >
                            {BIRTHDAY_NAME}
                        </motion.h1>
                    </div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 2, duration: 1 }}
                        className="mt-8 max-w-lg mx-auto"
                    >
                        <p className="text-lg md:text-xl text-gray-200 font-light leading-relaxed">
                            "May your year be filled with as much joy, wonder, and beauty as you bring into the world."
                        </p>
                    </motion.div>
                </GlassCard>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, y: [0, 10, 0] }}
                transition={{ delay: 3.5, duration: 2, repeat: Infinity }}
                className="absolute bottom-10 cursor-pointer z-20"
                onClick={() => navigate('/appreciation')}
            >
                <div className="flex flex-col items-center text-white/50 hover:text-white transition-colors group">
                    <span className="text-xs mb-2 tracking-[0.3em] uppercase group-hover:tracking-[0.4em] transition-all">Next Chapter</span>
                    <ChevronDown size={28} />
                </div>
            </motion.div>
        </PageWrapper>
    );
};

export default Reveal;
