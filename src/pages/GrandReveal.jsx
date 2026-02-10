import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, PartyPopper } from 'lucide-react';
import FloatingHearts from '../components/FloatingHearts';

import bouquetImg from '../assets/bouquet.png';

const GrandReveal = () => {
    const [noBtnPos, setNoBtnPos] = useState({ x: 0, y: 0 });
    const [yesPressed, setYesPressed] = useState(false);
    const [hoverCount, setHoverCount] = useState(0);

    const handleNoHover = () => {
        setHoverCount(prev => prev + 1);
        const x = Math.random() * 300 - 150; // Wider range
        const y = Math.random() * 300 - 150;
        setNoBtnPos({ x, y });
    };

    const handleYesClick = () => {
        setYesPressed(true);


    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-pink-100 via-red-50 to-rose-200 flex flex-col items-center justify-center overflow-hidden relative p-4">

            {/* Animated Background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <FloatingHearts />
                <div className="absolute top-10 left-10 text-4xl animate-bounce delay-1000 opacity-20">💖</div>
                <div className="absolute bottom-20 right-20 text-4xl animate-bounce delay-500 opacity-20">💘</div>
                <div className="absolute top-1/2 left-20 text-4xl animate-pulse opacity-20">💌</div>
            </div>




            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center relative z-10 w-full max-w-4xl px-4"
            >
                {!yesPressed ? (
                    <div className="bg-white/30 backdrop-blur-md p-6 md:p-12 rounded-[2rem] md:rounded-[3rem] shadow-2xl border-4 border-white mt-8 md:mt-0">
                        <motion.div
                            animate={{ scale: [1, 1.02, 1] }}
                            transition={{ repeat: Infinity, duration: 2 }}
                        >
                            <h2 className="text-4xl md:text-7xl font-serif text-rose-600 mb-6 drop-shadow-md">
                                Will you be my Valentine?
                            </h2>
                        </motion.div>

                        <p className="text-lg md:text-xl text-rose-800 mb-8 md:mb-12 font-medium">There's only one right answer... 😉</p>

                        <div className="flex flex-col md:flex-row gap-6 md:gap-8 justify-center items-center relative min-h-[160px]">
                            <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={handleYesClick}
                                className="px-8 py-4 md:px-12 md:py-6 bg-gradient-to-r from-green-400 to-green-600 text-white text-2xl md:text-3xl font-bold rounded-2xl shadow-[0_10px_20px_rgba(34,197,94,0.4)] hover:shadow-[0_20px_30px_rgba(34,197,94,0.6)] transition-all cursor-pointer flex items-center gap-3 z-20"
                            >
                                <Heart className="fill-white animate-beat w-6 h-6 md:w-8 md:h-8" /> YES!
                            </motion.button>

                            <div className="relative w-40 h-16 md:h-20 flex items-center justify-center">
                                <motion.button
                                    onMouseEnter={handleNoHover}
                                    onTouchStart={handleNoHover} // Add touch event for mobile
                                    animate={{
                                        x: noBtnPos.x,
                                        y: noBtnPos.y,
                                        rotate: hoverCount * 45 // Spin more with each dodge
                                    }}
                                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                                    className="px-6 py-3 md:px-8 md:py-4 bg-gray-400 text-white text-lg md:text-xl font-bold rounded-xl shadow-lg absolute cursor-not-allowed hover:bg-red-500 transition-colors"
                                >
                                    No 😢
                                </motion.button>
                            </div>
                        </div>
                    </div>
                ) : (
                    <motion.div
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: "spring", bounce: 0.5 }}
                        className="bg-white/80 backdrop-blur-xl p-8 md:p-16 rounded-[2rem] md:rounded-[4rem] shadow-[0_0_100px_rgba(225,29,72,0.3)] border-4 md:border-8 border-rose-200 mt-12 md:mt-0"
                    >
                        <motion.h2
                            animate={{ scale: [1, 1.1, 1] }}
                            transition={{ repeat: Infinity, duration: 1.5 }}
                            className="text-4xl md:text-9xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-rose-600 mb-4 md:mb-8 font-black block"
                        >
                            I Knew It!
                        </motion.h2>

                        <div className="flex justify-center gap-4 mb-4 md:mb-8">
                            <PartyPopper className="w-10 h-10 md:w-16 md:h-16 text-yellow-500 animate-bounce" />
                            <Heart className="w-10 h-10 md:w-16 md:h-16 text-red-500 fill-red-500 animate-beat" />
                            <Sparkles className="w-10 h-10 md:w-16 md:h-16 text-yellow-500 animate-pulse" />
                        </div>

                        <p className="text-2xl md:text-4xl text-rose-800 font-handwriting">
                            Best Valentine's Day Ever! ❤️
                        </p>
                        <p className="text-base md:text-xl text-rose-500 mt-4 md:mt-6 font-medium max-w-2xl mx-auto italic">
                            "In all the world, there is no heart for me like yours. In all the world, there is no love for you like mine." – Maya Angelou
                        </p>
                        <p className="text-base md:text-lg text-rose-400 mt-6 md:mt-8 font-bold uppercase tracking-widest">
                            See you soon, my love!
                        </p>
                    </motion.div>
                )}
            </motion.div>
        </div>
    );
};

export default GrandReveal;
