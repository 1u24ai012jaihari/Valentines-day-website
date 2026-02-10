import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, Stars, Moon, Heart } from 'lucide-react';
import FloatingHearts from '../components/FloatingHearts';

// Theme changed to Romance/Valentine's (Pinks, Reds, Warmth)
const COLORS = [
    { id: 'red', color: 'bg-gradient-to-br from-red-500 to-rose-700', label: 'Passion', icon: '🌹' },
    { id: 'pink', color: 'bg-gradient-to-br from-pink-400 to-fuchsia-600', label: 'Sweet', icon: '🍭' },
    { id: 'purple', color: 'bg-gradient-to-br from-purple-400 to-violet-600', label: 'Dream', icon: '🌙' },
    { id: 'gold', color: 'bg-gradient-to-br from-amber-300 to-orange-500', label: 'Warmth', icon: '☀️' },
];

const NUMBERS = [1, 2, 5, 6];

const FORTUNES = {
    1: "Someone wants to confess their feelings.",
    2: "Love is closer than you think.",
    5: "A big surprise is coming your way.",
    6: "You have a secret admirer nearby.",
};

const FortuneTeller = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState('pick-color');
    const [selectedColor, setSelectedColor] = useState(null);
    const [selectedNumber, setSelectedNumber] = useState(null);
    const [fortune, setFortune] = useState('');

    const handleColorClick = (color) => {
        setSelectedColor(color);
        setStep('counting-color');

        let count = 0;
        const maxCount = color.label.length;

        const interval = setInterval(() => {
            count++;
            if (count >= maxCount) {
                clearInterval(interval);
                setStep('pick-number');
            }
        }, 500);
    };

    const handleNumberClick = (num) => {
        setSelectedNumber(num);
        setStep('counting-number');

        let count = 0;
        const maxCount = num;

        const interval = setInterval(() => {
            count++;
            if (count >= maxCount) {
                clearInterval(interval);
                setFortune(FORTUNES[num] || "Good things are coming.");
                setStep('reveal');
            }
        }, 400);
    };

    return (
        <div className="min-h-screen bg-[#2c0b0e] relative overflow-hidden flex flex-col items-center justify-center font-serif text-white selection:bg-rose-500/30">

            {/* Animated Background - Valentine Themed */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-rose-900/40 via-[#2c0b0e] to-[#2c0b0e]"></div>
                <FloatingHearts />
                <Stars className="absolute top-10 right-20 text-rose-300/20 w-12 h-12 animate-pulse" />
                <Heart className="absolute top-20 left-10 text-pink-500/10 w-24 h-24 fill-current animate-pulse" />
            </div>

            <motion.h1
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1 }}
                className="text-4xl md:text-7xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-rose-200 via-pink-200 to-red-200 mb-8 md:mb-12 z-10 drop-shadow-[0_0_15px_rgba(244,63,94,0.3)] text-center px-4"
            >
                Cupid's Origami
            </motion.h1>

            <div className="relative z-10 w-full max-w-md aspect-square flex items-center justify-center perspective-[1000px] px-4">

                {/* The Origami Container */}
                <motion.div
                    className="w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 relative preserve-3d"
                    animate={
                        step === 'counting-color' || step === 'counting-number'
                            ? {
                                rotateZ: [0, 5, -5, 5, 0],
                                scale: [1, 0.95, 1],
                                rotateX: [0, 10, -10, 0] // 3D wobble
                            }
                            : { rotateZ: 0, scale: 1, rotateX: 0 }
                    }
                    transition={{
                        duration: 0.6,
                        repeat: (step === 'counting-color' || step === 'counting-number') ? Infinity : 0
                    }}
                >
                    <AnimatePresence mode='wait'>

                        {/* PHASE 1: PICK COLOR */}
                        {step === 'pick-color' && (
                            <motion.div
                                key="colors"
                                initial={{ opacity: 0, scale: 0.8, rotate: -20 }}
                                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                                exit={{ opacity: 0, scale: 0.5, rotate: 20 }}
                                className="w-full h-full grid grid-cols-2 grid-rows-2 gap-4 p-4"
                            >
                                {COLORS.map((c, i) => (
                                    <motion.button
                                        key={c.id}
                                        onClick={() => handleColorClick(c)}
                                        whileHover={{ scale: 1.05, filter: 'brightness(1.2)' }}
                                        whileTap={{ scale: 0.95 }}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.1 }}
                                        className={`${c.color} relative rounded-2xl shadow-[0_10px_20px_rgba(0,0,0,0.3)] flex flex-col items-center justify-center cursor-pointer border-2 border-white/20 group overflow-hidden`}
                                    >
                                        <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                        <span className="text-4xl mb-2 drop-shadow-md">{c.icon}</span>
                                        <span className="font-bold text-white text-xl uppercase tracking-widest drop-shadow-sm">{c.label}</span>
                                    </motion.button>
                                ))}
                            </motion.div>
                        )}

                        {/* ANIMATION STATE (Counting) */}
                        {(step === 'counting-color' || step === 'counting-number') && (
                            <motion.div
                                key="counting"
                                initial={{ opacity: 0, scale: 0.5 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 1.5 }}
                                className="absolute inset-0 flex items-center justify-center bg-rose-900/80 backdrop-blur-sm rounded-full border-4 border-rose-500/30"
                            >
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                    className="absolute inset-0 border-t-4 border-rose-400 rounded-full"
                                ></motion.div>
                                <span className="text-4xl font-mono text-rose-300 font-bold tracking-widest animate-pulse">
                                    {step === 'counting-color' ? "SPELLING..." : "COUNTING..."}
                                </span>
                            </motion.div>
                        )}

                        {/* PHASE 2: PICK NUMBER */}
                        {step === 'pick-number' && (
                            <motion.div
                                key="numbers"
                                initial={{ opacity: 0, rotateY: 90 }}
                                animate={{ opacity: 1, rotateY: 0 }}
                                exit={{ opacity: 0, rotateY: -90 }}
                                className="w-full h-full grid grid-cols-2 grid-rows-2 gap-4 p-4"
                            >
                                {NUMBERS.map((n, i) => (
                                    <motion.button
                                        key={n}
                                        onClick={() => handleNumberClick(n)}
                                        whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }}
                                        whileTap={{ scale: 0.9 }}
                                        initial={{ opacity: 0, scale: 0 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{
                                            type: "spring",
                                            delay: i * 0.1
                                        }}
                                        className="bg-white/10 backdrop-blur-md rounded-full shadow-[0_0_15px_rgba(255,255,255,0.1)] flex items-center justify-center cursor-pointer border border-white/20 hover:bg-white/20 hover:border-pink-300 transition-all text-5xl font-bold text-pink-200"
                                    >
                                        {n}
                                    </motion.button>
                                ))}
                            </motion.div>
                        )}

                        {/* PHASE 3: REVEAL */}
                        {step === 'reveal' && (
                            <motion.div
                                key="reveal"
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ type: "spring", stiffness: 100, damping: 12 }}
                                className="absolute inset-0 z-30 flex items-center justify-center"
                            >
                                <div className="relative w-full h-full bg-gradient-to-br from-rose-800 to-red-900 rounded-3xl p-8 flex flex-col items-center justify-center text-center shadow-[0_0_50px_rgba(244,63,94,0.5)] border border-white/20">
                                    <Sparkles className="text-yellow-300 w-16 h-16 mb-4 animate-[spin_3s_linear_infinite]" />

                                    <h2 className="text-rose-200 font-serif text-2xl font-bold mb-4 uppercase tracking-widest border-b border-rose-500/30 pb-2 w-full">
                                        Cupid Says...
                                    </h2>

                                    <motion.p
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.5 }}
                                        className="text-2xl md:text-3xl font-handwriting text-white leading-relaxed drop-shadow-md"
                                    >
                                        "{fortune}"
                                    </motion.p>


                                </div>
                            </motion.div>
                        )}

                    </AnimatePresence>
                </motion.div>
            </div>

            {/* Instruction / Navigation */}
            <div className="mt-16 h-20 z-10 flex flex-col items-center justify-center">
                <AnimatePresence mode='wait'>
                    {step === 'pick-color' && (
                        <motion.p
                            key="inst-color"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="text-rose-300 text-lg tracking-widest uppercase animate-pulse"
                        >
                            Choose a Color
                        </motion.p>
                    )}
                    {step === 'pick-number' && (
                        <motion.p
                            key="inst-num"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="text-rose-300 text-lg tracking-widest uppercase animate-pulse"
                        >
                            Choose a Number
                        </motion.p>
                    )}
                    {step === 'reveal' && (
                        <motion.button
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => navigate('/landing')}
                            className="bg-white text-rose-900 px-10 py-4 rounded-full font-bold text-lg shadow-[0_0_20px_rgba(255,255,255,0.4)] hover:bg-rose-50 transition-all flex items-center gap-3 group"
                        >
                            <span>Begin Journey</span>
                            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                        </motion.button>
                    )}
                </AnimatePresence>
            </div>

        </div>
    );
};

export default FortuneTeller;
