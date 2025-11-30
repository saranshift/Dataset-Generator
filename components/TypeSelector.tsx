'use client';

import { useState, useRef, useEffect } from 'react';
import { ColumnType } from '@/types';

interface TypeOption {
  value: ColumnType;
  label: string;
  description: string;
  icon: string;
  category: string;
}

const TYPE_OPTIONS: TypeOption[] = [
  // Personal Information
  { value: 'firstName', label: 'First Name', description: 'Random first names', icon: '👤', category: 'Personal' },
  { value: 'lastName', label: 'Last Name', description: 'Random last names', icon: '👤', category: 'Personal' },
  { value: 'fullName', label: 'Full Name', description: 'Random full names', icon: '👥', category: 'Personal' },
  { value: 'email', label: 'Email', description: 'Random email addresses', icon: '📧', category: 'Contact' },
  { value: 'phone', label: 'Phone', description: 'Random phone numbers', icon: '📞', category: 'Contact' },
  
  // Dates & Time
  { value: 'date', label: 'Date', description: 'Random dates', icon: '📅', category: 'Date & Time' },
  { value: 'datetime', label: 'Date & Time', description: 'Random date-time values', icon: '🕐', category: 'Date & Time' },
  
  // Numbers
  { value: 'number', label: 'Number', description: 'Random decimal numbers', icon: '🔢', category: 'Numbers' },
  { value: 'integer', label: 'Integer', description: 'Random whole numbers', icon: '🔢', category: 'Numbers' },
  { value: 'sequence', label: 'Sequence', description: 'Sequential numbers', icon: '🔢', category: 'Numbers' },
  { value: 'boolean', label: 'Boolean', description: 'True/False values', icon: '✓', category: 'Numbers' },
  
  // Location
  { value: 'address', label: 'Address', description: 'Street addresses', icon: '📍', category: 'Location' },
  { value: 'city', label: 'City', description: 'City names', icon: '🏙️', category: 'Location' },
  { value: 'country', label: 'Country', description: 'Country names', icon: '🌍', category: 'Location' },
  { value: 'zipCode', label: 'Zip Code', description: 'Postal codes', icon: '📮', category: 'Location' },
  
  // Business
  { value: 'company', label: 'Company', description: 'Company names', icon: '🏢', category: 'Business' },
  { value: 'jobTitle', label: 'Job Title', description: 'Job titles', icon: '💼', category: 'Business' },
  
  // Text & Data
  { value: 'lorem', label: 'Lorem Text', description: 'Random text', icon: '📝', category: 'Text' },
  { value: 'randomString', label: 'Random String', description: 'Random alphanumeric strings', icon: '🔤', category: 'Text' },
  { value: 'uuid', label: 'UUID', description: 'Unique identifiers', icon: '🆔', category: 'Text' },
  { value: 'url', label: 'URL', description: 'Random URLs', icon: '🔗', category: 'Text' },
  { value: 'customList', label: 'Custom List', description: 'Pick from custom values', icon: '📋', category: 'Text' },
  
  // Education
  { value: 'schoolName', label: 'School Name', description: 'Elementary/High school names', icon: '🏫', category: 'Education' },
  { value: 'collegeName', label: 'College Name', description: 'College names', icon: '🎓', category: 'Education' },
  { value: 'universityName', label: 'University Name', description: 'University names', icon: '🎓', category: 'Education' },
  { value: 'courseName', label: 'Course Name', description: 'Academic course names', icon: '📚', category: 'Education' },
  { value: 'subject', label: 'Subject', description: 'Academic subjects', icon: '📖', category: 'Education' },
  { value: 'grade', label: 'Grade', description: 'Letter grades (A-F)', icon: '⭐', category: 'Education' },
  { value: 'gradePercentage', label: 'Grade %', description: 'Percentage grades (0-100)', icon: '📊', category: 'Education' },
  { value: 'gpa', label: 'GPA', description: 'Grade point average (0.0-4.0)', icon: '📈', category: 'Education' },
  { value: 'degreeType', label: 'Degree Type', description: 'Degree types (Bachelors, Masters, etc.)', icon: '🎓', category: 'Education' },
  { value: 'major', label: 'Major', description: 'Academic majors', icon: '📘', category: 'Education' },
  { value: 'graduationYear', label: 'Graduation Year', description: 'Graduation years', icon: '📅', category: 'Education' },
  { value: 'semester', label: 'Semester', description: 'Academic semesters', icon: '📆', category: 'Education' },
  { value: 'academicYear', label: 'Academic Year', description: 'Academic years (2020-2021, etc.)', icon: '📅', category: 'Education' },
];

interface TypeSelectorProps {
  value: ColumnType;
  onChange: (type: ColumnType) => void;
}

export default function TypeSelector({ value, onChange }: TypeSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchTerm('');
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const selectedType = TYPE_OPTIONS.find(opt => opt.value === value);
  const filteredOptions = TYPE_OPTIONS.filter(opt =>
    opt.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
    opt.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    opt.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const groupedOptions = filteredOptions.reduce((acc, opt) => {
    if (!acc[opt.category]) acc[opt.category] = [];
    acc[opt.category].push(opt);
    return acc;
  }, {} as Record<string, TypeOption[]>);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-2.5 text-left bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg hover:border-blue-500 dark:hover:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-colors flex items-center justify-between"
      >
        <div className="flex items-center gap-2">
          <span className="text-lg">{selectedType?.icon}</span>
          <span className="font-medium dark:text-gray-200">{selectedType?.label}</span>
        </div>
        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute z-50 w-full mt-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-xl max-h-96 overflow-hidden flex flex-col">
          <div className="p-3 border-b border-gray-200 dark:border-gray-700">
            <input
              type="text"
              placeholder="Search types..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-gray-200"
              autoFocus
            />
          </div>
          <div className="overflow-y-auto">
            {Object.entries(groupedOptions).map(([category, options]) => (
              <div key={category}>
                <div className="px-4 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase bg-gray-50 dark:bg-gray-900">
                  {category}
                </div>
                {options.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => {
                      onChange(option.value);
                      setIsOpen(false);
                      setSearchTerm('');
                    }}
                    className={`w-full px-4 py-3 text-left hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors flex items-start gap-3 ${
                      value === option.value ? 'bg-blue-50 dark:bg-blue-900/30' : ''
                    }`}
                  >
                    <span className="text-xl mt-0.5">{option.icon}</span>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900 dark:text-gray-200">{option.label}</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">{option.description}</div>
                    </div>
                    {value === option.value && (
                      <svg className="w-5 h-5 text-blue-500 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

