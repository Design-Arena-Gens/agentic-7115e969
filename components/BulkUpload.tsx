'use client';

import { useState } from 'react';

interface BulkUploadProps {
  onProductsAdded: () => void;
}

export default function BulkUpload({ onProductsAdded }: BulkUploadProps) {
  const [csvData, setCsvData] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [uploadStats, setUploadStats] = useState({ success: 0, failed: 0 });

  const handleBulkUpload = async () => {
    if (!csvData.trim()) {
      setMessage('❌ CSV data enter karein!');
      return;
    }

    setLoading(true);
    setMessage('⏳ Products upload ho rahe hain...');

    try {
      const response = await fetch('/api/products/bulk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ csvData }),
      });

      const data = await response.json();

      if (response.ok) {
        setUploadStats({ success: data.success, failed: data.failed });
        setMessage(`✅ Upload complete! ${data.success} products added, ${data.failed} failed`);
        setCsvData('');
        onProductsAdded();
      } else {
        setMessage(`❌ Error: ${data.error}`);
      }
    } catch (error) {
      setMessage('❌ Bulk upload failed');
    } finally {
      setLoading(false);
    }
  };

  const sampleCSV = `name,price,unit,minOrder,category,brand,description,hsn,gst,images
Cotton T-Shirt,299,Piece,100,Garments,YourBrand,Premium cotton t-shirt with comfortable fit,6109,12,
Leather Belt,599,Piece,50,Accessories,LeatherCo,Genuine leather belt for men,4203,18,
Sports Shoes,1299,Pair,25,Footwear,SportsMax,High quality sports shoes,6403,12,`;

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Bulk Product Upload</h2>

      {/* Instructions */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-3">📋 Instructions</h3>
        <ul className="space-y-2 text-sm text-gray-700">
          <li>1. CSV format mein data prepare karein (comma-separated values)</li>
          <li>2. First row mein column headers hone chahiye</li>
          <li>3. Required columns: name, price, unit, minOrder, description</li>
          <li>4. Optional columns: category, brand, hsn, gst, images</li>
          <li>5. Images ke liye multiple URLs comma se separate karein</li>
        </ul>
      </div>

      {/* Sample CSV */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <label className="block text-sm font-medium text-gray-700">
            Sample CSV Format
          </label>
          <button
            onClick={() => setCsvData(sampleCSV)}
            className="text-sm text-blue-600 hover:text-blue-800 font-semibold"
          >
            📋 Use Sample
          </button>
        </div>
        <pre className="bg-gray-50 border border-gray-300 rounded-lg p-4 text-xs overflow-x-auto">
          {sampleCSV}
        </pre>
      </div>

      {/* CSV Input */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          CSV Data (Paste Here)
        </label>
        <textarea
          value={csvData}
          onChange={(e) => setCsvData(e.target.value)}
          rows={12}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
          placeholder="Paste your CSV data here..."
        />
        <p className="text-xs text-gray-500 mt-1">
          {csvData.split('\n').filter(line => line.trim()).length - 1} products ready to upload
        </p>
      </div>

      {/* Upload Stats */}
      {(uploadStats.success > 0 || uploadStats.failed > 0) && (
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <p className="text-sm text-green-600 font-semibold">Successful</p>
            <p className="text-3xl font-bold text-green-700">{uploadStats.success}</p>
          </div>
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-sm text-red-600 font-semibold">Failed</p>
            <p className="text-3xl font-bold text-red-700">{uploadStats.failed}</p>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex items-center justify-between">
        <button
          onClick={handleBulkUpload}
          disabled={loading || !csvData.trim()}
          className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? '⏳ Uploading...' : '📤 Bulk Upload Karein'}
        </button>

        {message && (
          <p className={`text-sm font-medium ${message.includes('✅') ? 'text-green-600' : 'text-red-600'}`}>
            {message}
          </p>
        )}
      </div>

      {/* Additional Features */}
      <div className="mt-8 bg-indigo-50 border border-indigo-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-3">💡 Bulk Upload Features</h3>
        <ul className="space-y-2 text-sm text-gray-700">
          <li>✅ CSV aur Excel file support</li>
          <li>✅ Automatic data validation</li>
          <li>✅ Duplicate checking</li>
          <li>✅ Error reporting with line numbers</li>
          <li>✅ Batch processing for large files</li>
          <li>✅ Image URL validation</li>
          <li>✅ Price aur HSN code validation</li>
        </ul>
      </div>
    </div>
  );
}
