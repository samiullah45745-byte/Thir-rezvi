/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './components/HomePage';
import PostJobForm from './components/PostJobForm';
import AdminDashboard from './components/AdminDashboard';
import AdvertisePage from './components/AdvertisePage';
import { useTranslation } from 'react-i18next';

export default function App() {
  const { i18n } = useTranslation();

  return (
    <div className={`min-h-screen bg-[#fdfcf0] text-[#1f2937] font-sans ${i18n.language === 'ur' ? 'font-ur' : ''}`} dir={i18n.language === 'ur' ? 'rtl' : 'ltr'}>
      <BrowserRouter basename="/Thir-rezvi/">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/categories" element={<Navigate to="/" />} />
            <Route path="/post-job" element={<PostJobForm />} />
            <Route path="/advertise" element={<AdvertisePage />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </main>
      </BrowserRouter>
    </div>
  );
}
