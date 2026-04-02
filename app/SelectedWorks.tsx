"use client";

import { useEffect, useRef, useState } from "react";

type Version = "raw" | "mix" | "master";

interface Track {
  id: number;
  emoji: string;
  name: string;
  sub: string;
  time: string;
  versions: Version[];
}

const tracks: Track[] = [
  { id: 1, emoji: "🎧", name: "Track 01", sub: "Artist A", time: "3:24", versions: ["raw", "mix", "master"] },
  { id: 2, emoji: "🎵", name: "Track 02", sub: "Artist B", time: "4:12", versions: ["mix", "master"] },
  { id: 3, emoji: "🎶", name: "Track 03", sub: "Artist C", time: "3:47", versions: ["raw", "mix"] },
  { id: 4, emoji: "🎸", name: "Track 04", sub: "Artist D", time: "5:01", versions: ["mix", "master"] },
  { id: 5, emoji: "🎹", name: "Track 05", sub: "Artist E", time: "3:55", versions: ["raw", "mix", "master"] },
  { id: 6, emoji: "🥁", name: "Track 06", sub: "Artist F", time: "4:33", versions: ["mix"] },
];

const verLabel: Record<Version, string> = {
  raw: "RAW",
  mix: "MIX",
  master: "MASTER",
};

// [수정] 빛 번짐(Shadow) 제거, 단색 배경으로 변경
const activeStyles: Record<Version, string> = {
  raw: "bg-red-950/50 text-red-400 border-red-900/50",
  mix: "bg-blue-950/50 text-blue-400 border-blue-900/50",
  master: "bg-violet-950/50 text-violet-400 border-violet-900/50",
};

function fmt(s: number) {
  return Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");
}

function parse(t: string) {
  const [m, s] = t.split(":").map(Number);
  return m * 60 + s;
}

