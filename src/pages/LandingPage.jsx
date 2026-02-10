import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { Heart } from 'lucide-react';
import FloatingHearts from '../components/FloatingHearts';

const LandingPage = () => {
    const navigate = useNavigate();
    const containerRef = useRef(null);
    const leftCurtainRef = useRef(null);
    const rightCurtainRef = useRef(null);
    const contentRef = useRef(null);
    const [isAnimating, setIsAnimating] = useState(false);

    const startJourney = () => {
        if (isAnimating) return;
        setIsAnimating(true);

        const tl = gsap.timeline({
            onComplete: () => {
                navigate('/compatibility-match');
            }
        });

        // Fade out content
        tl.to(contentRef.current, {
            opacity: 0,
            duration: 0.5,
            ease: "power2.in"
        })
            // Curtian opening effect
            .to(leftCurtainRef.current, {
                x: '-100%',
                duration: 1.5,
                ease: "power4.inOut"
            }, "-=0.2")
            .to(rightCurtainRef.current, {
                x: '100%',
                duration: 1.5,
                ease: "power4.inOut"
            }, "<");
    };

    return (
        <div ref={containerRef} className="relative w-full h-screen overflow-hidden bg-rose-50">

            {/* Curtains - The main background */}
            <div className="absolute inset-0 flex z-10 pointer-events-none">
                <div ref={leftCurtainRef} className="w-1/2 h-full bg-gradient-to-br from-rose-400 to-rose-600 shadow-2xl"></div>
                <div ref={rightCurtainRef} className="w-1/2 h-full bg-gradient-to-bl from-rose-400 to-rose-600 shadow-2xl"></div>
            </div>

            {/* Floating Hearts - Visible above curtains */}
            <div className="absolute inset-0 z-20 pointer-events-none">
                <FloatingHearts />
            </div>

            {/* Content - Interactive */}
            <div ref={contentRef} className="absolute inset-0 z-30 flex flex-col items-center justify-center text-center px-4">
                <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20 shadow-xl">
                    <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-md font-serif">
                        The Digital Love Note
                    </h1>
                    <p className="text-xl md:text-2xl text-white mb-10 max-w-lg mx-auto drop-shadow-sm italic">
                        Create a magical journey for your special someone.
                    </p>

                    <button
                        onClick={startJourney}
                        className="group relative inline-flex items-center gap-3 px-8 py-4 bg-white text-rose-600 rounded-full font-bold text-xl shadow-lg hover:shadow-xl transform transition-all duration-300 hover:scale-105 active:scale-95 animate-pulse hover:animate-none cursor-pointer pointer-events-auto"
                    >
                        <span>Start the Journey</span>
                        <Heart className="w-6 h-6 fill-rose-600 group-hover:animate-bounce" />
                    </button>
                </div>
            </div>

        </div>
    );
};

export default LandingPage;
