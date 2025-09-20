import React, { useState } from 'react';
import { X } from 'lucide-react';

interface Photo {
  id: number;
  src: string;
  caption: string;
}

export const GallerySection: React.FC = () => {
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  
  const photos: Photo[] = [
    {
      id: 1,
      src: "https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=400",
      caption: "Our first adventure together - hiking at sunset"
    },
    {
      id: 2,
      src: "https://images.pexels.com/photos/1047051/pexels-photo-1047051.jpeg?auto=compress&cs=tinysrgb&w=400",
      caption: "Dancing under the stars at your sister's wedding"
    },
    {
      id: 3,
      src: "https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=400",
      caption: "That perfect morning coffee together"
    },
    {
      id: 4,
      src: "https://images.pexels.com/photos/1047051/pexels-photo-1047051.jpeg?auto=compress&cs=tinysrgb&w=400",
      caption: "Beach vacation memories that I'll treasure forever"
    },
    {
      id: 5,
      src: "https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=400",
      caption: "Your beautiful smile that makes my heart skip a beat"
    },
    {
      id: 6,
      src: "https://images.pexels.com/photos/1047051/pexels-photo-1047051.jpeg?auto=compress&cs=tinysrgb&w=400",
      caption: "Christmas morning - our first holiday together"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-800 mb-4">Our Beautiful Memories</h2>
          <div className="h-1 w-24 bg-gradient-to-r from-rose-400 to-pink-400 mx-auto rounded-full"></div>
          <p className="text-xl text-gray-600 mt-6">
            Each photo tells a story of our love
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {photos.map((photo) => (
            <div
              key={photo.id}
              className="group cursor-pointer relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
              onClick={() => setSelectedPhoto(photo)}
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={photo.src}
                  alt={photo.caption}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                <p className="text-white text-center font-medium">{photo.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Modal */}
      {selectedPhoto && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-4xl max-h-full">
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute -top-12 right-0 text-white hover:text-rose-300 transition-colors"
            >
              <X size={32} />
            </button>
            
            <img
              src={selectedPhoto.src}
              alt={selectedPhoto.caption}
              className="max-w-full max-h-[80vh] object-contain rounded-lg"
            />
            
            <div className="absolute -bottom-16 left-0 right-0 text-center">
              <p className="text-white text-lg font-medium">{selectedPhoto.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};