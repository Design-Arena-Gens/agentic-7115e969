'use client';

import { useState } from 'react';

export default function AutomationPanel() {
  const [autoAddEnabled, setAutoAddEnabled] = useState(false);
  const [interval, setInterval] = useState('60');
  const [sourceUrl, setSourceUrl] = useState('');
  const [message, setMessage] = useState('');
  const [stats, setStats] = useState({
    totalAdded: 0,
    lastRun: null as string | null,
    status: 'idle',
  });

  const handleStartAutomation = async () => {
    if (!sourceUrl) {
      setMessage('❌ Source URL zaruri hai!');
      return;
    }

    setMessage('');
    try {
      const response = await fetch('/api/automation/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ interval: parseInt(interval), sourceUrl }),
      });

      const data = await response.json();

      if (response.ok) {
        setAutoAddEnabled(true);
        setMessage('✅ Automation shuru ho gaya!');
        setStats({ ...stats, status: 'running' });
      } else {
        setMessage(`❌ Error: ${data.error}`);
      }
    } catch (error) {
      setMessage('❌ Automation start nahi ho paya');
    }
  };

  const handleStopAutomation = async () => {
    try {
      const response = await fetch('/api/automation/stop', {
        method: 'POST',
      });

      if (response.ok) {
        setAutoAddEnabled(false);
        setMessage('✅ Automation band ho gaya');
        setStats({ ...stats, status: 'stopped' });
      }
    } catch (error) {
      setMessage('❌ Error stopping automation');
    }
  };

  const handleTestRun = async () => {
    setMessage('⏳ Test run chal raha hai...');
    try {
      const response = await fetch('/api/automation/test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sourceUrl }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage(`✅ Test successful! ${data.count} products milenge`);
      } else {
        setMessage(`❌ Error: ${data.error}`);
      }
    } catch (error) {
      setMessage('❌ Test run failed');
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Automation Settings</h2>

      {/* Status Card */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-800">Automation Status</h3>
          <span
            className={`px-4 py-2 rounded-full text-sm font-semibold ${
              stats.status === 'running'
                ? 'bg-green-100 text-green-800'
                : stats.status === 'stopped'
                ? 'bg-red-100 text-red-800'
                : 'bg-gray-100 text-gray-800'
            }`}
          >
            {stats.status === 'running' ? '🟢 Running' : stats.status === 'stopped' ? '🔴 Stopped' : '⚪ Idle'}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white rounded-lg p-4">
            <p className="text-sm text-gray-600">Total Products Added</p>
            <p className="text-3xl font-bold text-blue-600">{stats.totalAdded}</p>
          </div>
          <div className="bg-white rounded-lg p-4">
            <p className="text-sm text-gray-600">Last Run</p>
            <p className="text-lg font-semibold text-gray-800">
              {stats.lastRun ? new Date(stats.lastRun).toLocaleString('en-IN') : 'Never'}
            </p>
          </div>
        </div>
      </div>

      {/* Configuration */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Configuration</h3>

        <div className="space-y-4">
          {/* Source URL */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Source URL (CSV/API/Scraper)
            </label>
            <input
              type="text"
              value={sourceUrl}
              onChange={(e) => setSourceUrl(e.target.value)}
              placeholder="https://example.com/products.csv"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <p className="text-xs text-gray-500 mt-1">
              CSV, JSON API, ya website URL jahan se products fetch karne hain
            </p>
          </div>

          {/* Interval */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Auto-add Interval (minutes)
            </label>
            <select
              value={interval}
              onChange={(e) => setInterval(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="15">15 minutes</option>
              <option value="30">30 minutes</option>
              <option value="60">1 hour</option>
              <option value="180">3 hours</option>
              <option value="360">6 hours</option>
              <option value="720">12 hours</option>
              <option value="1440">24 hours</option>
            </select>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-4">
        <button
          onClick={handleTestRun}
          disabled={!sourceUrl}
          className="bg-yellow-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-yellow-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          🧪 Test Run
        </button>

        {!autoAddEnabled ? (
          <button
            onClick={handleStartAutomation}
            disabled={!sourceUrl}
            className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            ▶️ Start Automation
          </button>
        ) : (
          <button
            onClick={handleStopAutomation}
            className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors"
          >
            ⏸️ Stop Automation
          </button>
        )}
      </div>

      {message && (
        <div className={`mt-4 p-4 rounded-lg ${message.includes('✅') ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
          <p className="font-medium">{message}</p>
        </div>
      )}

      {/* Features Info */}
      <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-3">✨ Automation Features</h3>
        <ul className="space-y-2 text-sm text-gray-700">
          <li>✅ Automatic product fetching from multiple sources</li>
          <li>✅ Scheduled auto-add at regular intervals</li>
          <li>✅ Duplicate detection aur prevention</li>
          <li>✅ Bulk image download aur upload</li>
          <li>✅ Price monitoring aur auto-update</li>
          <li>✅ Category-wise product organization</li>
          <li>✅ Real-time status monitoring</li>
          <li>✅ Error handling aur retry mechanism</li>
        </ul>
      </div>
    </div>
  );
}
