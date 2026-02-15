import React, { useState } from 'react';
import { Download, CheckSquare, Square } from 'lucide-react';
import { useBannerStore } from '@/stores/useBannerStore';
import { GeneratedBanner, isBannerModified } from '@/types';
import { SNS_SECTIONS } from '@/lib/constants';
import MatrixCell from './MatrixCell';
import PreviewModal from './PreviewModal';
import ExportProgress from './ExportProgress';
import { exportSelectedBanners } from '@/lib/exportManager';

const MatrixGrid: React.FC = () => {
  const {
    generatedBanners,
    selectedCount,
    toggleBannerSelection,
    selectAll,
    deselectAll,
    updateBannerImageOffset,
  } = useBannerStore();

  const [previewBanner, setPreviewBanner] = useState<GeneratedBanner | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState({ current: 0, total: 0 });
  const [exportComplete, setExportComplete] = useState(false);

  const groupedBanners = generatedBanners.reduce((groups, banner) => {
    const subType = banner.variant.subType;
    if (!groups[subType]) {
      groups[subType] = [];
    }
    groups[subType].push(banner);
    return groups;
  }, {} as Record<string, GeneratedBanner[]>);

  const allSelected = generatedBanners.length > 0 && selectedCount === generatedBanners.length;
  const modifiedCount = generatedBanners.filter(isBannerModified).length;

  const handleToggleAll = () => {
    if (allSelected) {
      deselectAll();
    } else {
      selectAll();
    }
  };

  const handleExportSelected = async () => {
    setIsExporting(true);
    setExportComplete(false);
    setExportProgress({ current: 0, total: selectedCount });

    try {
      await exportSelectedBanners(generatedBanners, (current, total) => {
        setExportProgress({ current, total });
      });
      setExportComplete(true);
    } catch (error) {
      console.error('Export failed:', error);
      alert('내보내기에 실패했습니다.');
      setIsExporting(false);
    }
  };

  const handleExportAll = async () => {
    selectAll();
    setTimeout(() => {
      handleExportSelected();
    }, 100);
  };

  const handleCloseExportProgress = () => {
    setIsExporting(false);
    setExportComplete(false);
    setExportProgress({ current: 0, total: 0 });
  };

  if (generatedBanners.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-500">
        <p className="text-gray-600">생성된 배너가 없습니다. 먼저 배너를 생성해주세요.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-[var(--background)]">
      <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <button
            onClick={handleToggleAll}
            className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors"
          >
            {allSelected ? (
              <CheckSquare className="w-5 h-5 text-orange-500" />
            ) : (
              <Square className="w-5 h-5 text-gray-400" />
            )}
            <span className="text-sm font-medium text-gray-700">
              {allSelected ? '전체 해제' : '전체 선택'}
            </span>
          </button>

          {selectedCount > 0 && (
            <div className="px-3 py-1 bg-orange-500/20 text-orange-600 rounded-full text-sm font-medium">
              {selectedCount}/{generatedBanners.length} 선택됨
            </div>
          )}
          
          {modifiedCount > 0 && (
            <div className="px-3 py-1 bg-blue-500/20 text-blue-600 rounded-full text-sm font-medium">
              {modifiedCount}개 수정됨
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportSelected}
            disabled={selectedCount === 0}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
              selectedCount === 0
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-orange-500 text-white hover:bg-orange-600'
            }`}
          >
            <Download className="w-4 h-4" />
            선택 다운로드
          </button>
          <button
            onClick={handleExportAll}
            className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
          >
            <Download className="w-4 h-4" />
            전체 다운로드
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-8">
        {SNS_SECTIONS.map((section) => {
          const banners = groupedBanners[section.code] || [];
          if (banners.length === 0) return null;

          return (
            <div key={section.code} className="mb-12">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                {section.sectionNumber}.{section.name}
              </h2>

              <div className="flex gap-6 overflow-x-auto pb-4">
                {banners.map((banner) => (
                  <MatrixCell
                    key={banner.variant.id}
                    banner={banner}
                    onToggleSelect={toggleBannerSelection}
                    onPreview={setPreviewBanner}
                    onUpdateImageOffset={updateBannerImageOffset}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {previewBanner && (
        <PreviewModal banner={previewBanner} onClose={() => setPreviewBanner(null)} />
      )}

      {isExporting && (
        <ExportProgress
          current={exportProgress.current}
          total={exportProgress.total}
          isComplete={exportComplete}
          onClose={exportComplete ? handleCloseExportProgress : undefined}
        />
      )}
    </div>
  );
};

export default MatrixGrid;
