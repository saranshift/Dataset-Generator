'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { DatasetTemplate } from '@/types';

export default function TemplatesPage() {
  const [savedTemplates, setSavedTemplates] = useState<DatasetTemplate[]>([]);

  useEffect(() => {
    // Load templates from localStorage
    const templates = localStorage.getItem('savedTemplates');
    if (templates) {
      try {
        setSavedTemplates(JSON.parse(templates));
      } catch (e) {
        console.error('Failed to load templates');
      }
    }
  }, []);

  const predefinedTemplates: DatasetTemplate[] = [
    {
      name: 'User Management',
      recordCount: 1000,
      columns: [
        { id: '1', name: 'User ID', type: 'sequence', options: { startValue: 1, step: 1 } },
        { id: '2', name: 'First Name', type: 'firstName' },
        { id: '3', name: 'Last Name', type: 'lastName' },
        { id: '4', name: 'Email', type: 'email' },
        { id: '5', name: 'Phone', type: 'phone' },
        { id: '6', name: 'Created Date', type: 'date' },
      ],
    },
    {
      name: 'E-commerce Products',
      recordCount: 500,
      columns: [
        { id: '1', name: 'Product ID', type: 'sequence', options: { startValue: 1000, step: 1 } },
        { id: '2', name: 'Product Name', type: 'lorem', options: { min: 3 } },
        { id: '3', name: 'Price', type: 'number', options: { min: 10, max: 1000, decimals: 2 } },
        { id: '4', name: 'SKU', type: 'randomString', options: { min: 8 } },
        { id: '5', name: 'In Stock', type: 'boolean' },
        { id: '6', name: 'Category', type: 'customList', options: { customList: ['Electronics', 'Clothing', 'Books', 'Home', 'Sports'] } },
      ],
    },
    {
      name: 'Customer Addresses',
      recordCount: 2000,
      columns: [
        { id: '1', name: 'Address ID', type: 'sequence', options: { startValue: 1, step: 1 } },
        { id: '2', name: 'Street Address', type: 'address' },
        { id: '3', name: 'City', type: 'city' },
        { id: '4', name: 'State', type: 'customList', options: { customList: ['CA', 'NY', 'TX', 'FL', 'IL'] } },
        { id: '5', name: 'Zip Code', type: 'zipCode' },
        { id: '6', name: 'Country', type: 'country' },
      ],
    },
    {
      name: 'Employee Records',
      recordCount: 500,
      columns: [
        { id: '1', name: 'Employee ID', type: 'sequence', options: { startValue: 10000, step: 1 } },
        { id: '2', name: 'Full Name', type: 'fullName' },
        { id: '3', name: 'Email', type: 'email' },
        { id: '4', name: 'Job Title', type: 'jobTitle' },
        { id: '5', name: 'Company', type: 'company' },
        { id: '6', name: 'Hire Date', type: 'date' },
        { id: '7', name: 'Salary', type: 'number', options: { min: 30000, max: 150000, decimals: 0 } },
      ],
    },
    {
      name: 'Event Logs',
      recordCount: 10000,
      columns: [
        { id: '1', name: 'Log ID', type: 'sequence', options: { startValue: 1, step: 1 } },
        { id: '2', name: 'Event Type', type: 'customList', options: { customList: ['Login', 'Logout', 'Purchase', 'View', 'Click'] } },
        { id: '3', name: 'Timestamp', type: 'datetime' },
        { id: '4', name: 'User ID', type: 'integer', options: { min: 1, max: 1000 } },
        { id: '5', name: 'Session ID', type: 'uuid' },
      ],
    },
  ];

  const loadTemplate = (template: DatasetTemplate) => {
    const templateJson = JSON.stringify(template, null, 2);
    const blob = new Blob([templateJson], { type: 'application/json' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${template.name.replace(/\s+/g, '-').toLowerCase()}.json`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      <Header />
      
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-2">Templates</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Browse predefined templates or use your saved configurations
            </p>
          </div>

          {/* Predefined Templates */}
          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-6">Predefined Templates</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {predefinedTemplates.map((template, idx) => (
                <div
                  key={idx}
                  className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow"
                >
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">{template.name}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    {template.columns.length} columns • {template.recordCount.toLocaleString()} records
                  </p>
                  <div className="mb-4">
                    <p className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-2">Columns:</p>
                    <div className="flex flex-wrap gap-2">
                      {template.columns.slice(0, 4).map((col) => (
                        <span
                          key={col.id}
                          className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-xs text-gray-600 dark:text-gray-300 rounded"
                        >
                          {col.name}
                        </span>
                      ))}
                      {template.columns.length > 4 && (
                        <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-xs text-gray-600 dark:text-gray-300 rounded">
                          +{template.columns.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => loadTemplate(template)}
                    className="w-full px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors text-sm font-medium"
                  >
                    Download Template
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Saved Templates */}
          {savedTemplates.length > 0 && (
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-6">Your Saved Templates</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {savedTemplates.map((template, idx) => (
                  <div
                    key={idx}
                    className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700"
                  >
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">{template.name}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                      {template.columns.length} columns • {template.recordCount.toLocaleString()} records
                    </p>
                    <button
                      onClick={() => loadTemplate(template)}
                      className="w-full px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors text-sm font-medium"
                    >
                      Download Template
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {savedTemplates.length === 0 && (
            <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
              <p className="text-gray-500 dark:text-gray-400">
                No saved templates yet. Create and save templates from the{' '}
                <Link href="/" className="text-blue-600 dark:text-blue-400 hover:underline">
                  generator page
                </Link>
                .
              </p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}


