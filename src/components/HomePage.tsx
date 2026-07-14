import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { ChefHat, Coffee, UtensilsCrossed, Users, Sparkles, Search, Store, Shield, UserCheck, Car } from 'lucide-react';
import { useJobStore } from '../store';
import JobCard from './JobCard';
import AdSpace from './AdSpace';

const CATEGORIES = [
  { id: 'Owner', icon: Store, color: 'bg-amber-100 text-amber-700' },
  { id: 'Chef', icon: ChefHat, color: 'bg-orange-100 text-orange-700' },
  { id: 'Waiter', icon: Coffee, color: 'bg-emerald-100 text-emerald-700' },
  { id: 'Supervisor', icon: Users, color: 'bg-blue-100 text-blue-700' },
  { id: 'Dishwasher', icon: UtensilsCrossed, color: 'bg-cyan-100 text-cyan-700' },
  { id: 'Sweeper', icon: Sparkles, color: 'bg-purple-100 text-purple-700' },
  { id: 'SecurityGuard', icon: Shield, color: 'bg-slate-100 text-slate-700' },
  { id: 'GRO', icon: UserCheck, color: 'bg-rose-100 text-rose-700' },
  { id: 'Driver', icon: Car, color: 'bg-zinc-100 text-zinc-700' },
];

