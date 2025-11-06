
import React from 'react';
import { PPTResource } from '../types';
import Tag from './Tag';

interface PPTCardProps {
  ppt: PPTResource;
  onView: (ppt: PPTResource) => void;
}

const PPTCard: React.FC<PPTCardProps> = ({ ppt, onView }) => {
  return (
    <div 
      className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 flex flex-col cursor-pointer"
      onClick={() => onView(ppt)}
    >
      <img className="h-48 w-full object-cover" src={ppt.thumbnailUrl} alt={ppt.title} />
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex-grow">
          <div className="flex items-baseline space-x-2">
            <p className="text-sm text-blue-600 font-semibold uppercase tracking-wide">{ppt.subject}</p>
            <p className="text-sm text-gray-500">{ppt.grade}</p>
          </div>
          <h3 className="mt-2 text-xl font-semibold text-gray-900 leading-tight truncate">{ppt.title}</h3>
          <p className="mt-2 text-gray-600 text-sm flex-grow">{ppt.summary}</p>
        </div>
        <div className="mt-4">
          <div className="flex-wrap">
            {ppt.keywords.slice(0, 3).map(keyword => <Tag key={keyword} text={keyword} />)}
          </div>
        </div>
      </div>
      <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-between items-center text-sm text-gray-600">
        <span>{ppt.teacher}</span>
        <span>{ppt.uploadDate}</span>
      </div>
    </div>
  );
};

export default PPTCard;
