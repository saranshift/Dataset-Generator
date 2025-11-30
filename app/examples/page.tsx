'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { ColumnConfig } from '@/types';

export default function ExamplesPage() {
  const [selectedExample, setSelectedExample] = useState<string | null>(null);

  const examples = [
    {
      name: 'User Registration Data',
      description: 'Perfect for testing user registration forms and authentication systems',
      columns: [
        { id: '1', name: 'User ID', type: 'sequence', options: { startValue: 1, step: 1 } },
        { id: '2', name: 'First Name', type: 'firstName' },
        { id: '3', name: 'Last Name', type: 'lastName' },
        { id: '4', name: 'Email', type: 'email' },
        { id: '5', name: 'Phone', type: 'phone' },
        { id: '6', name: 'Registration Date', type: 'date' },
      ],
    },
    {
      name: 'Product Catalog',
      description: 'E-commerce product data with pricing and inventory',
      columns: [
        { id: '1', name: 'Product ID', type: 'sequence', options: { startValue: 1000, step: 1 } },
        { id: '2', name: 'Product Name', type: 'lorem', options: { min: 2 } },
        { id: '3', name: 'Description', type: 'lorem', options: { min: 10 } },
        { id: '4', name: 'Price', type: 'number', options: { min: 5, max: 500, decimals: 2 } },
        { id: '5', name: 'Stock Quantity', type: 'integer', options: { min: 0, max: 1000 } },
        { id: '6', name: 'SKU', type: 'randomString', options: { min: 8 } },
        { id: '7', name: 'In Stock', type: 'boolean' },
      ],
    },
    {
      name: 'Transaction Log',
      description: 'Financial transaction records with timestamps',
      columns: [
        { id: '1', name: 'Transaction ID', type: 'uuid' },
        { id: '2', name: 'User ID', type: 'integer', options: { min: 1, max: 10000 } },
        { id: '3', name: 'Amount', type: 'number', options: { min: 1, max: 10000, decimals: 2 } },
        { id: '4', name: 'Transaction Date', type: 'datetime' },
        { id: '5', name: 'Status', type: 'customList', options: { customList: ['Completed', 'Pending', 'Failed', 'Refunded'] } },
      ],
    },
    {
      name: 'Employee Directory',
      description: 'HR employee records with contact and job information',
      columns: [
        { id: '1', name: 'Employee ID', type: 'sequence', options: { startValue: 10000, step: 1 } },
        { id: '2', name: 'Full Name', type: 'fullName' },
        { id: '3', name: 'Email', type: 'email' },
        { id: '4', name: 'Department', type: 'customList', options: { customList: ['Engineering', 'Sales', 'Marketing', 'HR', 'Finance'] } },
        { id: '5', name: 'Job Title', type: 'jobTitle' },
        { id: '6', name: 'Hire Date', type: 'date' },
        { id: '7', name: 'Salary', type: 'number', options: { min: 30000, max: 200000, decimals: 0 } },
      ],
    },
  ];

  const loadExample = (example: typeof examples[0]) => {
    const template = {
      name: example.name,
      columns: example.columns,
      recordCount: 100,
    };
    const templateJson = JSON.stringify(template, null, 2);
    const blob = new Blob([templateJson], { type: 'application/json' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${example.name.replace(/\s+/g, '-').toLowerCase()}.json`;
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
            <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-2">Examples</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Real-world dataset examples to get you started quickly
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {examples.map((example, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow"
              >
                <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">{example.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{example.description}</p>
                
                <div className="mb-4">
                  <button
                    onClick={() => setSelectedExample(selectedExample === example.name ? null : example.name)}
                    className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    {selectedExample === example.name ? 'Hide' : 'Show'} columns ({example.columns.length})
                  </button>
                  
                  {selectedExample === example.name && (
                    <div className="mt-3 p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
                      <ul className="space-y-2 text-sm">
                        {example.columns.map((col) => (
                          <li key={col.id} className="flex items-center gap-2">
                            <span className="font-medium text-gray-700 dark:text-gray-300">{col.name}:</span>
                            <span className="text-gray-600 dark:text-gray-400">{col.type}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => loadExample(example)}
                    className="flex-1 px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors text-sm font-medium"
                  >
                    Download Template
                  </button>
                  <Link
                    href="/"
                    className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors text-sm font-medium"
                  >
                    Use in Generator
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-blue-50 dark:bg-blue-900/20 p-6 rounded-xl border border-blue-200 dark:border-blue-800">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Need More Examples?</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Check out our <Link href="/templates" className="text-blue-600 dark:text-blue-400 hover:underline">templates page</Link> for more predefined configurations, or create your own custom dataset on the <Link href="/" className="text-blue-600 dark:text-blue-400 hover:underline">generator page</Link>.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}


