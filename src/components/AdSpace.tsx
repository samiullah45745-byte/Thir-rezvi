import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

interface AdSpaceProps {
  format?: 'horizontal' | 'square';
}

export default function AdSpace({ format = 'horizontal' }: AdSpaceProps) {
  const navigate = useNavigate();
  const [ads, setAds] = useState<any[]>([]);

  useEffect(() => {
    const fetchAds = async () => {
      try {
        const res = await fetch('/api/ads');
        const data = await res.json();
        setAds(data);
      } catch (e) {
        console.error("Failed to fetch ads", e);
      }
    };
    fetchAds();
  }, []);

  const randomAd = ads.length > 0 ? ads[Math.floor(Math.random() * ads.length)] : null;

  if (randomAd) {
    if (format === 'square') {
      return (
        <div className="bg-white border border-[#e5e7eb] rounded-2xl p-4 flex flex-col items-center justify-center text-center relative min-h-[250px] shadow-[0_2px_8px_rgba(0,0,0,0.02)] overflow-hidden">
          <span className="absolute top-2 right-2 z-10 text-[9px] bg-white/80 backdrop-blur-sm text-gray-700 px-2 py-1 rounded shadow-sm font-bold tracking-wider uppercase">Sponsored</span>
          
          {randomAd.mediaFile ? (
            <div className="w-full mb-3 rounded-lg overflow-hidden flex-1 flex items-center justify-center bg-gray-100">
              {randomAd.mediaType === 'video' ? (
                <video src={randomAd.mediaFile} autoPlay muted loop playsInline className="w-full h-full object-cover max-h-[200px]" />
              ) : (
                <img src={randomAd.mediaFile} alt={randomAd.title} className="w-full h-full object-cover max-h-[200px]" />
              )}
            </div>
          ) : (
            <div className="w-16 h-16 bg-[#f0fdf4] rounded-full flex items-center justify-center mb-4">
              <span className="text-2xl font-bold text-[#065f46]">{randomAd.title.charAt(0)}</span>
            </div>
          )}
          
          <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">{randomAd.title}</h3>
        </div>
      );
    }

    return (
      <div className="w-full bg-white border border-[#e5e7eb] rounded-2xl p-4 flex items-center gap-4 relative min-h-[100px] mb-6 shadow-[0_2px_8px_rgba(0,0,0,0.02)] overflow-hidden">
        <span className="absolute top-2 right-2 z-10 text-[9px] bg-white/80 backdrop-blur-sm text-gray-700 px-2 py-1 rounded shadow-sm font-bold tracking-wider uppercase">Sponsored</span>
        
        {randomAd.mediaFile && (
          <div className="w-24 h-24 shrink-0 rounded-lg overflow-hidden bg-gray-100 hidden sm:block">
            {randomAd.mediaType === 'video' ? (
              <video src={randomAd.mediaFile} autoPlay muted loop playsInline className="w-full h-full object-cover" />
            ) : (
              <img src={randomAd.mediaFile} alt={randomAd.title} className="w-full h-full object-cover" />
            )}
          </div>
        )}
        
        <div className="flex-1 text-left">
          <h3 className="text-xl font-bold text-gray-900 mb-1">{randomAd.title}</h3>
          <p className="text-sm text-gray-500">Sponsored Advertisement</p>
        </div>
      </div>
    );
  }

  if (format === 'square') {
    return (
      <div className="bg-white border-2 border-dashed border-[#e5e7eb] rounded-2xl p-6 flex flex-col items-center justify-center text-center relative min-h-[250px] shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
        <span className="absolute top-2 right-2 text-[9px] bg-gray-100 text-gray-500 px-2 py-1 rounded font-bold tracking-wider uppercase">Advertisement</span>
        <div className="w-12 h-12 bg-[#f0fdf4] rounded-full flex items-center justify-center mb-3">
          <svg className="w-6 h-6 text-[#065f46]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z"></path></svg>
        </div>
        <p className="text-sm font-bold text-gray-800 mb-1">Your Ad Here</p>
        <p className="text-xs text-gray-500 mb-4 leading-relaxed">Reach thousands of restaurant owners and staff.</p>
        <div className="flex flex-col w-full gap-2 mt-auto">
          <button onClick={() => navigate('/advertise')} className="w-full bg-[#fdfcf0] text-[#b45309] text-xs font-bold py-2.5 px-3 rounded-xl border border-[#b45309] hover:bg-[#b45309] hover:text-white transition-colors">
            Pay via JazzCash
          </button>
          <button onClick={() => navigate('/advertise')} className="w-full bg-[#f0fdf4] text-[#065f46] text-xs font-bold py-2.5 px-3 rounded-xl border border-[#065f46] hover:bg-[#065f46] hover:text-white transition-colors">
            Pay via Easypaisa
          </button>
        </div>
      </div>
    );
  }

  return (
    <div onClick={() => navigate('/advertise')} className="cursor-pointer hover:bg-gray-50 transition-colors w-full bg-white border-2 border-dashed border-[#e5e7eb] rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-center gap-4 text-center relative min-h-[100px] mb-6 shadow-[0_2px_8px_rgba(0,0,0,0.02)] overflow-hidden">
      <span className="absolute top-2 right-2 text-[9px] bg-gray-100 text-gray-500 px-2 py-1 rounded font-bold tracking-wider uppercase">Advertisement</span>
      <p className="text-sm font-bold text-gray-700">Rent this Ad Space</p>
      <span className="hidden sm:block text-gray-300">|</span>
      <p className="text-xs text-gray-500">Only 100 PKR / Day via JazzCash/Easypaisa</p>
    </div>
  );
}
