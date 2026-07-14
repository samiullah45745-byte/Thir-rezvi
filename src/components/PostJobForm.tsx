import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useJobStore } from '../store';

const CATEGORIES = ['Owner', 'Chef', 'Waiter', 'Supervisor', 'Dishwasher', 'Sweeper', 'SecurityGuard', 'GRO', 'Driver'];

export default function PostJobForm() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { postJob } = useJobStore();
  
  const [formData, setFormData] = useState({
    name: '',
    category: 'Chef',
    title: '',
    location: '',
    salary: '',
    phone: '',
    whatsappGroup: '',
    privacy: 'Public' as 'Public' | 'Private'
  });
  
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await postJob(formData);
    if (res) {
      setSuccess(true);
      setTimeout(() => {
        navigate('/');
      }, 3000);
    }
  };

  if (success) {
    return (
      <div className="max-w-2xl mx-auto p-8 mt-10 bg-green-50 rounded-xl border border-green-200 text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
        </div>
        <h2 className="text-2xl font-bold text-green-900 mb-2">Success!</h2>
        <p className="text-green-700">{t('successPost')}</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-4 py-8">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-4">{t('postJob')}</h2>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">{t('form.name')} *</label>
              <input required name="name" value={formData.name} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">{t('form.category')} *</label>
              <select name="category" value={formData.category} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 outline-none">
                {CATEGORIES.map(c => <option key={c} value={c}>{t(c.toLowerCase())}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">{t('form.title')} *</label>
            <input required name="title" value={formData.title} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="e.g. Need experienced Chef for Pakistani food" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">{t('form.location')} *</label>
              <input required name="location" value={formData.location} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="e.g. Lahore, Gulberg" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">{t('form.salary')}</label>
              <input name="salary" value={formData.salary} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="e.g. 50,000 PKR" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">{t('form.phone')} *</label>
              <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="0300XXXXXXX" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">{t('form.whatsappGroup')}</label>
              <input type="url" name="whatsappGroup" value={formData.whatsappGroup} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="https://chat.whatsapp.com/..." />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">{t('form.privacy')} *</label>
            <div className="flex flex-col sm:flex-row gap-4">
              <label className="flex items-center gap-2 cursor-pointer bg-gray-50 p-3 rounded-lg border border-gray-200 flex-1 hover:bg-gray-100">
                <input type="radio" name="privacy" value="Public" checked={formData.privacy === 'Public'} onChange={handleChange} className="w-4 h-4 text-emerald-600 focus:ring-emerald-500" />
                <span className="text-sm font-medium text-gray-800">{t('form.public')}</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer bg-gray-50 p-3 rounded-lg border border-gray-200 flex-1 hover:bg-gray-100">
                <input type="radio" name="privacy" value="Private" checked={formData.privacy === 'Private'} onChange={handleChange} className="w-4 h-4 text-emerald-600 focus:ring-emerald-500" />
                <span className="text-sm font-medium text-gray-800">{t('form.private')}</span>
              </label>
            </div>
          </div>

          <div className="pt-4 border-t mt-6">
            <button type="submit" className="w-full bg-[#065f46] hover:bg-[#044734] text-white font-bold py-3 px-4 rounded-xl shadow-sm transition-colors text-lg">
              {t('form.submitJob')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
