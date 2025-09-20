import React from 'react';
import { Quote } from 'lucide-react';

export const MessageSection: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-pink-100 via-rose-50 to-purple-100 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-32 h-32 bg-pink-200/30 rounded-full blur-xl"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-rose-200/30 rounded-full blur-xl"></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-purple-200/30 rounded-full blur-xl"></div>
      </div>
      
      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <Quote className="text-rose-400 mx-auto mb-6" size={60} />
          <h2 className="text-5xl font-bold text-gray-800 mb-8">From My Heart to Yours</h2>
        </div>
        
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 md:p-12">
          <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
            <p className="text-xl mb-6">
              My Dearest Shabu,
            </p>
            
            <p className="mb-6">
              From the moment you walked into my life, everything changed. You brought color to my world,
              laughter to my days, and love to my heart in ways I never thought possible. Every sunrise
              is more beautiful because I get to share it with you, and every sunset is a promise of
              another day together.
            </p>
            
            <p className="mb-6">
              You are my best friend, my greatest love, and my perfect match. In your eyes, I see my
              future, and in your smile, I find my home. You make me want to be a better person every
              single day, and you love me for exactly who I am.
            </p>
            
            <p className="mb-6">
              I want to wake up next to you every morning, share every adventure, weather every storm,
              and celebrate every joy that life brings our way. I want to grow old with you, create
              beautiful memories together, and love you more deeply with each passing day.
            </p>
            
            <p className="text-xl font-medium text-rose-700 italic">
              You are my forever, my always, my everything.
            </p>
            
            <p className="text-right mt-8 font-medium text-gray-800">
              All my love,<br />
              Rahul ❤️
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};