import React from 'react';

interface FilterBarProps {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
}

const filters = ['All', 'Midjourney', 'Nanobanana', 'Series'];

export function FilterBar({ activeFilter, onFilterChange }: FilterBarProps) {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-[1440px] mx-auto px-8 md:px-16">
        <div className="flex gap-8 md:gap-12 overflow-x-auto no-scrollbar py-6">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => onFilterChange(filter)}
              className={`
                whitespace-nowrap transition-opacity duration-300 
                ${activeFilter === filter ? 'opacity-100' : 'opacity-40 hover:opacity-70'}
              `}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
