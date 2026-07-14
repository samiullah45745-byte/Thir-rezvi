import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ShieldAlert, CheckCircle, XCircle, Link as LinkIcon, BellRing, Settings, Megaphone } from 'lucide-react';

export default function AdminDashboard() {
  const { t } = useTranslation();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminKey, setAdminKey] = useState(localStorage.getItem('adminKey') || '');
  const [loginError, setLoginError] = useState('');

  const [jobs, setJobs] = useState<any[]>([]);
  const [ads, setAds] = useState<any[]>([]);
  const [settings, setSettings] = useState({ jazzCashNumber: '', easypaisaNumber: '' });
  const [generatedLinks, setGeneratedLinks] = useState<Record<string, string>>({});
  const [activeTab, setActiveTab] = useState<'jobs' | 'ads' | 'settings'>('jobs');

  const authHeaders = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${adminKey}`
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    const res = await fetch('/api/admin/verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ key: adminKey })
    });
    if (res.ok) {
      localStorage.setItem('adminKey', adminKey);
      setIsAuthenticated(true);
      fetchAdminJobs();
      fetchAds();
      fetchSettings();
    } else {
      setLoginError('Invalid Admin API Key');
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchAdminJobs();
      fetchAds();
      fetchSettings();
    }
  }, [isAuthenticated]);

  const handleAuthError = (res: Response) => {
    if (res.status === 401) {
      setIsAuthenticated(false);
      localStorage.removeItem('adminKey');
    }
  };

  const fetchAdminJobs = async () => {
    const res = await fetch('/api/admin/jobs', { headers: authHeaders });
    handleAuthError(res);
    if (res.ok) setJobs(await res.json());
  };

  const fetchAds = async () => {
    const res = await fetch('/api/admin/ads', { headers: authHeaders });
    handleAuthError(res);
    if (res.ok) setAds(await res.json());
  };

  const fetchSettings = async () => {
    const res = await fetch('/api/settings'); // Public endpoint, no auth needed
    if (res.ok) setSettings(await res.json());
  };

  const updateStatus = async (id: string, status: string) => {
    const res = await fetch(`/api/admin/jobs/${id}/status`, {
      method: 'PUT',
      headers: authHeaders,
      body: JSON.stringify({ status })
    });
    handleAuthError(res);
    if (res.ok) fetchAdminJobs();
  };

  const updateAdStatus = async (id: string, status: string) => {
    const res = await fetch(`/api/admin/ads/${id}/status`, {
      method: 'PUT',
      headers: authHeaders,
      body: JSON.stringify({ status })
    });
    handleAuthError(res);
    if (res.ok) fetchAds();
  };

  const updateSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/admin/settings', {
      method: 'PUT',
      headers: authHeaders,
      body: JSON.stringify(settings)
    });
    handleAuthError(res);
    if (res.ok) alert('Settings updated successfully!');
  };

  const generateLink = async (id: string) => {
    const res = await fetch(`/api/admin/jobs/${id}/reveal-link`, { 
      method: 'POST',
      headers: authHeaders
    });
    handleAuthError(res);
    if (res.ok) {
      const data = await res.json();
      if (data.success) {
        setGeneratedLinks({ ...generatedLinks, [id]: data.linkCode });
      }
    }
  };

  const broadcastNotification = () => {
    alert("Broadcast notification sent to all subscribers! (Simulated)");
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('adminKey');
    setAdminKey('');
  };

  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto p-4 py-20">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 text-center">
          <div className="w-16 h-16 bg-[#f0fdf4] rounded-full flex items-center justify-center mx-auto mb-4">
            <ShieldAlert className="w-8 h-8 text-[#065f46]" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Admin Security</h2>
          <p className="text-gray-600 mb-6 text-sm">Please enter the Admin API Key to access the dashboard. This prevents unauthorized usage.</p>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <input 
                type="password" 
                required
                value={adminKey}
                onChange={e => setAdminKey(e.target.value)}
                placeholder="Enter Admin API Key..."
                className="w-full border border-gray-300 rounded-lg px-4 py-3 text-center focus:ring-2 focus:ring-[#065f46] outline-none font-mono"
              />
            </div>
            {loginError && <p className="text-red-600 text-sm font-bold">{loginError}</p>}
            <button type="submit" className="w-full bg-[#065f46] hover:bg-[#044734] text-white font-bold py-3 px-4 rounded-xl transition-colors">
              Access Dashboard
            </button>
            <p className="text-xs text-gray-500 mt-4">Hint: The default test key is 'pakistan123'. Change it in your environment variables.</p>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-4 py-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 bg-[#065f46] text-white p-6 rounded-2xl shadow-sm border-l-4 border-[#b45309]">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2"><ShieldAlert className="w-6 h-6 text-white" /> Admin Dashboard</h1>
          <p className="text-emerald-50 mt-1">Manage listings, ads, privacy links, and notifications.</p>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={broadcastNotification}
            className="bg-[#b45309] hover:bg-[#92400e] text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2 transition-colors whitespace-nowrap"
          >
            <BellRing className="w-4 h-4" /> Broadcast
          </button>
          <button 
            onClick={handleLogout}
            className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg font-bold transition-colors whitespace-nowrap border border-white/30"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="flex gap-2 mb-6 border-b border-gray-200 overflow-x-auto">
        <button onClick={() => setActiveTab('jobs')} className={`px-4 py-2 font-bold border-b-2 transition-colors whitespace-nowrap ${activeTab === 'jobs' ? 'border-[#065f46] text-[#065f46]' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>Jobs</button>
        <button onClick={() => setActiveTab('ads')} className={`px-4 py-2 font-bold border-b-2 flex items-center gap-2 transition-colors whitespace-nowrap ${activeTab === 'ads' ? 'border-[#065f46] text-[#065f46]' : 'border-transparent text-gray-500 hover:text-gray-700'}`}><Megaphone className="w-4 h-4" /> Ad Requests</button>
        <button onClick={() => setActiveTab('settings')} className={`px-4 py-2 font-bold border-b-2 flex items-center gap-2 transition-colors whitespace-nowrap ${activeTab === 'settings' ? 'border-[#065f46] text-[#065f46]' : 'border-transparent text-gray-500 hover:text-gray-700'}`}><Settings className="w-4 h-4" /> Settings</button>
      </div>

      {activeTab === 'jobs' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-600">
              <thead className="bg-gray-50 text-gray-700 text-xs uppercase font-semibold">
                <tr>
                  <th className="px-6 py-4">Job Info</th>
                  <th className="px-6 py-4">Contact</th>
                  <th className="px-6 py-4">Status / Privacy</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {jobs.map(job => (
                  <tr key={job.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="font-bold text-gray-900 text-base">{job.title}</div>
                      <div className="text-emerald-600 font-medium">{job.category} • {job.location}</div>
                      <div className="text-xs text-gray-500 mt-1">Posted by {job.name}</div>
                    </td>
                    <td className="px-6 py-4 font-mono text-gray-800">
                      {job.phone}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-2">
                        <span className={`inline-flex w-fit px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          job.status === 'Approved' ? 'bg-green-100 text-green-800' :
                          job.status === 'Rejected' ? 'bg-red-100 text-red-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {job.status}
                        </span>
                        <span className="inline-flex w-fit px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          {job.privacy}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 flex flex-col gap-2 items-end">
                      <div className="flex gap-2">
                        {job.status !== 'Approved' && (
                          <button onClick={() => updateStatus(job.id, 'Approved')} className="text-green-600 hover:bg-green-50 p-1.5 rounded" title="Approve">
                            <CheckCircle className="w-5 h-5" />
                          </button>
                        )}
                        {job.status !== 'Rejected' && (
                          <button onClick={() => updateStatus(job.id, 'Rejected')} className="text-red-600 hover:bg-red-50 p-1.5 rounded" title="Reject">
                            <XCircle className="w-5 h-5" />
                          </button>
                        )}
                      </div>
                      {job.privacy === 'Private' && (
                        <div className="flex flex-col items-end gap-1 mt-2">
                          {generatedLinks[job.id] ? (
                            <span className="bg-blue-50 text-blue-800 text-xs px-2 py-1 rounded border border-blue-200 font-mono font-bold">
                              Code: {generatedLinks[job.id]}
                            </span>
                          ) : (
                            <button 
                              onClick={() => generateLink(job.id)}
                              className="flex items-center gap-1 text-xs bg-blue-100 text-blue-700 hover:bg-blue-200 px-2 py-1 rounded transition-colors"
                            >
                              <LinkIcon className="w-3 h-3" /> Gen Reveal Code
                            </button>
                          )}
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
                {jobs.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                      No jobs found in the system.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'ads' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-600">
              <thead className="bg-gray-50 text-gray-700 text-xs uppercase font-semibold">
                <tr>
                  <th className="px-6 py-4">Ad Details</th>
                  <th className="px-6 py-4">Payment Info</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {ads.map(ad => (
                  <tr key={ad.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="font-bold text-gray-900 text-base">{ad.title}</div>
                      <div className="text-sm text-gray-500 mt-1">Duration: {ad.days} days</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-bold text-gray-800">{ad.totalAmount} PKR</div>
                      <div className="text-xs text-gray-500 capitalize">{ad.paymentMethod}</div>
                      <div className="text-xs font-mono mt-1 bg-gray-100 px-1 py-0.5 rounded w-fit">TID: {ad.transactionId}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        ad.status === 'Approved' ? 'bg-green-100 text-green-800' :
                        ad.status === 'Rejected' ? 'bg-red-100 text-red-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {ad.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 flex gap-2 justify-end">
                      {ad.status !== 'Approved' && (
                        <button onClick={() => updateAdStatus(ad.id, 'Approved')} className="text-green-600 hover:bg-green-50 p-1.5 rounded" title="Approve">
                          <CheckCircle className="w-5 h-5" />
                        </button>
                      )}
                      {ad.status !== 'Rejected' && (
                        <button onClick={() => updateAdStatus(ad.id, 'Rejected')} className="text-red-600 hover:bg-red-50 p-1.5 rounded" title="Reject">
                          <XCircle className="w-5 h-5" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
                {ads.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                      No ad requests found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'settings' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 max-w-xl">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Payment Settings</h2>
          <form onSubmit={updateSettings} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">JazzCash Number</label>
              <input 
                type="text" 
                value={settings.jazzCashNumber} 
                onChange={e => setSettings({...settings, jazzCashNumber: e.target.value})}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:border-[#065f46]"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Easypaisa Number</label>
              <input 
                type="text" 
                value={settings.easypaisaNumber} 
                onChange={e => setSettings({...settings, easypaisaNumber: e.target.value})}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:border-[#065f46]"
              />
            </div>
            <button type="submit" className="bg-[#065f46] hover:bg-[#044734] text-white font-bold py-2 px-4 rounded-lg transition-colors">
              Save Settings
            </button>
          </form>
        </div>
      )}

    </div>
  );
}
