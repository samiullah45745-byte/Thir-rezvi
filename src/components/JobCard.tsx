import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MapPin, Banknote, User, MessageCircle, Lock, Phone } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface JobCardProps {
  job: any;
}

export default function JobCard({ job }: JobCardProps) {
  const { t } = useTranslation();
  const [revealCode, setRevealCode] = useState('');
  const [showRevealInput, setShowRevealInput] = useState(false);
  const [revealedNumber, setRevealedNumber] = useState('');
  const [error, setError] = useState('');

  const handleReveal = async () => {
    if (!revealCode) return;
    try {
      const res = await fetch(`/api/reveal/${revealCode}`);
      const data = await res.json();
      if (data.success) {
        setRevealedNumber(data.phone);
        setError('');
      } else {
        setError(data.error);
      }
    } catch (e) {
      setError('Error revealing number');
    }
  };

  const handleWhatsApp = (phone: string) => {
    // Remove non-numeric characters for WhatsApp link
    const cleanPhone = phone.replace(/[^0-9]/g, '');
    window.open(`https://wa.me/${cleanPhone}`, '_blank');
  };

  return (
    <div className="bg-white rounded-2xl p-5 border border-[#e5e7eb] relative transition-transform hover:-translate-y-0.5 shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.05)]">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-bold text-gray-900">{job.title}</h3>
        <span className="bg-[#dcfce7] text-[#166534] text-[10px] uppercase font-bold px-2 py-1 rounded whitespace-nowrap">
          {t(job.category.toLowerCase()) || job.category}
        </span>
      </div>
      
      <div className="space-y-2 mb-4 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <User className="w-4 h-4 text-emerald-600" />
          <span>{job.name}</span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-emerald-600" />
          <span>{job.location}</span>
        </div>
        {job.salary && (
          <div className="flex items-center gap-2">
            <Banknote className="w-4 h-4 text-emerald-600" />
            <span>{job.salary}</span>
          </div>
        )}
      </div>

      <div className="border-t border-gray-100 pt-4 flex flex-col gap-3">
        {job.privacy === 'Public' ? (
          <div className="flex flex-col sm:flex-row gap-2">
            <button 
              onClick={() => handleWhatsApp(job.phone === 'MASKED' ? '' : job.phone)}
              className="flex-1 bg-[#25D366] hover:bg-[#20b858] text-white font-semibold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              {t('contactWhatsApp')}
            </button>
            {job.whatsappGroup && (
              <a 
                href={job.whatsappGroup} 
                target="_blank" 
                rel="noreferrer"
                className="flex-1 bg-emerald-100 hover:bg-emerald-200 text-emerald-800 font-medium py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors"
              >
                {t('joinWhatsAppGroup')}
              </a>
            )}
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {revealedNumber ? (
              <div className="bg-green-50 text-green-800 p-3 rounded-lg border border-green-200 flex flex-col sm:flex-row items-center justify-between gap-3">
                <span className="font-bold flex items-center gap-2"><Phone className="w-4 h-4"/> {revealedNumber}</span>
                <button 
                  onClick={() => handleWhatsApp(revealedNumber)}
                  className="bg-green-600 hover:bg-green-700 text-white py-1.5 px-4 rounded-md text-sm font-medium flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp
                </button>
              </div>
            ) : (
              <>
                <button 
                  onClick={() => setShowRevealInput(!showRevealInput)}
                  className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors"
                >
                  <Lock className="w-4 h-4" />
                  {t('revealNumber')}
                </button>
                {showRevealInput && (
                  <div className="flex flex-col gap-2 mt-2 p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <label className="text-xs text-gray-500 font-medium">{t('enterSpecialCode')}</label>
                    <div className="flex gap-2">
                      <input 
                        type="text" 
                        value={revealCode}
                        onChange={(e) => setRevealCode(e.target.value)}
                        placeholder={t('codePlaceholder')}
                        className="flex-1 px-3 py-1.5 text-sm border rounded-md focus:ring-1 focus:ring-emerald-500 outline-none uppercase"
                      />
                      <button 
                        onClick={handleReveal}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-md text-sm font-medium"
                      >
                        {t('submit')}
                      </button>
                    </div>
                    {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