export default function HomePage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { jobs, fetchJobs } = useJobStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.location.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          job.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory ? job.category === selectedCategory : true;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-[#fdfcf0] pb-12">
      <div className="bg-[#065f46] text-white py-12 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-amber-300 via-emerald-800 to-emerald-900"></div>
        <div className="relative z-10 max-w-3xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 font-sans text-white">
            {t('appTitle')}
          </h1>
          <p className="text-emerald-100 text-lg mb-8 max-w-xl mx-auto">
            The free platform for restaurant and hotel industry jobs. Connect directly with owners and staff.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto">
            <div className="relative flex-1 text-gray-900">
              <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input 
                type="text" 
                placeholder={t('searchPlaceholder')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-amber-500 shadow-sm"
              />
            </div>
            <select 
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="py-3 px-4 rounded-lg outline-none focus:ring-2 focus:ring-[#065f46] shadow-sm text-gray-900 cursor-pointer border-l border-gray-200"
            >
              <option value="">{t('filterCategory')}</option>
              {CATEGORIES.map(c => (
                <option key={c.id} value={c.id}>{t(c.id.toLowerCase())}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-10">
          <button
            onClick={() => setSelectedCategory('')}
            className={`bg-white rounded-2xl p-4 flex flex-col items-center justify-center gap-3 border transition-all ${
              !selectedCategory ? 'bg-[#065f46] text-white shadow-[0_4px_12px_rgba(6,95,70,0.2)] border-transparent' : 'border-transparent hover:bg-[#f0fdf4] hover:border-[#86efac] text-gray-800'
            }`}
          >
            <div className={`p-3 rounded-full ${!selectedCategory ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-700'}`}>
              <UtensilsCrossed className="w-6 h-6" />
            </div>
            <span className={`font-semibold text-sm text-center ${!selectedCategory ? 'text-white' : 'text-gray-800'}`}>
              All Jobs
            </span>
          </button>
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(isSelected ? '' : cat.id)}
                className={`bg-white rounded-2xl p-4 flex flex-col items-center justify-center gap-3 border transition-all ${
                  isSelected ? 'bg-[#065f46] text-white shadow-[0_4px_12px_rgba(6,95,70,0.2)] border-transparent' : 'border-transparent hover:bg-[#f0fdf4] hover:border-[#86efac] text-gray-800'
                }`}
              >
                <div className={`p-3 rounded-full ${isSelected ? 'bg-white/20 text-white' : cat.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <span className={`font-semibold text-sm text-center ${isSelected ? 'text-white' : 'text-gray-800'}`}>
                  {t(cat.id.toLowerCase())}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* Main Job List Area */}
          <div className="flex-1 w-full">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                {selectedCategory ? t(selectedCategory.toLowerCase()) : t('allJobs')}
              </h2>
              <span className="text-sm font-medium text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
                {filteredJobs.length} Jobs
              </span>
            </div>

            {/* Horizontal AdSense Banner Placeholder */}
            <AdSpace format="horizontal" />

            {filteredJobs.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredJobs.map(job => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-sm p-12 text-center border border-gray-100">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">No jobs found</h3>
                <p className="text-gray-500 text-sm">Try adjusting your filters or search term.</p>
              </div>
            )}
          </div>

          {/* Sidebar Area */}
          <div className="w-full lg:w-80 shrink-0 flex flex-col gap-6 lg:sticky lg:top-24">
            
            {/* Post Job CTA */}
            <div className="bg-white rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.02)] border border-l-4 border-[#e5e7eb] border-l-[#b45309] p-6 text-center">
              <h3 className="text-lg font-bold text-gray-900 mb-2">{t('postJob')}</h3>
              <p className="text-sm text-gray-600 mb-4">Free for everyone! (بالکل مفت)</p>
              <button 
                onClick={() => navigate('/post-job')}
                className="w-full bg-[#b45309] hover:bg-[#92400e] text-white font-bold py-2.5 px-4 rounded-xl transition-colors"
              >
                Post Now / ابھی پوسٹ کریں
              </button>
            </div>

            {/* Owner Profile */}
            <div className="bg-white rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.02)] border border-[#e5e7eb] overflow-hidden">
              <div className="h-24 bg-[#065f46]"></div>
              <div className="px-6 pb-6 relative text-center">
                <div className="w-24 h-24 mx-auto rounded-full border-4 border-white bg-gray-200 overflow-hidden -mt-12 mb-4 shadow-sm">
                  {/* Replace with the actual image path when uploaded */}
                  <img src="/owner.jpg" alt="Chef Muhammad Tahir Rizvi" className="w-full h-full object-cover bg-gray-200" onError={(e) => { e.currentTarget.src = 'https://ui-avatars.com/api/?name=Chef+Tahir&background=065f46&color=fff' }} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">Chef Muhammad Tahir Rizvi</h3>
                <p className="text-sm text-[#b45309] font-semibold mb-4">Website Owner / Founder</p>
                
                <div className="bg-[#f0fdf4] text-[#065f46] p-3 rounded-xl border border-[#86efac] mb-4">
                  <p className="text-xs font-semibold uppercase tracking-wider opacity-80 mb-1">Contact for Inquiries</p>
                  <p className="text-lg font-bold font-mono" dir="ltr">+92 303 6275707</p>
                </div>

                <a 
                  href="https://wa.me/923036275707" 
                  target="_blank" 
                  rel="noreferrer"
                  className="w-full bg-[#25D366] hover:bg-[#20b858] text-white font-semibold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  WhatsApp Contact
                </a>
              </div>
            </div>

            {/* Developer Profile */}
            <div className="bg-white rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.02)] border border-[#e5e7eb] overflow-hidden">
              <div className="h-20 bg-slate-800"></div>
              <div className="px-6 pb-6 relative text-center">
                <div className="w-20 h-20 mx-auto rounded-full border-4 border-white bg-gray-200 overflow-hidden -mt-10 mb-4 shadow-sm flex items-center justify-center">
                  <span className="text-2xl font-bold text-gray-500">S</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">Samiullah Khan</h3>
                <p className="text-sm text-slate-600 font-semibold mb-4">Software Developer</p>
                
                <div className="bg-slate-50 text-slate-800 p-3 rounded-xl border border-slate-200 mb-4">
                  <p className="text-xs font-semibold uppercase tracking-wider opacity-80 mb-1">Developer Contact</p>
                  <p className="text-md font-bold font-mono" dir="ltr">0306 7644007</p>
                  <p className="text-md font-bold font-mono" dir="ltr">0319 1591079</p>
                </div>

                <a 
                  href="https://wa.me/923067644007" 
                  target="_blank" 
                  rel="noreferrer"
                  className="w-full bg-[#25D366] hover:bg-[#20b858] text-white font-semibold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  WhatsApp Contact
                </a>
              </div>
            </div>

            {/* Square Local Ad Banner Placeholder */}
            <AdSpace format="square" />
          </div>
          
        </div>
      </div>
    </div>
  );
}
