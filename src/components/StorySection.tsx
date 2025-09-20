import React from 'react';
import { Calendar, MapPin, Star } from 'lucide-react';

interface StoryItem {
  date: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export const StorySection: React.FC = () => {
  const storyItems: StoryItem[] = [
    {
      date: "January 2022",
      title: "First Meeting",
      description: "The moment I saw you, I knew my life was about to change forever. Your smile lit up the entire room.",
      icon: <Star className="text-yellow-400" size={24} />
    },
    {
      date: "March 2022",
      title: "First Date",
      description: "Our first official date at that little café downtown. We talked for hours and I knew you were special.",
      icon: <MapPin className="text-rose-400" size={24} />
    },
    {
      date: "August 2022",
      title: "First 'I Love You'",
      description: "Under the stars on that summer night, we said those three words that changed everything.",
      icon: <Calendar className="text-purple-400" size={24} />
    },
    {
      date: "December 2023",
      title: "Moving In Together",
      description: "Creating our first home together, making every day an adventure filled with love and laughter.",
      icon: <Star className="text-pink-400" size={24} />
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-rose-50 to-pink-100">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-800 mb-4">Our Love Story</h2>
          <div className="h-1 w-24 bg-gradient-to-r from-rose-400 to-pink-400 mx-auto rounded-full"></div>
          <p className="text-xl text-gray-600 mt-6">
            Every chapter of our story has led to this moment
          </p>
        </div>
        
        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-rose-300 to-pink-400 rounded-full"></div>
          
          {storyItems.map((item, index) => (
            <div key={index} className={`relative mb-12 ${index % 2 === 0 ? 'pr-1/2' : 'pl-1/2'}`}>
              <div className={`bg-white rounded-xl shadow-lg p-6 relative ${index % 2 === 0 ? 'mr-8' : 'ml-8'}`}>
                <div className={`absolute top-1/2 transform -translate-y-1/2 w-4 h-4 bg-rose-400 rounded-full ${index % 2 === 0 ? '-right-10' : '-left-10'}`}></div>
                
                <div className="flex items-center mb-4">
                  {item.icon}
                  <h3 className="text-2xl font-bold text-gray-800 ml-3">{item.title}</h3>
                </div>
                
                <p className="text-rose-600 font-semibold mb-2">{item.date}</p>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};