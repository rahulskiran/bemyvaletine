import React, { useState, useEffect, useCallback } from 'react';
import { Heart, Star, Sparkles, Rocket, Trophy, Music, Zap } from 'lucide-react';

const PLEADING_MESSAGES = [
    "Rude! 😤",
    "Think again... ❤️",
    "Try again, bestie! ✨",
    "I'll give you infinite Aura! 📈",
    "Don't leave me on read! 📱",
    "I'll be your Player 2! 🎮",
    "Yes is right there! 👉",
    "Is this a glitch? 🤖",
    "I'm hacking your decision... 💻",
    "Say yes or else! 💣",
    "I'll buy you the world! 🌍",
    "Pretty please? 🥺",
    "You're breaking my heart! 💔",
    "But we're so cute! 👩‍❤️‍👨",
    "Final answer? 🧐"
];

const App = () => {
    const [phase, setPhase] = useState('asking');
    const [noCount, setNoCount] = useState(0);
    const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
    const [isNoButtonInitial, setIsNoButtonInitial] = useState(true);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e) => {
        setMousePos({ x: e.clientX, y: e.clientY });
    };

    const handleNoClick = useCallback((e) => {
        e.preventDefault();
        setNoCount(prev => prev + 1);

        // Calculate safe teleport bounds
        const padding = 60;
        const newX = Math.random() * (window.innerWidth - padding * 2) + padding;
        const newY = Math.random() * (window.innerHeight - padding * 2) + padding;

        setNoButtonPos({ x: newX, y: newY });
        setIsNoButtonInitial(false);
    }, []);

    const yesButtonScale = Math.min(1 + noCount * 0.15, 2.0);

    return (
        <div
            onMouseMove={handleMouseMove}
            className={`min-h-[100dvh] w-full flex flex-col items-center justify-center overflow-hidden transition-all duration-1000 p-4 font-black select-none
      ${phase === 'accepted' ? 'bg-gradient-to-br from-rose-900 via-purple-900 to-black' : 'bg-rose-50'}`}
        >
            {/* Pop Art Subtle Pattern */}
            {phase === 'asking' && (
                <div className="fixed inset-0 pointer-events-none opacity-[0.05] z-0"
                    style={{ backgroundImage: 'radial-gradient(black 15%, transparent 16%)', backgroundSize: '20px 20px' }}>
                </div>
            )}

            {/* Floating Elements (Asking) */}
            {phase === 'asking' && (
                <div className="fixed inset-0 pointer-events-none z-0">
                    {Array.from({ length: 8 }).map((_, i) => (
                        <Heart
                            key={i}
                            className="absolute text-rose-200 animate-pulse"
                            style={{
                                left: `${Math.random() * 100}%`,
                                top: `${Math.random() * 100}%`,
                                transform: `scale(${Math.random() * 2}) rotate(${Math.random() * 360}deg)`,
                                animationDelay: `${Math.random() * 3}s`
                            }}
                        />
                    ))}
                </div>
            )}

            {/* Custom Romantic Cursor */}
            <div
                className="fixed pointer-events-none z-[9999] transition-transform duration-75 ease-out hidden md:block"
                style={{ left: mousePos.x, top: mousePos.y, transform: 'translate(-50%, -50%)' }}
            >
                <div className="relative">
                    <Heart className="text-rose-500 fill-rose-500 drop-shadow-[0_0_10px_rgba(244,63,94,0.5)]" size={24} />
                    <Sparkles className="absolute -top-2 -right-2 text-amber-400 animate-spin" size={12} />
                </div>
            </div>

            <style>{`
        @keyframes heart-shower {
          0% { transform: translateY(110vh) rotate(0deg); opacity: 1; }
          100% { transform: translateY(-20vh) rotate(360deg); opacity: 0; }
        }
        @keyframes float-gentle {
          0%, 100% { transform: translateY(0) rotate(-2deg); }
          50% { transform: translateY(-15px) rotate(2deg); }
        }
        .pop-card { 
          background: white; 
          border: 4px solid black; 
          box-shadow: 12px 12px 0px black; 
        }
        .outline-text {
          -webkit-text-stroke: 1.5px black;
          text-shadow: 4px 4px 0px #000;
        }
        .animate-shower { animation: heart-shower 4s linear infinite; }
        .animate-float { animation: float-gentle 4s infinite ease-in-out; }
      `}</style>

            {/* Phase: ASKING */}
            {phase === 'asking' && (
                <div className="z-10 flex flex-col items-center text-center max-w-[90vw] sm:max-w-md w-full animate-in fade-in zoom-in duration-500">
                    <div className="relative mb-8 animate-float">
                        <div className="pop-card p-6 sm:p-10 relative overflow-hidden bg-white">
                            <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                                style={{ background: 'repeating-linear-gradient(45deg, #000, #000 10px, transparent 10px, transparent 20px)' }}>
                            </div>

                            <Heart className="text-rose-500 fill-rose-500 mx-auto mb-6 transition-transform" size={80 + noCount * 5} />

                            <h1 className="text-4xl sm:text-6xl font-black text-indigo-600 tracking-tighter leading-none outline-text italic uppercase">
                                BE MY <br /> <span className="text-rose-500">VALENTINE?</span>
                            </h1>
                        </div>

                        <div className="absolute -top-6 -right-6 bg-yellow-400 border-4 border-black px-4 py-1 rotate-12 shadow-[4px_4px_0px_black] hidden sm:block">
                            <span className="text-black font-black text-xl">XOXO!</span>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full relative min-h-[180px]">
                        {/* Pleading Bubble */}
                        {noCount >= 2 && (
                            <div
                                className="absolute -top-12 left-1/2 -translate-x-1/2 bg-cyan-400 border-[3px] border-black px-4 py-1 shadow-[4px_4px_0px_black] animate-bounce z-20"
                                style={{ transform: `translateX(-50%) scale(${1 + Math.min((noCount - 2) * 0.1, 0.3)})` }}
                            >
                                <p className="text-black font-black text-xs uppercase italic whitespace-nowrap">PLEASE! DON'T BE MEAN!! 🥺</p>
                            </div>
                        )}

                        <button
                            onClick={() => setPhase('accepted')}
                            style={{ transform: `scale(${yesButtonScale})` }}
                            className="bg-lime-400 hover:bg-lime-300 text-black font-black py-4 px-12 border-[4px] border-black shadow-[6px_6px_0px_black] transition-all active:translate-x-1 active:translate-y-1 z-10 text-3xl italic"
                        >
                            YES! ❤️
                        </button>

                        <button
                            onClick={handleNoClick}
                            className={`bg-white text-black font-black py-3 px-8 border-[3px] border-black shadow-[4px_4px_0px_black] transition-all
                ${isNoButtonInitial ? 'relative' : 'fixed'}`}
                            style={!isNoButtonInitial ? {
                                left: `${noButtonPos.x}px`,
                                top: `${noButtonPos.y}px`,
                                transform: 'translate(-50%, -50%)',
                                zIndex: 50
                            } : {}}
                        >
                            NO
                        </button>
                    </div>

                    <div className="mt-12 w-full max-w-[280px]">
                        <div className="bg-black text-white py-2 px-4 shadow-[4px_4px_0px_#f43f5e] rotate-1">
                            <p className="text-lg italic uppercase tracking-wider">
                                {noCount > 0 ? PLEADING_MESSAGES[noCount % PLEADING_MESSAGES.length] : "Waiting for you..."}
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {/* Phase: ACCEPTED */}
            {phase === 'accepted' && (
                <div className="z-10 flex flex-col items-center text-center w-full animate-in zoom-in duration-1000 px-4">
                    {/* Heart Shower */}
                    <div className="fixed inset-0 pointer-events-none">
                        {Array.from({ length: 40 }).map((_, i) => (
                            <div
                                key={i}
                                className="absolute animate-shower"
                                style={{
                                    left: `${Math.random() * 100}%`,
                                    bottom: '-50px',
                                    animationDuration: `${Math.random() * 2 + 3}s`,
                                    animationDelay: `${Math.random() * 5}s`,
                                    fontSize: `${Math.random() * 30 + 10}px`,
                                }}
                            >
                                {['❤️', '💖', '✨', '💎', '💝'][i % 5]}
                            </div>
                        ))}
                    </div>

                    <div className="relative group">
                        <Heart
                            className="text-rose-500 fill-rose-500 w-48 h-48 sm:w-64 sm:h-64 animate-bounce mb-8 filter drop-shadow-[0_0_40px_rgba(244,63,94,0.7)]"
                        />
                        <div className="absolute inset-0 bg-rose-500 blur-[100px] opacity-30 -z-10 animate-pulse"></div>
                    </div>

                    <h2 className="text-4xl sm:text-6xl font-black text-rose-100 tracking-tighter lowercase leading-tight drop-shadow-lg max-w-xl">
                        thank you so muchh babeeeee ❤️
                    </h2>

                    <div className="mt-10 flex flex-wrap justify-center gap-4">
                        <div className="pop-card bg-yellow-400 p-4 rotate-3 animate-pulse">
                            <Trophy className="text-black" size={32} />
                        </div>
                        <div className="pop-card bg-cyan-400 p-4 -rotate-3">
                            <Music className="text-black animate-spin" style={{ animationDuration: '4s' }} size={32} />
                        </div>
                        <div className="pop-card bg-lime-400 p-4 rotate-6">
                            <Rocket className="text-black animate-bounce" size={32} />
                        </div>
                    </div>

                    <p className="mt-12 text-rose-400 font-bold tracking-[0.4em] uppercase text-xs sm:text-sm">
                        forever yours &bull; level complete
                    </p>
                </div>
            )}
        </div>
    );
};

export default App;