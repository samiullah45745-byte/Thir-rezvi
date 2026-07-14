import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

export default function AdvertisePage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [settings, setSettings] = useState({ jazzCashNumber: '', easypaisaNumber: '' });
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState(false);

  const [file, setFile] = useState<File | null>(null);
  const [mediaPreview, setMediaPreview] = useState<string>('');

  const [paymentMode, setPaymentMode] = useState<'manual' | 'direct'>('direct');
  const [payerMobileNumber, setPayerMobileNumber] = useState('');
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'processing' | 'awaiting_pin' | 'success'>('idle');

  const [formData, setFormData] = useState({
    title: '',
    days: 7,
    paymentMethod: 'jazzcash',
    transactionId: ''
  });

  useEffect(() => {
    const fetchSettings = async () => {
      const res = await fetch('/api/settings');
      const data = await res.json();
      setSettings(data);
      setLoading(false);
    };
    fetchSettings();
  }, []);

  const totalAmount = formData.days * 100;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) {
      setFile(selected);
      const url = URL.createObjectURL(selected);
      setMediaPreview(url);
    }
  };

  const toBase64 = (f: File) => new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(f);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = error => reject(error);
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    let mediaFile = '';
    let mediaType = '';
    
    if (file) {
      mediaFile = await toBase64(file);
      mediaType = file.type.startsWith('video') ? 'video' : 'image';
    }

    if (paymentMode === 'direct') {
      setPaymentStatus('processing');
      // Simulate API call to merchant payment gateway
      setTimeout(() => {
        setPaymentStatus('awaiting_pin');
        
        // Simulate waiting for user to enter PIN on their mobile phone
        setTimeout(async () => {
          setPaymentStatus('success');
          const res = await fetch('/api/ads/direct-pay', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...formData, totalAmount, payerMobileNumber, mediaFile, mediaType })
          });
          const data = await res.json();
          if (data.success) {
            setSuccess(true);
            setTimeout(() => { navigate('/'); }, 4000);
          }
        }, 5000);
      }, 2000);
      return;
    }

    const res = await fetch('/api/ads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...formData, totalAmount, mediaFile, mediaType })
    });
    const data = await res.json();
    if (data.success) {
      setSuccess(true);
      setTimeout(() => {
        navigate('/');
      }, 4000);
    }
  };

  if (loading) return <div className="p-8 text-center">Loading...</div>;

  if (success) {
    return (
      <div className="max-w-2xl mx-auto p-8 mt-10 bg-green-50 rounded-xl border border-green-200 text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
        </div>
        <h2 className="text-2xl font-bold text-green-900 mb-2">Ad Request Submitted!</h2>
        <p className="text-green-700">Your ad request has been sent for approval. Admin will verify your transaction and activate the ad soon.</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-4 py-8">
      <div className="bg-white rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.02)] border border-[#e5e7eb] p-6 sm:p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Advertise with Us</h2>
        <p className="text-gray-600 mb-6 border-b pb-4">Reach thousands of daily visitors. Rate is 100 PKR per day.</p>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Ad Title / Business Name *</label>
            <input required name="title" value={formData.title} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#065f46] outline-none" placeholder="e.g. Al-Hajveri Hotel" />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Ad Image or Video (Optional)</label>
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 text-center hover:bg-gray-50 transition-colors">
              <input type="file" accept="image/*,video/*" onChange={handleFileChange} className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#f0fdf4] file:text-[#065f46] hover:file:bg-[#dcfce7] cursor-pointer" />
              {mediaPreview && (
                <div className="mt-4">
                  {file?.type.startsWith('video') ? (
                    <video src={mediaPreview} controls className="max-h-48 mx-auto rounded-lg" />
                  ) : (
                    <img src={mediaPreview} alt="Preview" className="max-h-48 mx-auto rounded-lg object-contain" />
                  )}
                </div>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Number of Days *</label>
            <input required type="number" min="1" max="365" name="days" value={formData.days} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#065f46] outline-none" />
            <p className="text-sm text-[#b45309] font-bold mt-2">Total Amount to Pay: {totalAmount} PKR</p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">Select Payment Process *</label>
            <div className="flex bg-gray-100 p-1 rounded-xl mb-6">
              <button 
                type="button" 
                onClick={() => setPaymentMode('direct')}
                className={`flex-1 py-2 text-sm font-bold rounded-lg transition-colors ${paymentMode === 'direct' ? 'bg-white text-[#065f46] shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
              >
                Auto Pay (Enter Number)
              </button>
              <button 
                type="button" 
                onClick={() => setPaymentMode('manual')}
                className={`flex-1 py-2 text-sm font-bold rounded-lg transition-colors ${paymentMode === 'manual' ? 'bg-white text-[#b45309] shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
              >
                Manual Transfer (TID)
              </button>
            </div>

            {paymentMode === 'direct' ? (
              <div className="bg-[#f0fdf4] border border-[#065f46] rounded-xl p-6">
                <h3 className="text-[#065f46] font-bold mb-4 flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
                  Pay directly via Mobile
                </h3>
                <p className="text-sm text-gray-600 mb-4">Enter your JazzCash or Easypaisa mobile number below. You will receive a prompt on your phone to enter your PIN to approve the payment of <b>{totalAmount} PKR</b>.</p>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Your Mobile Number *</label>
                  <input required={paymentMode === 'direct'} type="tel" value={payerMobileNumber} onChange={(e) => setPayerMobileNumber(e.target.value)} className="w-full border border-[#86efac] rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#065f46] outline-none" placeholder="03XXXXXXXXX" />
                </div>
              </div>
            ) : (
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Select Provider</label>
                <div className="flex flex-col sm:flex-row gap-4 mb-4">
                  <label className={`flex items-center gap-2 cursor-pointer p-4 rounded-xl border flex-1 transition-colors ${formData.paymentMethod === 'jazzcash' ? 'bg-[#fdfcf0] border-[#b45309]' : 'bg-white border-gray-200 hover:bg-gray-100'}`}>
                    <input type="radio" name="paymentMethod" value="jazzcash" checked={formData.paymentMethod === 'jazzcash'} onChange={handleChange} className="w-4 h-4 text-[#b45309] focus:ring-[#b45309]" />
                    <div>
                      <span className="block font-bold text-gray-900">JazzCash</span>
                      <span className="block text-xs text-gray-500 mt-0.5">Send to: <b className="text-gray-800">{settings.jazzCashNumber}</b></span>
                    </div>
                  </label>
                  <label className={`flex items-center gap-2 cursor-pointer p-4 rounded-xl border flex-1 transition-colors ${formData.paymentMethod === 'easypaisa' ? 'bg-[#f0fdf4] border-[#065f46]' : 'bg-white border-gray-200 hover:bg-gray-100'}`}>
                    <input type="radio" name="paymentMethod" value="easypaisa" checked={formData.paymentMethod === 'easypaisa'} onChange={handleChange} className="w-4 h-4 text-[#065f46] focus:ring-[#065f46]" />
                    <div>
                      <span className="block font-bold text-gray-900">Easypaisa</span>
                      <span className="block text-xs text-gray-500 mt-0.5">Send to: <b className="text-gray-800">{settings.easypaisaNumber}</b></span>
                    </div>
                  </label>
                </div>

                <div className="bg-blue-50 text-blue-800 p-4 rounded-xl text-sm border border-blue-100 mb-4">
                  <strong>Instructions:</strong> Please send exactly <b>{totalAmount} PKR</b> to the selected account number above. After sending, enter the Transaction ID / Reference Number below.
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Transaction ID / TID *</label>
                  <input required={paymentMode === 'manual'} name="transactionId" value={formData.transactionId} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#065f46] outline-none" placeholder="e.g. 123456789012" />
                </div>
              </div>
            )}
          </div>

          <div className="pt-4 border-t mt-6">
            {paymentStatus === 'idle' ? (
              <button type="submit" className="w-full bg-[#065f46] hover:bg-[#044734] text-white font-bold py-3 px-4 rounded-xl shadow-sm transition-colors text-lg">
                {paymentMode === 'direct' ? `Pay ${totalAmount} PKR Now` : 'Submit Ad Request'}
              </button>
            ) : (
              <div className="w-full bg-gray-100 text-[#065f46] font-bold py-4 px-4 rounded-xl flex flex-col items-center justify-center gap-2">
                <svg className="w-6 h-6 animate-spin text-[#065f46]" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span className="text-sm">
                  {paymentStatus === 'processing' && "Initiating connection..."}
                  {paymentStatus === 'awaiting_pin' && "Please unlock your phone and enter your Mobile Account PIN to confirm payment."}
                  {paymentStatus === 'success' && "Payment verified successfully!"}
                </span>
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
