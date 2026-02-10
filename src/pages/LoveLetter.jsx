import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLove } from '../context/LoveContext';
import { PenTool, Sparkles, Heart } from 'lucide-react';
import FloatingHearts from '../components/FloatingHearts';

const LoveLetter = () => {
    const navigate = useNavigate();
    const [loveLetter, setLoveLetter] = useState(
        "My dearest,\n\nFrom the moment you walked into my life, everything changed. You became my happiest hello and my hardest goodbye. Every day with you feels like a beautiful adventure, and I wouldn't want to share it with anyone else.\n\nYou are the reason I smile at my phone like an idiot and the reason I believe in love. Thank you for being you.\n\nForever yours,"
    );

    const handleSeal = () => {
        // Add a small vibration/seal effect before navigating
        navigate('/reveal');
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 to-rose-100 flex flex-col items-center p-4 relative overflow-hidden font-serif">

            {/* Background Effects */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <FloatingHearts />
            </div>

            <motion.h1
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-4xl md:text-6xl font-serif text-amber-900 my-8 relative z-10 drop-shadow-sm flex items-center gap-3"
            >
                <Sparkles className="text-amber-500 animate-pulse" /> The Heartfelt Words
            </motion.h1>

            <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.8, type: "spring" }}
                className="w-full max-w-2xl bg-[#fffcf5] p-8 md:p-12 shadow-[0_10px_40px_rgba(0,0,0,0.1)] rounded-xl border border-amber-200 relative z-10 hover:shadow-2xl transition-shadow duration-500"
                style={{
                    backgroundImage: 'linear-gradient(#e5e5f7 1px, transparent 1px)',
                    backgroundSize: '100% 2.5rem'
                }}
            >
                {/* Decorative Corner flourish */}
                <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-amber-200 rounded-tr-xl opacity-50"></div>
                <div className="absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-amber-200 rounded-bl-xl opacity-50"></div>

                {/* Letter Header */}
                <div className="flex justify-between items-start mb-8">
                    <div className="text-amber-800 font-serif italic text-lg opacity-80">
                        {new Date().toLocaleDateString(undefined, { dateStyle: 'long' })}
                    </div>
                    <motion.div
                        animate={{ rotate: [0, 10, 0] }}
                        transition={{ duration: 4, repeat: Infinity }}
                    >
                        <PenTool className="text-amber-600 w-6 h-6" />
                    </motion.div>
                </div>

                {/* Content - Showing with specific line height to match lines */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="w-full min-h-[400px] text-2xl md:text-3xl font-handwriting text-gray-800 leading-[2.5rem] whitespace-pre-wrap select-none relative"
                >
                    {loveLetter}

                    {/* Animated Cursor effect at the end */}
                    <motion.span
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{ repeat: Infinity, duration: 0.8 }}
                        className="inline-block w-1 h-8 bg-amber-800 ml-1 align-middle"
                    />
                </motion.div>

                {/* Seal Button */}
                <div className="mt-12 flex justify-center sticky bottom-0 pb-4">
                    <motion.button
                        onClick={handleSeal}
                        whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(220, 38, 38, 0.4)" }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-gradient-to-r from-red-700 to-rose-600 text-white px-10 py-4 rounded-full font-serif font-bold text-lg shadow-xl hover:bg-red-800 transition-all group flex items-center gap-3 relative overflow-hidden"
                    >
                        <span className="relative z-10 flex items-center gap-2">
                            Seal with Love <Heart className="w-5 h-5 fill-current" />
                        </span>

                        {/* Shine effect */}
                        <div className="absolute top-0 -left-full w-full h-full bg-linear-to-r from-transparent via-white/20 to-transparent skew-x-12 group-hover:animate-shine" />
                    </motion.button>
                </div>
            </motion.div>

        </div>
    );
};

export default LoveLetter;
