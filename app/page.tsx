'use client';

import { useState } from 'react';

export default function DirectCertificate() {
  const [data, setData] = useState({ name: '', code: '', date: '' });

  const handleInstantDownload = async () => {
    const certificateElement = document.getElementById('my-certificate');
    if (!certificateElement) return;

    // npm library အစား Window object ထဲက html2canvas ကို တိုက်ရိုက်လှမ်းခေါ်တာ
    // @ts-ignore
    if (typeof window !== 'undefined' && window.html2canvas) {
      // @ts-ignore
      const canvas = await window.html2canvas(certificateElement, { scale: 2 });
      const imageURL = canvas.toDataURL('image/png');

      const downloadLink = document.createElement('a');
      downloadLink.href = imageURL;
      downloadLink.download = `${data.name || 'Certificate'}_${
        data.code || 'Code'
      }.png`;

      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
    } else {
      alert('Library loading လုပ်နေတုန်းမို့ ခဏစောင့်ပေးပါဦး boss!');
    }
  };

  return (
    <div className="w-full max-w-md mx-auto p-4 space-y-6 flex flex-col items-center">
      {/* CDN ကနေ html2canvas script ကို နောက်ကွယ်မှာ လှမ်းဆွဲထည့်ပေးထားတာ */}
      <script
        src="https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"
        async
      ></script>

      {/* Input Form */}
      <div className="w-full bg-white p-4 rounded-xl shadow border space-y-3">
        <h3 className="font-bold text-gray-700">အချက်အလက် ထည့်ရန်</h3>
        <input
          type="text"
          placeholder="အမည်"
          className="w-full p-2 border rounded text-black"
          onChange={(e) => setData({ ...data, name: e.target.value })}
        />
        <input
          type="text"
          placeholder="ကုဒ်နံပါတ်"
          className="w-full p-2 border rounded text-black"
          onChange={(e) => setData({ ...data, code: e.target.value })}
        />
        <input
          type="date"
          className="w-full p-2 border rounded text-black"
          onChange={(e) => setData({ ...data, date: e.target.value })}
        />
      </div>

      {/* Preview Area */}
      <div className="w-full overflow-x-auto py-2">
        <div
          id="my-certificate"
          className="relative w-[600px] h-[420px] bg-amber-50 border-8 border-amber-700 p-8 flex flex-col justify-between shadow-lg mx-auto"
        >
          <div className="text-center space-y-4">
            <h2 className="text-2xl font-serif font-bold text-amber-950 tracking-wider">
              CERTIFICATE
            </h2>
            <p className="text-xs text-gray-500 italic">This is presented to</p>
            <h1 className="text-3xl font-bold text-gray-900 border-b-2 border-gray-400 inline-block px-4 min-h-[40px]">
              {data.name || 'ထည့်သွင်းသူအမည်'}
            </h1>
          </div>

          <div className="flex justify-between items-end text-[11px] text-gray-600 font-mono">
            <div>
              <p>Issued Date:</p>
              <p className="font-bold text-black">
                {data.date || 'YYYY-MM-DD'}
              </p>
            </div>
            <div className="text-right">
              <p>Certificate Code:</p>
              <p className="font-bold text-black">{data.code || 'XXXXXX'}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Button */}
      <button
        onClick={handleInstantDownload}
        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl shadow-md"
      >
        ပုံသိမ်းမည် (Download PNG)
      </button>
    </div>
  );
}
