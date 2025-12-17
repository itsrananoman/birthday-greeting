import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageWrapper from '../components/PageWrapper';
import AnimatedText from '../components/AnimatedText';

const BIRTHDAY_NAME = "Farhan"; // Easy to change

const Landing = () => {
    const navigate = useNavigate();

    return (
        <PageWrapper className="flex flex-col items-center justify-center h-screen relative overflow-hidden">
            {/* Ambient light effects specific to Landing */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-accent-rose/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="z-10 text-center space-y-12 px-6">
                <div className="space-y-0">
                    <div className="flex flex-col items-center">
                        <AnimatedText
                            text="Happy Birthday"
                            className="text-5xl md:text-8xl font-heading font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/70 justify-center drop-shadow-lg"
                            delay={0.5}
                        />
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.5, duration: 1 }}
                            className="text-4xl md:text-7xl font-heading font-bold text-accent-rose mt-0"
                        >
                            {BIRTHDAY_NAME}
                        </motion.div>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 2.5, duration: 1 }}
                            className="mt-4 text-white/60 text-sm md:text-base font-light tracking-widest uppercase"
                        >
                            A celebration made just for you
                        </motion.p>
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 2.5, duration: 0.5 }}
                >
                    <button
                        onClick={() => navigate('/reveal')}
                        className="group relative px-10 py-5 bg-transparent border border-white/20 rounded-full text-white font-medium text-lg tracking-wider overflow-hidden transition-all duration-300 hover:border-white/50 hover:shadow-[0_0_40px_rgba(255,255,255,0.2)]"
                    >
                        <span className="relative z-10 group-hover:text-wine transition-colors duration-300">Open Gift</span>
                        <div className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left ease-out" />

                        {/* Glow effect */}
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-accent-glow blur-xl" />
                    </button>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 3.5 }}
                        className="mt-6 text-white/40 text-sm font-light tracking-widest uppercase"
                    >
                        Tap to begin the journey
                    </motion.p>
                </motion.div>
            </div>
        </PageWrapper>
    );
};

export default Landing;
