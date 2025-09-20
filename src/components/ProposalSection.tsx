import React, { useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';

export const ProposalSection: React.FC = () => {
  const [ringBoxOpen, setRingBoxOpen] = useState(false);
  const [showResponse, setShowResponse] = useState(false);
  const [response, setResponse] = useState<string>('');

  const handleRingBoxClick = () => {
    setRingBoxOpen(true);
    setTimeout(() => {
      setShowResponse(true);
    }, 2000);
  };

  const handleResponse = (answer: string) => {
    setResponse(answer);
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 via-rose-800 to-pink-900 relative overflow-hidden">
      <div className="absolute inset-0">
        {Array.from({ length: 50 }).map((_, i) => (
          <Sparkles
            key={i}
            className="absolute text-yellow-200/40 animate-pulse"
            size={Math.random() * 15 + 10}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>
      
      <div className="text-center text-white px-4 z-10 relative">
        <div className="mb-8">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-white via-pink-200 to-rose-300 bg-clip-text text-transparent">
            Shabnam,
          </h1>
          <h2 className="text-4xl md:text-6xl font-light mb-8 animate-pulse">
            Will You Marry Me?
          </h2>
        </div>
        
        <div className="mb-12">
          <div
            className={`relative w-32 h-24 mx-auto cursor-pointer transition-all duration-1000 ${
              ringBoxOpen ? 'transform rotate-12' : 'hover:scale-110'
            }`}
            onClick={!ringBoxOpen ? handleRingBoxClick : undefined}
          >
            {/* Ring Box */}
            <div className="relative w-full h-full">
              <div className={`absolute inset-0 bg-gradient-to-br from-red-800 to-red-900 rounded-lg shadow-2xl transition-all duration-1000 ${
                ringBoxOpen ? 'transform -rotate-45 origin-bottom' : ''
              }`}></div>
              
              <div className={`absolute inset-0 bg-gradient-to-br from-red-700 to-red-800 rounded-lg shadow-xl transition-all duration-1000 ${
                ringBoxOpen ? 'transform rotate-0 origin-top' : 'transform rotate-0'
              }`}>
                {ringBoxOpen && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-8 h-8 bg-gradient-to-r from-yellow-300 to-yellow-400 rounded-full relative animate-pulse">
                      <div className="absolute inset-1 bg-gradient-to-r from-pink-300 to-pink-400 rounded-full"></div>
                      <Sparkles className="absolute -top-1 -right-1 text-yellow-300" size={16} />
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            {!ringBoxOpen && (
              <p className="mt-4 text-sm text-pink-200 animate-bounce">Click to open</p>
            )}
          </div>
        </div>
        
        {showResponse && !response && (
          <div className="animate-fade-in">
            <p className="text-2xl mb-8 text-pink-200">
              What do you say, my love?
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => handleResponse('yes')}
                className="px-12 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold text-xl rounded-full hover:from-green-600 hover:to-emerald-700 transform hover:scale-105 transition-all duration-300 shadow-lg"
              >
                Yes, Forever! 💍
              </button>
              
              <button
                onClick={() => handleResponse('maybe')}
                className="px-12 py-4 bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-bold text-xl rounded-full hover:from-yellow-600 hover:to-orange-600 transform hover:scale-105 transition-all duration-300 shadow-lg"
              >
                Let me think... 🤔
              </button>
            </div>
          </div>
        )}
        
        {response === 'yes' && (
          <div className="animate-bounce text-center">
            <Heart className="text-red-400 mx-auto mb-4 animate-pulse" size={80} fill="currentColor" />
            <h3 className="text-4xl font-bold text-green-300 mb-4">YES! 🎉</h3>
            <p className="text-2xl text-pink-200">
              You've made me the happiest person alive! ❤️
            </p>
          </div>
        )}
        
        {response === 'maybe' && (
          <div className="text-center">
            <h3 className="text-3xl font-bold text-yellow-300 mb-4">Take Your Time 💕</h3>
            <p className="text-xl text-pink-200">
              I'll wait for you forever, my love.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};