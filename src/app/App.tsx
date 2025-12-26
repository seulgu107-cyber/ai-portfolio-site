import React, { useState, useMemo, useEffect } from 'react';
import { FilterBar } from './components/FilterBar';
import { ImageGrid, Artwork } from './components/ImageGrid';
import { ImageModal } from './components/ImageModal';
import { UploadForm } from './components/UploadForm';

// 🔹 로컬스토리지 키
const STORAGE_KEY = 'ai-portfolio-artworks';

// 기존 더미 데이터는 그대로 두되, state의 초기값으로만 사용
const artworksData: Artwork[] = [
  {
    id: 1,
    imageUrl: 'https://images.unsplash.com/photo-1633567212208-7888836d8868?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGRpZ2l0YWwlMjBhcnR8ZW58MXx8fHwxNzY2NTM0MDQxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    tool: 'Midjourney',
    series: 'Digital Dreams',
    year: 2024,
    prompt: 'Abstract digital landscape with flowing geometric patterns, vibrant gradients, and ethereal atmosphere --ar 16:9 --v 6.0'
  },
  {
    id: 2,
    imageUrl: 'https://images.unsplash.com/photo-1633567212208-7888836d8868?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGRpZ2l0YWwlMjBhcnR8ZW58MXx8fHwxNzY2NTM0MDQxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    tool: 'Midjourney',
    series: 'Digital Dreams',
    year: 2024,
    prompt: 'Abstract digital landscape with flowing geometric patterns, vibrant gradients, and ethereal atmosphere --ar 16:9 --v 6.0'
  },
  {
    id: 3,
    imageUrl: 'https://images.unsplash.com/photo-1633567212208-7888836d8868?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGRpZ2l0YWwlMjBhcnR8ZW58MXx8fHwxNzY2NTM0MDQxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    tool: 'Midjourney',
    series: 'Digital Dreams',
    year: 2024,
    prompt: 'Abstract digital landscape with flowing geometric patterns, vibrant gradients, and ethereal atmosphere --ar 16:9 --v 6.0'
  },
  // ... 주석으로 남겨둔 나머지도 그대로
];

export default function App() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null);

  // 🔹 로컬스토리지에서 초기값을 불러오는 상태
  const [artworks, setArtworks] = useState<Artwork[]>(() => {
    if (typeof window === 'undefined') return artworksData;

    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved) as Artwork[];
      }
    } catch (e) {
      console.error('Failed to parse saved artworks', e);
    }
    return artworksData;
  });

  // 🔹 artworks가 바뀔 때마다 로컬스토리지에 저장
  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(artworks));
  }, [artworks]);

  // 🔹 업로드/추가용 핸들러
  const handleAddArtwork = (newArtwork: Omit<Artwork, 'id'> & { id?: number }) => {
    setArtworks(prev => {
      const nextId =
        newArtwork.id ?? (prev.length > 0 ? Math.max(...prev.map(a => a.id)) + 1 : 1);
      return [
        ...prev,
        {
          ...newArtwork,
          id: nextId,
        },
      ];
    });
  };

  // Filter artworks based on active filter
  const filteredArtworks = useMemo(() => {
    if (activeFilter === 'All') return artworks;
    if (activeFilter === 'Series') {
      // TODO: 시리즈별 그룹 보기로 확장 가능
      return artworks;
    }
    return artworks.filter(artwork => artwork.tool === activeFilter);
  }, [activeFilter, artworks]);

  const handleNavigate = (direction: 'prev' | 'next') => {
    if (!selectedArtwork) return;
    const currentIndex = filteredArtworks.findIndex(a => a.id === selectedArtwork.id);
    let newIndex: number;
    if (direction === 'prev') {
      newIndex = currentIndex > 0 ? currentIndex - 1 : filteredArtworks.length - 1;
    } else {
      newIndex = currentIndex < filteredArtworks.length - 1 ? currentIndex + 1 : 0;
    }
    setSelectedArtwork(filteredArtworks[newIndex]);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* 업로드 폼 */}
      <div className="max-w-5xl mx-auto px-4 py-6">
        <h1 className="text-2xl font-semibold mb-4">My AI Artwork Portfolio</h1>
        {/* 🔹 현재 탭도 같이 내려주기 */}
        <UploadForm activeFilter={activeFilter} onAddArtwork={handleAddArtwork} />
      </div>

      <FilterBar activeFilter={activeFilter} onFilterChange={setActiveFilter} />
      <ImageGrid artworks={filteredArtworks} onImageClick={setSelectedArtwork} />
      <ImageModal
        artwork={selectedArtwork}
        allArtworks={filteredArtworks}
        onClose={() => setSelectedArtwork(null)}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
