import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import { Bell, Briefcase, Menu, PlusCircle, Search } from 'lucide-react';

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'ur' ? 'en' : 'ur';
    i18n.changeLanguage(newLang);
    document.documentElement.dir = newLang === 'ur' ? 'rtl' : 'ltr';
    document.documentElement.lang = newLang;
  };

  return (
    <header className="bg-[#065f46] text-white border-b-4 border-[#b45309] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
            <Briefcase className="w-8 h-8 text-amber-400" />
            <span className="font-bold text-[22px] tracking-[-0.5px] hidden sm:block">
              {t('appTitle')}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Link to="/categories" className="hidden sm:block hover:text-amber-300 font-medium transition-colors">
              {t('categories')}
            </Link>
            <Link to="/post-job" className="flex items-center gap-1 bg-amber-500 hover:bg-amber-600 text-emerald-950 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full font-bold transition-colors text-sm sm:text-base">
              <PlusCircle className="w-4 h-4" />
              <span className="hidden sm:inline">{t('postJob')}</span>
              <span className="sm:hidden">Post</span>
            </Link>
            <Link to="/admin" className="hidden md:block text-emerald-200 hover:text-white text-sm">
              Admin
            </Link>

            <button 
              onClick={toggleLanguage}
              className="bg-white/15 border border-white/30 px-3 py-1 rounded-full text-[13px] flex gap-2 items-center cursor-pointer transition-colors hover:bg-white/20"
            >
              <span>EN</span><span className="opacity-50">|</span><span className="font-semibold">اردو</span>
            </button>

            <button className="p-2 bg-white/15 rounded-full hover:bg-white/20 transition-colors border border-white/30" title={t('notificationsOn')}>
              <Bell className="w-5 h-5 text-amber-400" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
