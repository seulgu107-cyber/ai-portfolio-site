import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Artwork } from './ImageGrid';

interface ImageModalProps {
  artwork: Artwork | null;
  allArtworks: Artwork[];
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

export function ImageModal({ artwork, allArtworks, onClose, onNavigate }: ImageModalProps) {
  const [showFullPrompt, setShowFullPrompt] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (!artwork) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onNavigate('prev');
      if (e.key === 'ArrowRight') onNavigate('next');
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [artwork, onClose, onNavigate]);

  useEffect(() => {
    if (artwork) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [artwork]);

  if (!artwork) return null;

  const currentIndex = allArtworks.findIndex(a => a.id === artwork.id);
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex < allArtworks.length - 1;

  const truncatedPrompt = artwork.prompt.length > 100 
    ? artwork.prompt.substring(0, 100) + '...' 
    : artwork.prompt;

  return (
    <AnimatePresence>
      {artwork && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-center justify-center"
          onClick={onClose}
        >
          {/* Blurred Background */}
          <div className="absolute inset-0 bg-white/95 backdrop-blur-xl" />

          {/* Desktop Layout */}
          {!isMobile && (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative z-10 max-w-7xl w-full mx-8 flex gap-12"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Left: Image */}
              <div className="flex-1 flex items-center justify-center">
                <img
                  src={artwork.imageUrl}
                  alt={artwork.series}
                  className="max-w-full max-h-[80vh] object-contain"
                />
              </div>

              {/* Right: Info */}
              <div className="w-80 flex flex-col justify-center gap-8">
                <div className="space-y-6">
                  <div>
                    <p className="opacity-40 mb-1">Tool</p>
                    <p>{artwork.tool}</p>
                  </div>
                  <div>
                    <p className="opacity-40 mb-1">Series</p>
                    <p>{artwork.series}</p>
                  </div>
                  <div>
                    <p className="opacity-40 mb-1">Year</p>
                    <p>{artwork.year}</p>
                  </div>
                  <div>
                    <p className="opacity-40 mb-2">Prompt</p>
                    <p className="opacity-70">
                      {showFullPrompt ? artwork.prompt : truncatedPrompt}
                    </p>
                    {artwork.prompt.length > 100 && (
                      <button
                        onClick={() => setShowFullPrompt(!showFullPrompt)}
                        className="mt-2 opacity-40 hover:opacity-100 transition-opacity"
                      >
                        {showFullPrompt ? 'Show less' : 'Show more'}
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-0 right-0 p-4 opacity-40 hover:opacity-100 transition-opacity"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Navigation Arrows */}
              {hasPrev && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onNavigate('prev');
                  }}
                  className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 p-4 opacity-40 hover:opacity-100 transition-opacity"
                >
                  <ChevronLeft className="w-8 h-8" />
                </button>
              )}
              {hasNext && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onNavigate('next');
                  }}
                  className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 p-4 opacity-40 hover:opacity-100 transition-opacity"
                >
                  <ChevronRight className="w-8 h-8" />
                </button>
              )}
            </motion.div>
          )}

          {/* Mobile Layout - Bottom Sheet */}
          {isMobile && (
            <>
              <motion.div
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl p-6 max-h-[70vh] overflow-y-auto z-20"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-6" />
                
                <img
                  src={artwork.imageUrl}
                  alt={artwork.series}
                  className="w-full h-auto mb-6 rounded-lg"
                />

                <div className="space-y-6">
                  <div>
                    <p className="opacity-40 mb-1">Tool</p>
                    <p>{artwork.tool}</p>
                  </div>
                  <div>
                    <p className="opacity-40 mb-1">Series</p>
                    <p>{artwork.series}</p>
                  </div>
                  <div>
                    <p className="opacity-40 mb-1">Year</p>
                    <p>{artwork.year}</p>
                  </div>
                  <div>
                    <p className="opacity-40 mb-2">Prompt</p>
                    <p className="opacity-70">
                      {showFullPrompt ? artwork.prompt : truncatedPrompt}
                    </p>
                    {artwork.prompt.length > 100 && (
                      <button
                        onClick={() => setShowFullPrompt(!showFullPrompt)}
                        className="mt-2 opacity-40"
                      >
                        {showFullPrompt ? 'Show less' : 'Show more'}
                      </button>
                    )}
                  </div>
                </div>

                {/* Mobile Navigation */}
                <div className="flex gap-4 mt-8">
                  {hasPrev && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onNavigate('prev');
                      }}
                      className="flex-1 py-3 border border-gray-200 rounded-lg opacity-60 hover:opacity-100 transition-opacity"
                    >
                      Previous
                    </button>
                  )}
                  {hasNext && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onNavigate('next');
                      }}
                      className="flex-1 py-3 border border-gray-200 rounded-lg opacity-60 hover:opacity-100 transition-opacity"
                    >
                      Next
                    </button>
                  )}
                </div>
              </motion.div>

              {/* Mobile Close Button */}
              <button
                onClick={onClose}
                className="absolute top-8 right-8 z-30 p-3 bg-white rounded-full shadow-lg opacity-80 hover:opacity-100 transition-opacity"
              >
                <X className="w-5 h-5" />
              </button>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
