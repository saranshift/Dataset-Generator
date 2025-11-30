'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function HelpPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      <Header />
      
      <main className="flex-1">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-2">Help & Documentation</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Learn how to use the Dataset Generator effectively
            </p>
          </div>

          <div className="space-y-8">
            {/* Getting Started */}
            <section className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Getting Started</h2>
              <div className="space-y-4 text-gray-600 dark:text-gray-400">
                <p>
                  The Dataset Generator allows you to create custom datasets with various data types. Here's how to get started:
                </p>
                <ol className="list-decimal list-inside space-y-2 ml-4">
                  <li>Set the number of records you want to generate (5 to 10,000,000)</li>
                  <li>Add columns by clicking the "Add Column" button</li>
                  <li>Configure each column with a name and data type</li>
                  <li>Use "Generate Preview" to see sample data</li>
                  <li>Export your dataset as CSV or JSON</li>
                </ol>
              </div>
            </section>

            {/* Data Types */}
            <section className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Data Types</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Personal Information</h3>
                  <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                    <li>• First Name</li>
                    <li>• Last Name</li>
                    <li>• Full Name</li>
                    <li>• Email (matches names automatically)</li>
                    <li>• Phone</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Location</h3>
                  <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                    <li>• Address</li>
                    <li>• City</li>
                    <li>• Country</li>
                    <li>• Zip Code</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Numbers</h3>
                  <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                    <li>• Number (decimal)</li>
                    <li>• Integer</li>
                    <li>• Sequence (auto-increment)</li>
                    <li>• Boolean</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Dates & Text</h3>
                  <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                    <li>• Date</li>
                    <li>• Date & Time</li>
                    <li>• Lorem Text</li>
                    <li>• Random String</li>
                    <li>• UUID</li>
                    <li>• Custom List</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Advanced Options */}
            <section className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Advanced Options</h2>
              <div className="space-y-4 text-gray-600 dark:text-gray-400">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Number/Integer Options</h3>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Min/Max values</li>
                    <li>Decimal places (for numbers)</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Date Options</h3>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Start Date</li>
                    <li>End Date</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Sequence Options</h3>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Start Value</li>
                    <li>Step (increment amount)</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Custom List</h3>
                  <p className="text-sm">Enter values one per line. The generator will randomly pick from your list.</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Prefix & Suffix</h3>
                  <p className="text-sm">Add prefixes or suffixes to any column value (e.g., "ID-" or "-end").</p>
                </div>
              </div>
            </section>

            {/* Templates */}
            <section className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Templates</h2>
              <div className="space-y-4 text-gray-600 dark:text-gray-400">
                <p>
                  Save your column configurations as templates for reuse. You can:
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Save templates with the "Save Template" button</li>
                  <li>Load saved templates with "Load Template"</li>
                  <li>Browse predefined templates on the <Link href="/templates" className="text-blue-600 dark:text-blue-400 hover:underline">Templates page</Link></li>
                </ul>
              </div>
            </section>

            {/* Tips */}
            <section className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-xl border border-blue-200 dark:border-blue-800">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-4">💡 Tips</h2>
              <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                <li>• Use sequences for IDs - they automatically increment</li>
                <li>• Emails automatically match generated names for realistic data</li>
                <li>• For large datasets (1M+), generation may take a few moments</li>
                <li>• Preview shows up to 10 sample rows</li>
                <li>• CSV files are Excel-compatible</li>
                <li>• JSON files are ready for API use</li>
              </ul>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}


