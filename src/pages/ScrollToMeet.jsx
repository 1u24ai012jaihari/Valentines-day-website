import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Heart, ArrowRight, Star, Cloud, Sun, Music, Infinity as InfinityIcon } from 'lucide-react';
import FloatingHearts from '../components/FloatingHearts';

const Memories = [
    {
        id: 1,
        title: "The Spark",
        text: "It started with a simple hello, but it turned into my favorite love story. That moment changed everything.",
        icon: Star,
        color: "text-amber-500",
        bg: "bg-amber-100/80 border-amber-200",
        shadow: "shadow-amber-200"
    },
    {
        id: 2,
        title: "The Laughter",
        text: "Your smile is the most beautiful curve on your body. It lights up my darkest days.",
        icon: Sun,
        color: "text-orange-500",
        bg: "bg-orange-100/80 border-orange-200",
        shadow: "shadow-orange-200"
    },
    {
        id: 3,
        title: "The Comfort",
        text: "In your arms, I found my safe haven. You are my peace in a chaotic world.",
        icon: Cloud,
        color: "text-sky-500",
        bg: "bg-sky-100/80 border-sky-200",
        shadow: "shadow-sky-200"
    },
    {
        id: 4,
        title: "The Rhythm",
        text: "My heart beats in sync with yours. You are the melody to my life's song.",
        icon: Music,
        color: "text-pink-500",
        bg: "bg-pink-100/80 border-pink-200",
        shadow: "shadow-pink-200"
    },
];

