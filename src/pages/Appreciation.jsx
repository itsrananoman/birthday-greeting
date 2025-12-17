import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Star, Compass, ArrowRight } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import GlassCard from '../components/GlassCard';

const messages = [
    {
        icon: <Heart className="w-6 h-6 text-accent-rose" />,
        title: "Kindness",
        text: "Your heart has a way of making everyone feel seen. A true gift to the world."
    },
    {
        icon: <Star className="w-6 h-6 text-accent-gold" />,
        title: "Brilliance",
        text: "Your mind shines bright, illuminating paths for others to follow."
    },
    {
        icon: <Compass className="w-6 h-6 text-blue-200" />,
        title: "Guidance",
        text: "In a chaotic world, your wisdom acts as a steady north star."
    }
];

const Appreciation = () => {
    const navigate = useNavigate();

    return (
        <PageWrapper className="flex flex-col items-center justify-center min-h-screen px-6 py-20 relative overflow-hidden">

            <motion.div
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-16 space-y-4"
            >
                <h2 className="text-3xl md:text-5xl font-heading font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-white/70">
                    Why We Celebrate You
                </h2>
                <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-accent-gold to-transparent mx-auto opacity-50" />
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl w-full perspective-1000">
                {messages.map((msg, idx) => (
                    <GlassCard
                        key={idx}
                        delay={idx * 0.2}
                        className="group hover:-translate-y-2 transition-transform duration-500 will-change-transform"
                    >
                        <div className="mb-6 p-4 bg-white/5 rounded-full w-fit group-hover:bg-white/10 transition-colors duration-300 ring-1 ring-white/10">
                            {msg.icon}
                        </div>
                        <h3 className="text-xl font-heading font-semibold mb-3 text-white tracking-wide">{msg.title}</h3>
                        <p className="text-gray-300 font-light leading-relaxed text-sm">
                            {msg.text}
                        </p>
                    </GlassCard>
                ))}
            </div>

            <motion.button
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 }}
                onClick={() => navigate('/highlights')}
                className="mt-20 flex items-center gap-3 text-white/70 hover:text-accent-gold transition-colors duration-300 group text-sm tracking-[0.2em] uppercase"
            >
                Key Moments <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.button>
        </PageWrapper>
    );
};

export default Appreciation;
