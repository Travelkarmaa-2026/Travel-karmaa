import React from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

interface GalleryImage {
  src: string;
  alt: string;
}

interface VehicleImageGalleryProps {
  images: GalleryImage[];
  isOpen: boolean;
  currentIndex: number;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
  onSelectImage: (index: number) => void;
}

export function VehicleImageGallery({
  images,
  isOpen,
  currentIndex,
  onClose,
  onNext,
  onPrev,
  onSelectImage
}: VehicleImageGalleryProps) {
  React.useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onNext, onPrev]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      {/* Backdrop with blur */}
      <div 
        className="absolute inset-0 bg-black/70 backdrop-blur-md"
        onClick={onClose}
      />
      
      {/* Gallery Content */}
      <div className="relative w-full h-full flex items-center justify-center p-4">
        {/* Close Button */}
        <button 
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
          onClick={onClose}
        >
          <X className="w-6 h-6 text-white" />
        </button>

        {/* Main Image Container */}
        <div className="relative max-w-2xl w-full">
          <img 
            src={images[currentIndex].src} 
            alt={images[currentIndex].alt} 
            className="w-full h-auto rounded-lg shadow-2xl"
          />

          {/* Image Caption */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 px-6 py-2 rounded-full">
            <p className="text-white text-sm">
              Image {currentIndex + 1}/{images.length} - {images[currentIndex].alt}
            </p>
          </div>
        </div>

        {/* Navigation Buttons */}
        <button 
          className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
          onClick={onPrev}
        >
          <ChevronLeft className="w-8 h-8 text-white" />
        </button>
        <button 
          className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
          onClick={onNext}
        >
          <ChevronRight className="w-8 h-8 text-white" />
        </button>

        {/* Dots Indicator */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {images.map((_, index) => (
            <button
              key={index}
              className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
                index === currentIndex ? 'bg-white w-8' : 'bg-white/50'
              }`}
              onClick={() => onSelectImage(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
