"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function Home() {
  const [titleAlpha, setTitleAlpha] = useState(1);
  const [titleScale, setTitleScale] = useState(1);
  const [scrollHintOpacity, setScrollHintOpacity] = useState(1);
  const [language, setLanguage] = useState<"KR" | "ENG" | "JP">("KR");

  useEffect(() => {
    const onScroll = () => {
      const limit = window.innerHeight * 0.5;
      const scrolled = Math.min(window.scrollY, limit);
      const progress = 1 - scrolled / limit;
      setTitleAlpha(Math.max(0, progress));
      setTitleScale(0.9 + Math.max(0, progress) * 0.1);
      
      const hintOpacity = Math.max(0, 1 - window.scrollY / 200);
      setScrollHintOpacity(hintOpacity);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <main className="flex flex-col relative">
      {/* --- [수정] 상단 헤더 메뉴 (버튼 스타일) --- */}
      <header className="fixed top-0 left-0 w-full z-40 px-8 py-8 flex justify-between items-center">
        {/* 왼쪽: 미니 로고 버튼 */}
        <button className="px-4 py-2 bg-[#1A1A1B]/40 backdrop-blur-md border border-white/5 rounded-full text-[10px] tracking-[0.4em] uppercase text-gray-400 hover:text-white hover:border-white/20 transition-all duration-500">
          Jiho Mixing
        </button>

        {/* 중앙: 캡슐형 내비게이션 바 */}
        <nav className="flex p-1.5 bg-[#1A1A1B]/60 backdrop-blur-xl border border-white/5 rounded-full shadow-2xl">
          {['Home', 'Portfolio', 'Service'].map((item) => (
            <button 
              key={item}
              className="px-6 py-2 text-[10px] tracking-[0.3em] uppercase font-medium text-gray-500 hover:text-white rounded-full transition-all duration-300 hover:bg-white/5 active:scale-95"
            >
              {item}
            </button>
          ))}
        </nav>

        {/* 오른쪽: 밸런스용 (나중에 'Contact' 버튼으로 써도 좋습니다) */}
        <div className="w-[100px] flex justify-end">
          <button className="px-5 py-2 bg-blue-600/80 hover:bg-blue-600 text-[10px] tracking-[0.2em] uppercase text-white rounded-full transition-all shadow-[0_0_15px_rgba(37,99,235,0.3)] active:scale-95">
            Contact
          </button>
        </div>
      </header>

      {/* --- 섹션 1: 첫 화면 (로고) --- */}
      <section className="relative flex flex-col items-center justify-center h-screen shrink-0">
        <h2
          className="text-4xl md:text-6xl font-medium tracking-[0.15em] text-[#E1E1E1] drop-shadow-2xl transition-all duration-300 ease-out"
          style={{
            opacity: titleAlpha,
            transform: `scale(${titleScale})`,
            fontWeight: 500,
          }}
        >
          Jiho Mixing & Mastering
        </h2>
        <p
          className="mt-6 text-gray-500 tracking-[0.2em] uppercase font-light transition-all duration-300 ease-out"
          style={{ opacity: titleAlpha, fontSize: "0.9rem", lineHeight: 1.4 }}
        >
          Mastering the Global Sound
        </p>
        
        <div
          className={`absolute bottom-12 text-[#E1E1E1] opacity-50 text-[10px] tracking-[1em] uppercase font-light ${
            scrollHintOpacity > 0.1 ? "animate-pulse" : ""
          }`}
          style={{
            opacity: scrollHintOpacity,
            transition: "opacity 0.5s ease-out",
            textShadow: "0 2px 4px rgba(0,0,0,0.3)", 
          }}
        >
          Scroll
        </div>
      </section>

      {/* --- 섹션 2: 실제 콘텐츠 --- */}
      <section className="min-h-screen bg-[#151516] px-8 py-24 shadow-[0_-50px_100px_rgba(0,0,0,0.8)] z-10">
        <div className="max-w-5xl mx-auto">
          <div className="w-12 h-[1px] bg-blue-600 mb-12"></div>
          
          <h2 className="text-xl font-light tracking-[0.3em] mb-20 text-[#E1E1E1] uppercase">
            Selected Works
          </h2>

          <div className="grid grid-cols-1 gap-12">
            <div className="w-full h-72 bg-[#1A1A1B] rounded-sm border border-[#2d2d30] flex items-center justify-center group hover:border-gray-500 transition-all">
              <span className="text-gray-800 uppercase tracking-[1em] text-[10px] group-hover:text-gray-400 transition-colors">
                Audio Module Ready
              </span>
            </div>
            
            <div className="w-full h-72 bg-[#1A1A1B] rounded-sm border border-[#2d2d30]"></div>
          </div>
        </div>
      </section>

      {/* --- [수정] 언어 선택 UI --- */}
      <div className="fixed bottom-8 right-8 z-50 group">
        {/* 펼쳐지는 메뉴 박스 */}
        {/* pb-8: 아래쪽에 투명한 '다리'를 길게 만들어서 마우스가 이동해도 안 끊기게 합니다. */}
        <div className="absolute bottom-full right-0 pb-8 -mb-4 flex flex-col gap-2 transition-all duration-500 ease-out opacity-0 translate-y-4 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto">
          <div className="flex flex-col gap-2 p-2 bg-[#1A1A1B]/90 backdrop-blur-xl rounded-2xl border border-[#2d2d30] shadow-2xl">
            {["KR", "ENG", "JP"].map((lang) => (
              <button
                key={lang}
                onClick={() => setLanguage(lang as "KR" | "ENG" | "JP")}
                className={`px-6 py-2.5 text-[10px] tracking-[0.2em] rounded-xl transition-all duration-300 ${
                  language === lang
                    ? "bg-[#E1E1E1] text-[#1A1A1B] font-bold"
                    : "text-gray-500 hover:bg-[#2d2d30] hover:text-[#E1E1E1]"
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>

        {/* 메인 버튼 (N 모양) */}
        <button className="w-14 h-14 rounded-full bg-[#1A1A1B] border border-[#2d2d30] shadow-2xl flex items-center justify-center transition-all duration-300 group-hover:border-gray-500 group-hover:scale-110 active:scale-95 overflow-hidden">
          <span className="text-[11px] font-bold tracking-tighter text-[#E1E1E1]">
            {language}
          </span>
          <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </button>
      </div>
    </main>
  );
}