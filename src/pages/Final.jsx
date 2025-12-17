import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import Fireworks from '../components/Fireworks';
import AnimatedText from '../components/AnimatedText';
import GlassCard from '../components/GlassCard';

const Final = () => {
    const [celebrate, setCelebrate] = useState(false);
    const [muted, setMuted] = useState(true);

    const handleSurprise = () => {
        setCelebrate(true);
        setMuted(false);
    };

    return (
        <PageWrapper className="flex flex-col items-center justify-center min-h-screen relative overflow-hidden">
            <Fireworks isActive={celebrate} />

            {!celebrate ? (
                <div className="z-10 text-center space-y-12">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-accent-rose text-sm tracking-[0.3em] uppercase"
                    >
                        One Final Moment
                    </motion.div>

                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleSurprise}
                        className="group relative px-12 py-6 bg-transparent border border-accent-gold/30 rounded-full text-white font-medium text-xl tracking-widest uppercase overflow-hidden transition-all duration-500 hover:border-accent-gold hover:shadow-[0_0_50px_rgba(255,215,0,0.3)]"
                    >
                        <span className="relative z-10">Unwrap Gift</span>
                        <div className="absolute inset-0 bg-accent-gold/10 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center ease-out" />
                    </motion.button>
                </div>
            ) : (
                <div className="z-10 text-center space-y-10 px-4">
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                    >
                        <h1 className="text-5xl md:text-8xl font-heading font-bold text-transparent bg-clip-text bg-gradient-to-br from-white via-accent-rose to-accent-gold drop-shadow-2xl">
                            Cherished.
                        </h1>
                    </motion.div>

                    <AnimatedText
                        text="Here's to another beautiful year around the sun."
                        className="text-xl md:text-2xl text-gray-200 justify-center font-light"
                        delay={1.5}
                    />

                    <GlassCard
                        delay={2.5}
                        className="max-w-xl mx-auto border-white/10 mt-12 !p-10"
                    >
                        <Sparkles className="w-8 h-8 text-accent-gold mx-auto mb-6 animate-pulse-slow" />
                        <p className="text-gray-300 leading-loose font-serif italic text-lg">
                            "May you always find light in the darkest places, and love in the smallest moments."
                        </p>
                        <div className="mt-6 w-12 h-[1px] bg-white/20 mx-auto" />
                        <p className="text-white mt-6 font-medium tracking-widest text-sm uppercase">Forever Your Friend</p>
                    </GlassCard>
                </div>
            )}

            {celebrate && (
                <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onClick={() => setMuted(!muted)}
                    className="fixed bottom-8 right-8 p-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-full hover:bg-white/10 transition-colors z-50 text-white/50 hover:text-white"
                >
                    {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                </motion.button>
            )}
        </PageWrapper>
    );
};

export default Final;
