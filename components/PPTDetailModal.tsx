
import React from 'react';
import { PPTResource } from '../types';
import Tag from './Tag';

interface PPTDetailModalProps {
  ppt: PPTResource | null;
  onClose: () => void;
}

const PPTDetailModal: React.FC<PPTDetailModalProps> = ({ ppt, onClose }) => {
  if (!ppt) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4" onClick={onClose}>
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-full overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="p-4 sm:p-6 border-b flex justify-between items-center">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800">{ppt.title}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>
        <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="w-full">
            <img src={ppt.thumbnailUrl.replace('400/300', '800/600')} alt={ppt.title} className="w-full h-auto object-cover rounded-md shadow-md" />
          </div>
          <div className="flex flex-col space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-800">课件信息</h3>
              <div className="mt-2 text-sm text-gray-600 space-y-1">
                <p><strong>教师:</strong> {ppt.teacher}</p>
                <p><strong>学科:</strong> {ppt.subject}</p>
                <p><strong>年级:</strong> {ppt.grade}</p>
                <p><strong>上传日期:</strong> {ppt.uploadDate}</p>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800">AI摘要</h3>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">{ppt.summary}</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800">关键词</h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {ppt.keywords.map(keyword => <Tag key={keyword} text={keyword} />)}
              </div>
            </div>
          </div>
        </div>
        <div className="p-4 sm:p-6 bg-gray-50 text-right">
          <a
            href={ppt.fileUrl}
            download
            className="inline-flex items-center justify-center py-2 px-6 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <svg className="-ml-1 mr-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
            下载课件
          </a>
        </div>
      </div>
    </div>
  );
};

export default PPTDetailModal;
