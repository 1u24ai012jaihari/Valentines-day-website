import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useLove } from '../context/LoveContext';
import { Gift, Heart, Gem, Utensils, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

const Gifts = [
    { id: 'teddy', name: 'Teddy Bear', icon: Gift, color: 'text-amber-700', bg: 'bg-amber-100', description: "A warm hug in bear form" },
    { id: 'chocolate', name: 'Dark Chocolate', icon: Utensils, color: 'text-amber-900', bg: 'bg-amber-50', description: "Sweet indulgence" },
    { id: 'jewelry', name: 'Gold Necklace', icon: Gem, color: 'text-yellow-500', bg: 'bg-yellow-50', description: "Shines like you" },
    { id: 'perfume', name: 'Perfume', icon: Heart, color: 'text-pink-500', bg: 'bg-pink-50', description: "A scent of love" }, // Using Heart as placeholder
];

const GiftSelection = () => {
    const navigate = useNavigate();
    const { selectedGift, setSelectedGift } = useLove();

    const handleSelect = (gift) => {
        if (selectedGift?.id === gift.id) {
            // Deselect? No, just keep selected.
            return;
        }



        setSelectedGift(gift);
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col items-center p-4">
            <h1 className="text-3xl md:text-5xl font-serif text-purple-900 my-6 md:my-8 text-center">The Gift Shop</h1>
            <p className="text-purple-700 mb-8 md:mb-12 italic text-center">Choose a token of your affection 🎁</p>
            <div className="flex-grow w-full max-w-5xl overflow-y-auto md:overflow-x-auto pb-8 flex flex-col md:flex-row items-center justify-start md:justify-center gap-6 px-4 py-4 md:perspective-1000">
                {Gifts.map((gift) => {
                    const isSelected = selectedGift?.id === gift.id;

                    return (
                        <motion.div
                            key={gift.id}
                            layout
                            onClick={() => handleSelect(gift)}
                            initial={{ opacity: 0, y: 50 }}
                            animate={{
                                opacity: 1,
                                y: 0,
                                scale: isSelected ? 1.05 : 1,
                                zIndex: isSelected ? 10 : 1,
                                boxShadow: isSelected ? "0px 20px 40px rgba(0,0,0,0.2)" : "0px 5px 15px rgba(0,0,0,0.05)"
                            }}
                            whileHover={{
                                scale: isSelected ? 1.1 : 1.02,
                                rotate: isSelected ? 0 : 2,
                                boxShadow: "0px 10px 25px rgba(0,0,0,0.1)"
                            }}
                            className={`
                    relative w-full max-w-[280px] md:w-64 h-32 md:h-80 ${gift.bg} rounded-3xl cursor-pointer flex flex-row md:flex-col items-center justify-start md:justify-center p-4 md:p-6 border-2 transition-colors duration-300
                    ${isSelected ? 'border-purple-500 ring-4 ring-purple-200' : 'border-transparent'}
                  `}
                        >
                            {/* Glow Effect on Hover */}
                            <div className="absolute inset-0 rounded-3xl bg-white opacity-0 hover:opacity-20 transition-opacity"></div>

                            <motion.div
                                animate={isSelected ? {
                                    rotate: [0, -10, 10, -10, 10, 0],
                                    transition: { duration: 0.5 }
                                } : {}}
                                className={`mr-4 md:mr-0 md:mb-6 p-3 md:p-6 bg-white rounded-full shadow-md ${gift.color} min-w-[60px] md:min-w-0`}
                            >
                                <gift.icon className="w-8 h-8 md:w-16 md:h-16" />
                            </motion.div>

                            <div className="text-left md:text-center">
                                <h3 className={`text-xl md:text-2xl font-bold mb-1 md:mb-2 ${gift.color}`}>{gift.name}</h3>
                                <p className="text-gray-600 text-xs md:text-sm">{gift.description}</p>
                            </div>

                            {isSelected && (
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="absolute -top-3 -right-3 md:-top-3 md:-right-3 bg-purple-600 text-white p-2 rounded-full shadow-lg"
                                >
                                    <Heart size={20} fill="white" />
                                </motion.div>
                            )}
                        </motion.div>
                    );
                })}
            </div>

            <button
                onClick={() => navigate('/love-letter')}
                disabled={!selectedGift}
                className={`sticky bottom-4 z-20 mt-4 mb-8 flex items-center gap-3 px-8 py-4 rounded-full font-bold text-xl shadow-lg transition-all duration-300 ${selectedGift
                    ? 'bg-purple-600 text-white hover:bg-purple-700 hover:scale-105 animate-pulse hover:animate-none'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
            >
                <span>Write your Letter</span>
                <ArrowRight className="w-6 h-6" />
            </button>
        </div >
    );
};

export default GiftSelection;
