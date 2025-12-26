import React, { useState } from 'react';
import Masonry, { ResponsiveMasonry } from 'react-responsive-masonry';
import { motion } from 'motion/react';

export interface Artwork {
  id: number;
  imageUrl: string;
  tool: string;
  series: string;
  year: number;
  prompt: string;
}

interface ImageGridProps {
  artworks: Artwork[];
  onImageClick: (artwork: Artwork) => void;
}

export function ImageGrid({ artworks, onImageClick }: ImageGridProps) {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <div className="px-8 md:px-16 pt-24 pb-16">
      <ResponsiveMasonry
        columnsCountBreakPoints={{ 375: 1, 768: 2, 1024: 3, 1440: 4 }}
      >
        <Masonry gutter="1.5rem">
          {artworks.map((artwork) => (
            <motion.div
              key={artwork.id}
              className="relative cursor-pointer group"
              onMouseEnter={() => setHoveredId(artwork.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => onImageClick(artwork)}
              whileHover={{ scale: 0.98 }}
              transition={{ duration: 0.3 }}
            >
              <img
                src={artwork.imageUrl}
                alt={`${artwork.tool} artwork`}
                className="w-full h-auto block"
                loading="lazy"
              />
              {hoveredId === artwork.id && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.2 }}
                  className="absolute inset-0 bg-black/60 flex items-center justify-center p-6"
                >
                  <div className="text-white text-center">
                    <p className="opacity-60 mb-1">{artwork.tool}</p>
                    <p>{artwork.series}</p>
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </Masonry>
      </ResponsiveMasonry>
    </div>
  );
}
