'use client';

import { useState } from 'react';
import { ColumnConfig } from '@/types';
import TypeSelector from './TypeSelector';

interface ColumnEditorProps {
  column: ColumnConfig;
  onUpdate: (column: ColumnConfig) => void;
  onDelete: () => void;
  index: number;
}

export default function ColumnEditor({ column, onUpdate, onDelete, index }: ColumnEditorProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleChange = (field: keyof ColumnConfig, value: any) => {
    onUpdate({ ...column, [field]: value });
  };

  const handleOptionChange = (key: string, value: any) => {
    onUpdate({
      ...column,
      options: { ...column.options, [key]: value },
    });
  };

  const needsOptions = ['number', 'integer', 'date', 'datetime', 'lorem', 'randomString', 'customList', 'sequence'].includes(column.type);
  const needsCustomList = column.type === 'customList';

  return (
    <div className="group bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-5 shadow-sm hover:shadow-md transition-all duration-200">
      {/* Header */}
      <div className="flex items-start gap-4">
        {/* Drag Handle / Index */}
        <div className="flex flex-col items-center pt-2">
          <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-sm font-medium text-gray-500 dark:text-gray-400">
            {index + 1}
          </div>
          <div className="mt-1 flex flex-col gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-600"></div>
            <div className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-600"></div>
            <div className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-600"></div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 space-y-4">
          {/* Column Name and Type */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Column Name
              </label>
              <input
                type="text"
                value={column.name}
                onChange={(e) => handleChange('name', e.target.value)}
                placeholder="Enter column name"
                className="w-full px-4 py-2.5 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 text-gray-900 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Data Type
              </label>
              <TypeSelector
                value={column.type}
                onChange={(type) => handleChange('type', type)}
              />
            </div>
          </div>

          {/* Options Toggle */}
          {needsOptions && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
            >
              <svg
                className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
              {isExpanded ? 'Hide' : 'Show'} Advanced Options
            </button>
          )}

          {/* Expanded Options */}
          {isExpanded && needsOptions && (
            <div className="pt-4 border-t border-gray-200 dark:border-gray-700 space-y-4 animate-in slide-in-from-top-2">
              {['number', 'integer'].includes(column.type) && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Minimum Value
                      </label>
                      <input
                        type="number"
                        value={column.options?.min ?? ''}
                        onChange={(e) => handleOptionChange('min', e.target.value ? parseFloat(e.target.value) : undefined)}
                        className="w-full px-4 py-2.5 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-gray-200"
                        placeholder="0"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Maximum Value
                      </label>
                      <input
                        type="number"
                        value={column.options?.max ?? ''}
                        onChange={(e) => handleOptionChange('max', e.target.value ? parseFloat(e.target.value) : undefined)}
                        className="w-full px-4 py-2.5 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-gray-200"
                        placeholder="100"
                      />
                    </div>
                  </div>
                  {column.type === 'number' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Decimal Places
                      </label>
                      <input
                        type="number"
                        min="0"
                        max="10"
                        value={column.options?.decimals ?? 2}
                        onChange={(e) => handleOptionChange('decimals', parseInt(e.target.value) || 2)}
                        className="w-full px-4 py-2.5 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-gray-200"
                      />
                    </div>
                  )}
                </>
              )}

              {['date', 'datetime'].includes(column.type) && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Start Date
                    </label>
                    <input
                      type="date"
                      value={column.options?.min ?? ''}
                      onChange={(e) => handleOptionChange('min', e.target.value)}
                      className="w-full px-4 py-2.5 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-gray-200"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      End Date
                    </label>
                    <input
                      type="date"
                      value={column.options?.max ?? ''}
                      onChange={(e) => handleOptionChange('max', e.target.value)}
                      className="w-full px-4 py-2.5 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-gray-200"
                    />
                  </div>
                </div>
              )}

              {column.type === 'lorem' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Word Count
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={column.options?.min ?? 10}
                    onChange={(e) => handleOptionChange('min', parseInt(e.target.value) || 10)}
                    className="w-full px-4 py-2.5 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-gray-200"
                  />
                </div>
              )}

              {column.type === 'randomString' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    String Length
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={column.options?.min ?? 10}
                    onChange={(e) => handleOptionChange('min', parseInt(e.target.value) || 10)}
                    className="w-full px-4 py-2.5 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-gray-200"
                  />
                </div>
              )}

              {column.type === 'sequence' && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Start Value
                    </label>
                    <input
                      type="number"
                      value={column.options?.startValue ?? 1}
                      onChange={(e) => handleOptionChange('startValue', parseInt(e.target.value) || 1)}
                      className="w-full px-4 py-2.5 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-gray-200"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Step
                    </label>
                    <input
                      type="number"
                      value={column.options?.step ?? 1}
                      onChange={(e) => handleOptionChange('step', parseInt(e.target.value) || 1)}
                      className="w-full px-4 py-2.5 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-gray-200"
                    />
                  </div>
                </div>
              )}

              {needsCustomList && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Custom Values (one per line)
                  </label>
                  <textarea
                    value={column.options?.customList?.join('\n') ?? ''}
                    onChange={(e) => handleOptionChange('customList', e.target.value.split('\n').filter(v => v.trim()))}
                    placeholder="Value 1&#10;Value 2&#10;Value 3"
                    rows={4}
                    className="w-full px-4 py-2.5 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-500"
                  />
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Prefix (optional)
                  </label>
                  <input
                    type="text"
                    value={column.options?.prefix ?? ''}
                    onChange={(e) => handleOptionChange('prefix', e.target.value || undefined)}
                    placeholder="e.g., 'ID-'"
                    className="w-full px-4 py-2.5 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-gray-200"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Suffix (optional)
                  </label>
                  <input
                    type="text"
                    value={column.options?.suffix ?? ''}
                    onChange={(e) => handleOptionChange('suffix', e.target.value || undefined)}
                    placeholder="e.g., '-end'"
                    className="w-full px-4 py-2.5 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-gray-200"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Delete Button */}
        <button
          onClick={onDelete}
          className="p-2 text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
          title="Delete column"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  );
}
