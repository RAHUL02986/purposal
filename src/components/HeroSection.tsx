import React from 'react';
import { Heart } from 'lucide-react';

export const HeroSection: React.FC = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div 
        className="absolute inset-0 bg-gradient-to-br from-pink-300 via-rose-400 to-purple-500"
        style={{
          backgroundImage: `url("https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="absolute inset-0 bg-black/30" />
      
      {/* Floating hearts */}
      <div className="absolute inset-0">
        {Array.from({ length: 12 }).map((_, i) => (
          <Heart
            key={i}
            className="absolute text-white/20 animate-bounce"
            size={Math.random() * 20 + 20}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>
      
      <div className="relative z-10 text-center text-white px-4">
        <div className="mb-8">
          <h1 className="text-6xl md:text-8xl font-bold mb-4 bg-gradient-to-r from-white to-pink-200 bg-clip-text text-transparent animate-pulse">
           Dear Shabnam
          </h1>
          <div className="h-1 w-32 bg-gradient-to-r from-pink-300 to-rose-400 mx-auto rounded-full"></div>
        </div>
        
        <p className="text-2xl md:text-3xl font-light mb-8 italic">
          "Every love story is beautiful, but ours is my favorite"
        </p>
        
        <div className="animate-bounce">
          <Heart className="text-red-400 mx-auto" size={60} fill="currentColor" />
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};