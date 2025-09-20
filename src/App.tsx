import React from 'react';
import { ParticleBackground } from './components/ParticleBackground';
import { MusicPlayer } from './components/MusicPlayer';
import { HeroSection } from './components/HeroSection';
import { StorySection } from './components/StorySection';
import { GallerySection } from './components/GallerySection';
import { MessageSection } from './components/MessageSection';
import { ProposalSection } from './components/ProposalSection';

function App() {
  return (
    <div className="relative">
      <ParticleBackground />
      <MusicPlayer />
      
      <main>
        <HeroSection />
        <StorySection />
        <GallerySection />
        <MessageSection />
        <ProposalSection />
      </main>
      
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
      `}</style>
    </div>
  );
}

export default App;