export default function SelectedWorks() {
  const [cur, setCur] = useState<Track | null>(null);
  const [ver, setVer] = useState<Version>("master");
  const [playing, setPlaying] = useState(false);
  const [secs, setSecs] = useState(0);
  const [tot, setTot] = useState(0);
  
  const [selVer, setSelVer] = useState<Record<number, Version>>(() => {
    const init: Record<number, Version> = {};
    tracks.forEach((t) => {
      init[t.id] = t.versions.includes("master") ? "master" : t.versions[t.versions.length - 1];
    });
    return init;
  });

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const secsRef = useRef(0);

  function startTrack(track: Track, v: Version) {
    if (timerRef.current) clearInterval(timerRef.current);
    secsRef.current = 0;
    setSecs(0);
    setTot(parse(track.time));
    setPlaying(true);
    setCur(track);
    setVer(v);
  }

  useEffect(() => {
    if (!playing || !cur) return;
    timerRef.current = setInterval(() => {
      secsRef.current += 0.4;
      if (secsRef.current >= tot) secsRef.current = 0;
      setSecs(secsRef.current);
    }, 400);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [playing, cur, tot]);

  const toggleVer = (e: React.MouseEvent, id: number, v: Version) => {
    e.stopPropagation();
    setSelVer(prev => ({ ...prev, [id]: v }));
    if (cur?.id === id) setVer(v);
    else startTrack(tracks.find(t => t.id === id)!, v);
  };

  const seek = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    secsRef.current = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)) * tot;
    setSecs(secsRef.current);
  };

  const pct = tot > 0 ? (secs / tot) * 100 : 0;

  return (
    <div className="bg-[#111112] rounded-xl relative" style={{ padding: "40px 36px 0" }}>
      <div className="w-12 h-px bg-blue-600 mb-6" />
      <h2 className="text-[11px] tracking-[0.3em] uppercase font-light text-[#e4e4e7] mb-5">Selected Works</h2>

      <div className="grid gap-3 px-3 pb-2.5 border-b border-[#2a2a2e] mb-1"
        style={{ gridTemplateColumns: "52px 1fr 220px 60px" }}>
        <span />
        <span className="text-[9px] tracking-[0.15em] uppercase text-[#6b6b72]">Title</span>
        <span className="text-[9px] tracking-[0.15em] uppercase text-[#6b6b72] text-center">Version Selector</span>
        <span className="text-[9px] tracking-[0.15em] uppercase text-[#6b6b72] text-right">Time</span>
      </div>

      <div style={{ height: 260, overflowY: "auto" }} className="custom-scroll relative z-10">
        {tracks.map((t) => {
          const sv = selVer[t.id];
          const isActive = cur?.id === t.id;
          return (
            <div
              key={t.id}
              className={`grid gap-3 items-center px-3 py-3 rounded-md cursor-pointer group transition-all ${isActive ? "bg-white/[0.06]" : "hover:bg-white/[0.03]"}`}
              style={{ gridTemplateColumns: "52px 1fr 220px 60px" }}
              onClick={() => startTrack(t, sv)}
            >
              {/* Thumbnail 섹션: [복구] 파형 마크 추가 */}
              <div className="relative w-11 h-11 rounded-md bg-[#1a1a1e] flex items-center justify-center text-xl shrink-0 border border-white/5 overflow-hidden group/thumb">
                <span className={`transition-all duration-300 ${isActive ? 'opacity-20' : 'opacity-60 group-hover/thumb:opacity-20'}`}>
                  {t.emoji}
                </span>
                <div className={`absolute inset-0 flex items-center justify-center bg-black/40 transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-0 group-hover/thumb:opacity-100'}`}>
                  {isActive && playing ? (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="white"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
                  ) : (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="white" className="ml-0.5"><path d="M8 5v14l11-7z"/></svg>
                  )}
                </div>
                {/* [복구] 재생 중일 때 움직이는 파형 효과 */}
                {isActive && playing && (
                  <div className="absolute bottom-1 flex gap-0.5 items-end h-2 z-10">
                    <div className="w-0.5 bg-blue-500 rounded-full animate-[eq_0.5s_ease_infinite]" />
                    <div className="w-0.5 bg-blue-500 rounded-full animate-[eq_0.7s_ease_infinite_0.1s]" />
                    <div className="w-0.5 bg-blue-500 rounded-full animate-[eq_0.6s_ease_infinite_0.2s]" />
                  </div>
                )}
              </div>

              <div className="min-w-0">
                <div className={`text-[13px] font-semibold truncate ${isActive ? "text-blue-400" : "text-[#f0f0f2]"}`}>{t.name}</div>
                <div className="text-[10px] text-[#6b6b72] uppercase tracking-wider truncate">{t.sub}</div>
              </div>

              <div className="flex bg-black/40 p-1 rounded-lg border border-white/5 gap-1">
                {(["raw", "mix", "master"] as Version[]).map((v) => {
                  const isAvailable = t.versions.includes(v);
                  const isSelected = sv === v;
                  return (
                    <button
                      key={v}
                      disabled={!isAvailable}
                      onClick={(e) => toggleVer(e, t.id, v)}
                      className={`flex-1 py-1.5 text-[9px] font-bold tracking-tighter rounded-md transition-all duration-200 active:scale-95 ${
                        !isAvailable ? "opacity-10 cursor-not-allowed" : 
                        isSelected ? activeStyles[v] : "text-[#4a4a4e] hover:text-[#a1a1a6]"
                      }`}
                    >
                      {verLabel[v]}
                    </button>
                  );
                })}
              </div>

              <div className="text-[11px] text-[#4a4a4e] tabular-nums text-right">{t.time}</div>
            </div>
          );
        })}
      </div>

      {/* --- 하단 플레이어 바 (Glow 효과 완전 제거 및 칼같은 화이트) --- */}
      <div className={`grid grid-cols-3 items-center px-8 py-5 bg-[#16161a] border-t border-white/5 -mx-9 rounded-b-xl transition-all duration-500 relative z-20 ${cur ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"}`}>
        
        <div className="flex items-center gap-3.5 w-[200px]">
          <div className="w-10 h-10 rounded bg-[#1a1a1e] flex items-center justify-center text-lg shadow-lg border border-white/5">{cur?.emoji}</div>
          <div className="min-w-0">
            <div className="text-[13px] font-semibold text-[#f0f0f2] truncate">{cur?.name}</div>
            <div className="text-[10px] text-[#6b6b72] uppercase tracking-wider">{cur?.sub}</div>
          </div>
        </div>

        <div className="flex flex-col gap-3 items-center w-full">
          <div className="flex items-center gap-8">
            <button className="text-[#4a4a4e] hover:text-white transition-colors" title="Previous"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M6 6h2v12H6zm3.5 6 8.5 6V6z" /></svg></button>
            {/* [수정] 재생 버튼 Shadow 제거 */}
            <button onClick={() => setPlaying(!playing)} className="w-11 h-11 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 active:scale-95 transition-all">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">{playing ? <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" /> : <path d="M8 5v14l11-7z" />}</svg>
            </button>
            <button className="text-[#4a4a4e] hover:text-white transition-colors" title="Next"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M6 18l8.5-6L6 6v12zm2.5-6 8.5 6V6z" /></svg></button>
          </div>
          
          {/* Progress Bar: max-w-[600px] 유지, 화이트, 노번짐 */}
          <div className="flex items-center gap-4 w-full max-w-[1000px]">
            <span className="text-[10px] text-[#4a4a4e] w-10 tabular-nums font-light">{fmt(secs)}</span>
            <div className="flex-1 h-[3px] bg-[#2a2a2e] rounded-full cursor-pointer relative group/bar" onClick={seek}>
              {/* [수정] 진행 바 Shadow 제거, group-hover 효과 최소화 */}
              <div 
                className="h-full bg-white rounded-full transition-all duration-300 group-hover/bar:bg-white/90" 
                style={{ width: `${pct}%` }} 
              />
            </div>
            <span className="text-[10px] text-[#4a4a4e] w-10 text-right tabular-nums font-light">{fmt(tot)}</span>
          </div>
        </div>

        <div className="flex justify-end w-[200px]">
          {ver && (
            <div className={`px-4 py-1.5 rounded-full text-[9px] font-bold tracking-[0.2em] uppercase border ${activeStyles[ver]}`}>
              {verLabel[ver]}
            </div>
          )}
        </div>
      </div>

      <style>{`
        .custom-scroll::-webkit-scrollbar { width: 3px; }
        .custom-scroll::-webkit-scrollbar-thumb { background: #2a2a2e; border-radius: 10px; }
        /* [복구] 파형 애니메이션 */
        @keyframes eq {
          0%, 100% { height: 4px; opacity: 0.5; }
          50% { height: 10px; opacity: 1; }
        }
      `}</style>
    </div>
  );
}