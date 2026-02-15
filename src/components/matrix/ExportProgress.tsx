import React from 'react';
import { CheckCircle, Loader2 } from 'lucide-react';

interface Props {
  current: number;
  total: number;
  isComplete: boolean;
  fileSize?: string;
  onCancel?: () => void;
  onClose?: () => void;
}

const ExportProgress: React.FC<Props> = ({
  current,
  total,
  isComplete,
  fileSize,
  onCancel,
  onClose,
}) => {
  const progress = total > 0 ? (current / total) * 100 : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="bg-white border border-gray-200 rounded-lg shadow-2xl p-8 max-w-md w-full mx-4">
        {!isComplete ? (
          <>
            <div className="flex items-center justify-center mb-6">
              <Loader2 className="w-8 h-8 text-orange-500 animate-spin" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 text-center mb-2">내보내기 중...</h3>
            <p className="text-center text-gray-600 mb-6">{current} / {total} 배너</p>
            <div className="w-full bg-gray-200 rounded-full h-3 mb-6 overflow-hidden">
              <div
                className="h-full bg-orange-500 transition-all duration-300 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
            {onCancel && (
              <button
                onClick={onCancel}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                취소
              </button>
            )}
          </>
        ) : (
          <>
            <div className="flex items-center justify-center mb-6">
              <CheckCircle className="w-12 h-12 text-green-500" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 text-center mb-2">완료!</h3>
            <p className="text-center text-gray-600 mb-2">{total}개의 배너를 성공적으로 내보냈습니다.</p>
            {fileSize && (
              <p className="text-center text-sm text-gray-500 mb-6">파일 크기: {fileSize}</p>
            )}
            {onClose && (
              <button
                onClick={onClose}
                className="w-full px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
              >
                닫기
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default ExportProgress;
