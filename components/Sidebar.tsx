'use client';

import { useState, useEffect } from 'react';

interface SidebarProps {
  columns: any[];
  recordCount: number;
  onQuickAction: (action: string) => void;
  onClose?: () => void;
}

export default function Sidebar({ columns, recordCount, onQuickAction, onClose }: SidebarProps) {
  const [stats, setStats] = useState({ totalGenerated: 0, templatesSaved: 0 });

  useEffect(() => {
    // Load stats from localStorage
    const savedStats = localStorage.getItem('datasetGeneratorStats');
    if (savedStats) {
      setStats(JSON.parse(savedStats));
    }
  }, []);

  const quickTemplates = [
    { name: 'User Data', icon: '👥', description: 'Name, Email, Phone' },
    { name: 'E-commerce', icon: '🛒', description: 'Product, Price, SKU' },
    { name: 'Location', icon: '📍', description: 'Address, City, Country' },
    { name: 'Dates', icon: '📅', description: 'Dates and Timestamps' },
  ];

  return (
    <aside className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 p-6 space-y-6 overflow-y-auto h-full">
      {/* Close button for mobile */}
      {onClose && (
        <div className="flex justify-end mb-4 lg:hidden">
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            aria-label="Close sidebar"
          >
            <svg className="w-5 h-5 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}
      
      {/* Stats */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3">Statistics</h3>
        <div className="space-y-2">
          <div className="p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
            <div className="text-xs text-gray-500 dark:text-gray-400">Current Configuration</div>
            <div className="text-lg font-semibold text-gray-900 dark:text-gray-100">{columns.length}</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Columns</div>
          </div>
          <div className="p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
            <div className="text-xs text-gray-500 dark:text-gray-400">Records to Generate</div>
            <div className="text-lg font-semibold text-gray-900 dark:text-gray-100">{recordCount.toLocaleString()}</div>
          </div>
        </div>
      </div>

      {/* Quick Templates */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3">Quick Templates</h3>
        <div className="space-y-2">
          {quickTemplates.map((template) => (
            <button
              key={template.name}
              onClick={() => onQuickAction(template.name)}
              className="w-full p-3 text-left bg-gray-50 dark:bg-gray-900 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors group"
            >
              <div className="flex items-center gap-2">
                <span className="text-xl">{template.icon}</span>
                <div className="flex-1">
                  <div className="text-sm font-medium text-gray-900 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                    {template.name}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">{template.description}</div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Help Section */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3">Quick Help</h3>
        <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
          <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <div className="font-medium text-blue-900 dark:text-blue-100 mb-1">💡 Tip</div>
            <div className="text-xs text-blue-700 dark:text-blue-300">
              Use sequences for IDs, custom lists for specific values, and prefixes/suffixes for formatting.
            </div>
          </div>
          <div className="p-2 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <div className="font-medium text-green-900 dark:text-green-100 mb-1">⚡ Performance</div>
            <div className="text-xs text-green-700 dark:text-green-300">
              Large datasets (1M+) may take a few moments to generate. Be patient!
            </div>
          </div>
        </div>
      </div>

      {/* Export Formats */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3">Export Formats</h3>
        <div className="space-y-2">
          <div className="flex items-center gap-2 p-2 bg-gray-50 dark:bg-gray-900 rounded">
            <span className="text-green-600 dark:text-green-400">📄</span>
            <span className="text-sm text-gray-700 dark:text-gray-300">CSV</span>
            <span className="text-xs text-gray-500 dark:text-gray-400 ml-auto">Excel compatible</span>
          </div>
          <div className="flex items-center gap-2 p-2 bg-gray-50 dark:bg-gray-900 rounded">
            <span className="text-purple-600 dark:text-purple-400">📋</span>
            <span className="text-sm text-gray-700 dark:text-gray-300">JSON</span>
            <span className="text-xs text-gray-500 dark:text-gray-400 ml-auto">API ready</span>
          </div>
        </div>
      </div>
    </aside>
  );
}

