
import React, { useState, useMemo, useCallback } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import FilterPanel from './components/FilterPanel';
import PPTCard from './components/PPTCard';
import UploadModal from './components/UploadModal';
import PPTDetailModal from './components/PPTDetailModal';
import { PPTResource } from './types';
import { INITIAL_PPT_RESOURCES } from './constants';

const App: React.FC = () => {
  const [pptResources, setPptResources] = useState<PPTResource[]>(INITIAL_PPT_RESOURCES);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<{ subject: string; grade: string }>({ subject: '', grade: '' });
  const [isUploadModalOpen, setUploadModalOpen] = useState(false);
  const [selectedPPT, setSelectedPPT] = useState<PPTResource | null>(null);

  const handleFilterChange = useCallback((type: 'subject' | 'grade', value: string) => {
    setFilters(prev => ({ ...prev, [type]: value }));
  }, []);

  const handleUpload = async (newPPTData: Omit<PPTResource, 'id' | 'thumbnailUrl' | 'fileUrl'>) => {
    const newPPT: PPTResource = {
      ...newPPTData,
      id: (pptResources.length + 1).toString(),
      thumbnailUrl: `https://picsum.photos/seed/${Math.random()}/400/300`,
      fileUrl: '#', // Placeholder URL
    };
    setPptResources(prev => [newPPT, ...prev]);
  };

  const filteredResources = useMemo(() => {
    return pptResources.filter(ppt => {
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch =
        ppt.title.toLowerCase().includes(searchLower) ||
        ppt.summary.toLowerCase().includes(searchLower) ||
        ppt.keywords.some(k => k.toLowerCase().includes(searchLower)) ||
        ppt.teacher.toLowerCase().includes(searchLower);

      const matchesSubject = filters.subject ? ppt.subject === filters.subject : true;
      const matchesGrade = filters.grade ? ppt.grade === filters.grade : true;

      return matchesSearch && matchesSubject && matchesGrade;
    });
  }, [pptResources, searchQuery, filters]);
  
  const handleViewDetails = (ppt: PPTResource) => {
    setSelectedPPT(ppt);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Header />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex-grow">
              <SearchBar onSearch={setSearchQuery} />
            </div>
            <div className="md:w-auto">
                <button 
                  onClick={() => setUploadModalOpen(true)}
                  className="w-full md:w-auto flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition duration-150 ease-in-out"
                >
                  <svg className="-ml-1 mr-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                  </svg>
                  上传课件
                </button>
            </div>
          </div>
          <div className="mt-6">
            <FilterPanel onFilterChange={handleFilterChange} />
          </div>
        </div>

        <div className="mt-8">
          {filteredResources.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredResources.map(ppt => (
                <PPTCard key={ppt.id} ppt={ppt} onView={handleViewDetails} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 13h6m-3-3v6m-9 1V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
              </svg>
              <h3 className="mt-2 text-sm font-medium text-gray-900">未找到课件</h3>
              <p className="mt-1 text-sm text-gray-500">尝试调整您的搜索或筛选条件。</p>
            </div>
          )}
        </div>
      </main>

      <UploadModal
        isOpen={isUploadModalOpen}
        onClose={() => setUploadModalOpen(false)}
        onUpload={handleUpload}
      />
      
      <PPTDetailModal 
        ppt={selectedPPT}
        onClose={() => setSelectedPPT(null)}
      />
    </div>
  );
};

export default App;
