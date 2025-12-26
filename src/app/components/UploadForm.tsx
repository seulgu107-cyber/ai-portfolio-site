import React, { useState } from 'react';
import type { Artwork } from './ImageGrid';

type UploadFormProps = {
  activeFilter: string; // 'All' | 'Midjourney' | 'Nanobanana' | 'Series'
  onAddArtwork: (artwork: Omit<Artwork, 'id'>) => void;
};

const TOOL_OPTIONS = ['Midjourney', 'Nanobanana'] as const;

export function UploadForm({ activeFilter, onAddArtwork }: UploadFormProps) {
  // 현재 탭 기준으로 기본 툴 선택
  const getInitialTool = () => {
    if (TOOL_OPTIONS.includes(activeFilter as any)) {
      return activeFilter as (typeof TOOL_OPTIONS)[number];
    }
    return 'Midjourney';
  };

  const [tool, setTool] = useState<(typeof TOOL_OPTIONS)[number]>(getInitialTool);
  const [series, setSeries] = useState('Untitled Series');
  const [year, setYear] = useState(new Date().getFullYear());
  const [prompt, setPrompt] = useState('');

  const handleFilesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    Array.from(files).forEach(file => {
      const reader = new FileReader();

      reader.onload = event => {
        onAddArtwork({
          imageUrl: event.target?.result as string,
          tool,
          series,
          year,
          prompt,
        });
      };

      reader.readAsDataURL(file);
    });

    e.target.value = '';
  };

  // 탭이 바뀌었을 때 툴 기본값도 바꾸고 싶으면 여기서 activeFilter 감지해서 setTool 해줘도 됨
  // (조금 더 디테일하게 가고 싶으면 useEffect로 추가 가능)

  return (
    <div className="flex flex-col gap-4 border border-dashed rounded-xl p-4">
      {/* 상단 메타 정보 입력 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-neutral-600">툴</label>
          <select
            value={tool}
            onChange={e => setTool(e.target.value as any)}
            className="border rounded-md px-2 py-1 text-sm bg-white"
          >
            {TOOL_OPTIONS.map(option => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <p className="text-[11px] text-neutral-400">
            현재 탭: {activeFilter}
          </p>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-neutral-600">시리즈 이름</label>
          <input
            value={series}
            onChange={e => setSeries(e.target.value)}
            className="border rounded-md px-2 py-1 text-sm"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-neutral-600">연도</label>
          <input
            type="number"
            value={year}
            onChange={e => setYear(Number(e.target.value) || new Date().getFullYear())}
            className="border rounded-md px-2 py-1 text-sm"
          />
        </div>
      </div>

      {/* 프롬프트 메모 */}
      <div className="flex flex-col gap-1">
        <label className="text-xs font-medium text-neutral-600">프롬프트 메모 (선택)</label>
        <textarea
          value={prompt}
          onChange={e => setPrompt(e.target.value)}
          className="border rounded-md px-2 py-1 text-sm min-h-[60px]"
          placeholder="프롬프트 일부만 짧게 메모해도 좋아요"
        />
      </div>

      {/* 파일 업로드 */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium">이미지 업로드</label>
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={handleFilesChange}
          className="text-sm"
        />
        <p className="text-xs text-neutral-500">
          선택한 이미지는 이 브라우저에 저장돼요. (localStorage, 새로고침해도 유지)
        </p>
      </div>
    </div>
  );
}

