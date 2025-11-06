
import React from 'react';
import { SUBJECTS, GRADES } from '../constants';

interface FilterPanelProps {
  onFilterChange: (type: 'subject' | 'grade', value: string) => void;
}

const FilterPanel: React.FC<FilterPanelProps> = ({ onFilterChange }) => {
  return (
    <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
      <div className="w-full sm:w-1/2">
        <label htmlFor="subject-filter" className="block text-sm font-medium text-gray-700 mb-1">学科</label>
        <select
          id="subject-filter"
          onChange={(e) => onFilterChange('subject', e.target.value)}
          className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
        >
          <option value="">所有学科</option>
          {SUBJECTS.map(subject => <option key={subject} value={subject}>{subject}</option>)}
        </select>
      </div>
      <div className="w-full sm:w-1/2">
        <label htmlFor="grade-filter" className="block text-sm font-medium text-gray-700 mb-1">年级</label>
        <select
          id="grade-filter"
          onChange={(e) => onFilterChange('grade', e.target.value)}
          className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
        >
          <option value="">所有年级</option>
          {GRADES.map(grade => <option key={grade} value={grade}>{grade}</option>)}
        </select>
      </div>
    </div>
  );
};

export default FilterPanel;
