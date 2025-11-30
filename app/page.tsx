'use client';

import { useState, useEffect } from 'react';
import { ColumnConfig, DatasetTemplate } from '@/types';
import ColumnEditor from '@/components/ColumnEditor';
import DataPreview from '@/components/DataPreview';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Sidebar from '@/components/Sidebar';
import StatsCard from '@/components/StatsCard';
import BottomActionBar from '@/components/BottomActionBar';

export default function Home() {
  const [columns, setColumns] = useState<ColumnConfig[]>([
    { id: '1', name: 'ID', type: 'sequence', options: { startValue: 1, step: 1 } },
    { id: '2', name: 'Name', type: 'fullName' },
    { id: '3', name: 'Email', type: 'email' },
  ]);
  const [recordCount, setRecordCount] = useState(100);
  const [previewData, setPreviewData] = useState<any[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isPreviewing, setIsPreviewing] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);

  // Quick templates
  const quickTemplates: Record<string, ColumnConfig[]> = {
    'User Data': [
      { id: '1', name: 'ID', type: 'sequence', options: { startValue: 1, step: 1 } },
      { id: '2', name: 'First Name', type: 'firstName' },
      { id: '3', name: 'Last Name', type: 'lastName' },
      { id: '4', name: 'Email', type: 'email' },
      { id: '5', name: 'Phone', type: 'phone' },
    ],
    'E-commerce': [
      { id: '1', name: 'Product ID', type: 'sequence', options: { startValue: 1000, step: 1 } },
      { id: '2', name: 'Product Name', type: 'lorem', options: { min: 3 } },
      { id: '3', name: 'Price', type: 'number', options: { min: 10, max: 1000, decimals: 2 } },
      { id: '4', name: 'SKU', type: 'randomString', options: { min: 8 } },
      { id: '5', name: 'In Stock', type: 'boolean' },
    ],
    'Location': [
      { id: '1', name: 'Address', type: 'address' },
      { id: '2', name: 'City', type: 'city' },
      { id: '3', name: 'Country', type: 'country' },
      { id: '4', name: 'Zip Code', type: 'zipCode' },
    ],
    'Dates': [
      { id: '1', name: 'ID', type: 'sequence', options: { startValue: 1, step: 1 } },
      { id: '2', name: 'Created Date', type: 'date' },
      { id: '3', name: 'Created DateTime', type: 'datetime' },
      { id: '4', name: 'Updated DateTime', type: 'datetime' },
    ],
  };

  const handleQuickAction = (templateName: string) => {
    if (quickTemplates[templateName]) {
      setColumns(quickTemplates[templateName].map((col, idx) => ({ ...col, id: Date.now().toString() + idx })));
    }
  };

  const addColumn = () => {
    const newColumn: ColumnConfig = {
      id: Date.now().toString(),
      name: `Column ${columns.length + 1}`,
      type: 'fullName',
    };
    setColumns([...columns, newColumn]);
  };

  const updateColumn = (id: string, updated: ColumnConfig) => {
    setColumns(columns.map(col => col.id === id ? updated : col));
  };

  const deleteColumn = (id: string) => {
    setColumns(columns.filter(col => col.id !== id));
  };

  const generatePreview = async () => {
    if (columns.length === 0) return;
    
    setIsPreviewing(true);
    try {
      const response = await fetch('/api/preview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ columns, count: 10 }),
      });
      
      if (!response.ok) throw new Error('Failed to generate preview');
      const data = await response.json();
      setPreviewData(data);
    } catch (error) {
      console.error('Preview error:', error);
      alert('Failed to generate preview');
    } finally {
      setIsPreviewing(false);
    }
  };

  const generateDataset = async (format: 'csv' | 'json') => {
    if (columns.length === 0) {
      alert('Please add at least one column');
      return;
    }

    if (recordCount < 5 || recordCount > 10000000) {
      alert('Record count must be between 5 and 10,000,000');
      return;
    }

    setIsGenerating(true);
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ columns, recordCount, format }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to generate dataset');
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `dataset.${format}`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

      // Update stats
      const stats = JSON.parse(localStorage.getItem('datasetGeneratorStats') || '{"totalGenerated": 0}');
      stats.totalGenerated += recordCount;
      localStorage.setItem('datasetGeneratorStats', JSON.stringify(stats));
    } catch (error: any) {
      console.error('Generation error:', error);
      alert(error.message || 'Failed to generate dataset');
    } finally {
      setIsGenerating(false);
    }
  };

  const saveTemplate = () => {
    const template: DatasetTemplate = {
      name: `Template ${new Date().toLocaleString()}`,
      columns,
      recordCount,
    };
    
    const blob = new Blob([JSON.stringify(template, null, 2)], { type: 'application/json' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'template.json';
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);

    // Update stats
    const stats = JSON.parse(localStorage.getItem('datasetGeneratorStats') || '{"templatesSaved": 0}');
    stats.templatesSaved = (stats.templatesSaved || 0) + 1;
    localStorage.setItem('datasetGeneratorStats', JSON.stringify(stats));
  };

  const loadTemplate = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const template: DatasetTemplate = JSON.parse(e.target?.result as string);
        setColumns(template.columns.map((col, idx) => ({ ...col, id: col.id || idx.toString() })));
        if (template.recordCount) setRecordCount(template.recordCount);
      } catch (error) {
        alert('Failed to load template. Invalid file format.');
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors duration-200">
      <Header onMenuToggle={() => setShowSidebar(!showSidebar)} />
      
      <div className="flex flex-1 overflow-hidden relative">
        {/* Sidebar - Mobile Overlay */}
        {showSidebar && (
          <div className="lg:hidden fixed inset-0 z-30 bg-black bg-opacity-50" onClick={() => setShowSidebar(false)} />
        )}
        
        {/* Sidebar */}
        <div className={`${showSidebar ? 'fixed' : 'hidden'} lg:block lg:relative z-40 h-full`}>
          <Sidebar 
            columns={columns} 
            recordCount={recordCount}
            onQuickAction={handleQuickAction}
            onClose={() => setShowSidebar(false)}
          />
        </div>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Hero Section */}
            <div id="generator" className="mb-8 scroll-mt-20">
              <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                Dataset Generator
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Create custom datasets with various data types. Perfect for testing, development, and data analysis.
              </p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <StatsCard 
                title="Columns Configured"
                value={columns.length}
                icon="📊"
                description="Active columns in your dataset"
              />
              <StatsCard 
                title="Records to Generate"
                value={recordCount.toLocaleString()}
                icon="📈"
                description="Total records in output"
              />
              <StatsCard 
                title="Data Types Available"
                value="22+"
                icon="🎯"
                description="Different column types"
              />
            </div>

            <div className="space-y-6 pb-24">
              {/* Configuration Section */}
              <div className="space-y-6">
                {/* Record Count */}
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                    Number of Records
                  </label>
                  <div className="space-y-2">
                    <input
                      type="number"
                      min="5"
                      max="10000000"
                      value={recordCount}
                      onChange={(e) => setRecordCount(parseInt(e.target.value) || 5)}
                      className="w-full px-4 py-2.5 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 text-gray-900 dark:text-gray-200"
                    />
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {recordCount.toLocaleString()} records will be generated
                    </p>
                  </div>
                </div>

                {/* Columns */}
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">Columns</h2>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                        Configure your dataset columns
                      </p>
                    </div>
                    <button
                      onClick={addColumn}
                      className="px-5 py-2.5 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors font-medium shadow-sm flex items-center gap-2"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                      Add Column
                    </button>
                  </div>

                  <div className="space-y-4">
                    {columns.length === 0 ? (
                      <div className="text-center py-12 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl">
                        <svg className="w-12 h-12 mx-auto mb-3 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        <p className="text-gray-500 dark:text-gray-400">No columns yet. Add your first column to get started!</p>
                      </div>
                    ) : (
                      columns.map((column, index) => (
                        <ColumnEditor
                          key={column.id}
                          column={column}
                          onUpdate={(updated) => updateColumn(column.id, updated)}
                          onDelete={() => deleteColumn(column.id)}
                          index={index}
                        />
                      ))
                    )}
                  </div>
                </div>

                {/* Preview Section */}
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">Preview</h2>
                    <button
                      onClick={generatePreview}
                      disabled={isPreviewing || columns.length === 0}
                      className="px-4 py-2 bg-gray-600 dark:bg-gray-700 text-white rounded-lg hover:bg-gray-700 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm font-medium"
                    >
                      {isPreviewing ? 'Generating...' : 'Generate Preview'}
                    </button>
                  </div>
                  <DataPreview data={previewData} columns={columns} />
                  {previewData.length > 0 && (
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                      Showing {previewData.length} sample rows (preview shows up to 10 rows)
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Fixed Bottom Action Bar */}
      <BottomActionBar
        isGenerating={isGenerating}
        columnsLength={columns.length}
        onExportCSV={() => generateDataset('csv')}
        onExportJSON={() => generateDataset('json')}
        onSaveTemplate={saveTemplate}
        onLoadTemplate={loadTemplate}
      />

      <Footer />
    </div>
  );
}
