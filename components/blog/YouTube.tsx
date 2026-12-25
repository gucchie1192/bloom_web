'use client';
import { useState } from 'react';
export default function YouTube({ id }: { id: string }) {
  const [playing, setPlaying] = useState(false);
  if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return null;
  return <div className="my-8 aspect-video overflow-hidden rounded-2xl bg-[#EEF5E8]">
    {playing ? <iframe className="h-full w-full border-0" src={`https://www.youtube-nocookie.com/embed/${id}`} title="記事に関連するYouTube動画" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowFullScreen /> : <button onClick={() => setPlaying(true)} className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-[#315719]"><span className="text-lg font-bold">YouTube動画を読み込む</span><span className="text-sm">クリックするとYouTubeへ接続します。</span></button>}
  </div>;
}
