'use client';

import { useState } from 'react';
import ProductForm from '@/components/ProductForm';
import ProductList from '@/components/ProductList';
import AutomationPanel from '@/components/AutomationPanel';
import BulkUpload from '@/components/BulkUpload';

export default function Home() {
  const [activeTab, setActiveTab] = useState('add');
  const [refreshKey, setRefreshKey] = useState(0);

  const handleProductAdded = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <main className="min-h-screen p-4 md:p-8 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 md:p-8">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
              IndiaMART Automation System
            </h1>
            <p className="text-blue-100 text-sm md:text-base">
              Automatic product management aur bulk operations ke liye complete solution
            </p>
          </div>

          {/* Navigation Tabs */}
          <div className="bg-gray-50 border-b border-gray-200">
            <nav className="flex overflow-x-auto">
              <button
                onClick={() => setActiveTab('add')}
                className={`px-6 py-4 font-semibold text-sm md:text-base transition-colors whitespace-nowrap ${
                  activeTab === 'add'
                    ? 'bg-white text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                📦 Product Add करें
              </button>
              <button
                onClick={() => setActiveTab('bulk')}
                className={`px-6 py-4 font-semibold text-sm md:text-base transition-colors whitespace-nowrap ${
                  activeTab === 'bulk'
                    ? 'bg-white text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                📊 Bulk Upload
              </button>
              <button
                onClick={() => setActiveTab('list')}
                className={`px-6 py-4 font-semibold text-sm md:text-base transition-colors whitespace-nowrap ${
                  activeTab === 'list'
                    ? 'bg-white text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                📋 Products List
              </button>
              <button
                onClick={() => setActiveTab('automation')}
                className={`px-6 py-4 font-semibold text-sm md:text-base transition-colors whitespace-nowrap ${
                  activeTab === 'automation'
                    ? 'bg-white text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                ⚙️ Automation
              </button>
            </nav>
          </div>

          {/* Content Area */}
          <div className="p-6 md:p-8">
            {activeTab === 'add' && (
              <ProductForm onProductAdded={handleProductAdded} />
            )}
            {activeTab === 'bulk' && (
              <BulkUpload onProductsAdded={handleProductAdded} />
            )}
            {activeTab === 'list' && <ProductList key={refreshKey} />}
            {activeTab === 'automation' && <AutomationPanel />}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 text-center text-sm text-gray-600">
          <p>IndiaMART Automation System • Powered by Next.js</p>
        </div>
      </div>
    </main>
  );
}