const ScrollToMeet = () => {
    const navigate = useNavigate();
    const scrollRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: scrollRef,
        offset: ["start start", "end end"]
    });

    // Avatars moving closer (0 to 1 scroll)
    // Adjusted to 45% and 55% so they are much closer (kissing distance)
    const leftX = useTransform(scrollYProgress, [0, 0.9], ["10%", "45%"]);
    const rightX = useTransform(scrollYProgress, [0, 0.9], ["90%", "55%"]);

    // Rotate BOTH avatars
    const maleRotate = useTransform(scrollYProgress, [0, 1], [0, 360]);
    const femaleRotate = useTransform(scrollYProgress, [0, 1], [0, -360]);

    const avatarScale = useTransform(scrollYProgress, [0, 0.9], [1, 1.2]);

    // Heart popup - Timing matched to meeting
    const heartOpacity = useTransform(scrollYProgress, [0.88, 0.92], [0, 1]);
    const heartScale = useTransform(scrollYProgress, [0.88, 0.92], [0, 1.5]);

    // Final card reveal - Appears AFTER meeting
    const cardOpacity = useTransform(scrollYProgress, [0.92, 1], [0, 1]);
    const cardY = useTransform(scrollYProgress, [0.92, 1], [20, 0]);

    // Lift avatars up at the very end so they sit ABOVE the card
    // Moved to 25% to be clearly above the card title
    const avatarTop = useTransform(scrollYProgress, [0.9, 1], ["50%", "25%"]);

    return (
        <div ref={scrollRef} className="relative bg-[#FFF0F5] min-h-[400vh] overflow-x-hidden font-sans">

            {/* Background Decoration */}
            <div className="fixed inset-0 pointer-events-none z-0 opacity-30">
                <FloatingHearts />
            </div>

            <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0"
                style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0) 0%, rgba(255, 182, 193, 0.2) 100%)' }}>
            </div>

            {/* Sticky Header */}
            <motion.div
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                className="fixed top-0 left-0 w-full p-6 text-center z-50 bg-white/70 backdrop-blur-md shadow-sm border-b border-pink-100"
            >
                <h1 className="text-3xl md:text-4xl font-serif text-rose-900 drop-shadow-sm flex items-center justify-center gap-3">
                    <InfinityIcon size={32} className="text-rose-400" /> Our Infinite Story
                </h1>
                <p className="text-sm text-rose-500 font-medium tracking-widest uppercase mt-2">Scroll to bring us together</p>
            </motion.div>

            {/* Floating Avatars (Fixed Position) -> animated top position */}
            <motion.div
                style={{ top: avatarTop }}
                className="fixed transform -translate-y-1/2 w-full h-40 pointer-events-none z-[60] transition-all duration-300 ease-out"
            >
                {/* Connecting Thread */}
                <motion.div
                    className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-rose-300 to-transparent transform -translate-y-1/2 opacity-50"
                    style={{ scaleX: scrollYProgress }}
                />

                {/* Left Avatar (Male) - Rotating clockwise */}
                {/* Added scale-x-[-1] to inner span to face right */}
                <motion.div
                    style={{ left: leftX, scale: avatarScale, rotate: maleRotate }}
                    className="absolute top-0 w-20 h-20 md:w-24 md:h-24 bg-white rounded-full border-4 border-rose-200 shadow-[0_0_20px_rgba(251,113,133,0.4)] flex items-center justify-center text-4xl transform -translate-x-1/2 z-20 overflow-hidden"
                >
                    <span className="animate-bounce-slow inline-block transform -scale-x-100">🤴</span>
                </motion.div>

                {/* Right Avatar (Female) - Rotating counter-clockwise */}
                <motion.div
                    style={{ left: rightX, scale: avatarScale, rotate: femaleRotate }}
                    className="absolute top-0 w-20 h-20 md:w-24 md:h-24 bg-white rounded-full border-4 border-rose-200 shadow-[0_0_20px_rgba(251,113,133,0.4)] flex items-center justify-center text-4xl transform -translate-x-1/2 z-20 overflow-hidden"
                >
                    <span className="animate-bounce-slow">👸</span>
                </motion.div>

                {/* Meeting Heart Explosion - Positioned ABOVE the final card visually by z-index and spacing */}
                <motion.div
                    style={{ opacity: heartOpacity, scale: heartScale }}
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-rose-500 z-50 drop-shadow-[0_0_30px_rgba(225,29,72,0.8)]"
                >
                    <Heart fill="currentColor" size={120} className="animate-heartbeat" />
                </motion.div>
            </motion.div>

            {/* Content Pathway */}
            <div className="pt-48 pb-0 flex flex-col items-center px-4 md:px-0 relative z-10 w-full max-w-4xl mx-auto">

                {/* Intro Card */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-xl w-full bg-white/80 p-10 rounded-[2rem] shadow-xl backdrop-blur-sm mb-48 border border-white relative overflow-hidden group hover:scale-[1.02] transition-transform"
                >
                    <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-amber-300 via-rose-400 to-purple-400"></div>
                    <p className="text-center text-rose-900 text-xl md:text-2xl font-serif leading-relaxed italic relative z-10">
                        "Every step we take brings us closer to where we belong—together."
                    </p>
                    <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-rose-100 rounded-full blur-2xl opacity-50 group-hover:opacity-70 transition-opacity"></div>
                </motion.div>

                {/* Vertical Timeline Line */}
                <div className="absolute top-96 bottom-[20vh] left-1/2 w-px border-l border-dashed border-rose-200 -translate-x-1/2 -z-10 hidden md:block opacity-60"></div>

                {/* Memory Cards */}
                <div className="w-full space-y-[40vh]">
                    {Memories.map((mem, index) => (
                        <div
                            key={mem.id}
                            className={`flex ${index % 2 === 0 ? 'justify-start md:pr-32' : 'justify-end md:pl-32'} w-full items-center`}
                        >
                            <motion.div
                                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.8, type: "spring", bounce: 0.3 }}
                                className={`
                                    relative w-full md:w-[45%] p-8 rounded-[2rem] shadow-xl border-2 border-white
                                    ${mem.bg} backdrop-blur-md hover:scale-105 transition-transform duration-300
                                `}
                            >
                                <div className={`absolute -top-8 ${index % 2 === 0 ? '-right-8' : '-left-8'} w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center z-20 border-4 border-white`}>
                                    <mem.icon className={mem.color} size={32} />
                                </div>

                                <h3 className={`text-3xl font-serif font-bold mb-4 ${mem.color} drop-shadow-sm`}>{mem.title}</h3>
                                <p className="text-gray-800 text-lg leading-relaxed font-medium font-handwriting">
                                    {mem.text}
                                </p>
                            </motion.div>
                        </div>
                    ))}
                </div>

                {/* Spacer to push the final card to the very end of scroll */}
                <div className="h-[55vh]"></div>

                {/* Final Connection Section - Increased top padding to accommodate avatars */}
                <motion.div
                    style={{ opacity: cardOpacity, y: cardY }}
                    className="mt-10 text-center max-w-lg w-full bg-white/90 pt-32 px-12 pb-12 rounded-[3rem] shadow-[0_20px_60px_rgba(244,63,94,0.3)] border-4 border-rose-100 z-50 relative mx-4 mb-32"
                >
                    <div className="absolute inset-0 bg-gradient-to-b from-white via-white to-rose-50 rounded-[3rem] -z-10"></div>

                    <h2 className="text-4xl font-serif text-rose-600 mb-6 font-bold drop-shadow-sm">Together at Last</h2>
                    <p className="text-gray-600 text-lg mb-10 leading-relaxed">
                        The distance between us has disappeared. <br />
                        My heart is right where it belongs—with you.
                    </p>

                    <button
                        onClick={() => navigate('/love-letter')}
                        className="w-full py-5 bg-gradient-to-r from-rose-500 to-pink-600 text-white rounded-2xl font-bold text-xl shadow-lg hover:shadow-rose-300/50 hover:-translate-y-1 transition-all flex items-center justify-center gap-3 group cursor-pointer"
                    >
                        <span>Read My Vows</span>
                        <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
                    </button>

                    <div className="absolute top-4 right-8 text-6xl opacity-10 rotate-12">💌</div>
                    <div className="absolute bottom-4 left-8 text-6xl opacity-10 -rotate-12">✨</div>
                </motion.div>

                {/* Hard Stop at bottom */}
                <div className="h-[2vh]"></div>
            </div>
        </div>
    );
};

export default ScrollToMeet;
