import React, { useRef } from 'react';
import { useBannerStore } from '@/stores/useBannerStore';
import { ImageUploader } from './ImageUploader';
import { ColorPickerField } from './ColorPickerField';
import { ColorSwatch } from './ColorSwatch';
import { SNS_SECTIONS } from '@/lib/constants';
import { exportBannerConfig, importBannerConfig } from '@/lib/configIO';
import { Upload, Download, FolderUp, X } from 'lucide-react';

export const InputForm: React.FC = () => {
  const { config, updateConfig, setImage, addCollectionImage, removeCollectionImage, generate, isGenerating } = useBannerStore();
  const importFileRef = useRef<HTMLInputElement>(null);

  const handleImportConfig = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      await importBannerConfig(file);
    } catch (err) {
      alert(`설정 불러오기 실패: ${err instanceof Error ? err.message : '알 수 없는 오류'}`);
    }
    if (importFileRef.current) importFileRef.current.value = '';
  };

  const formatPrice = (value: string): string => {
    const numbers = value.replace(/[^\d]/g, '');
    return numbers.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  const handlePriceChange = (field: 'originPrice' | 'salePrice', value: string) => {
    const numbers = value.replace(/[^\d]/g, '');
    updateConfig({ [field]: numbers });
  };

  const handleCollectionImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    files.forEach((file) => {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const dataUrl = event.target?.result as string;
          addCollectionImage(dataUrl);
        };
        reader.readAsDataURL(file);
      }
    });
  };

  return (
    <div className="h-full overflow-y-auto p-6 space-y-5 bg-white">
      <section>
        <ImageUploader value={config.image} onChange={setImage} label="상품 이미지" />
      </section>

      <section>
        <label className="block text-sm font-medium text-gray-700 mb-2">브랜드</label>
        <input
          type="text"
          value={config.brand}
          onChange={(e) => updateConfig({ brand: e.target.value })}
          placeholder="브랜드명을 입력하세요"
          className="w-full bg-white border border-gray-200 rounded-lg px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
        />
      </section>

      <div className="h-px bg-gray-200" />

      <section>
        <ColorPickerField
          label="배경색"
          value={config.backgroundColor}
          onChange={(color) => updateConfig({ backgroundColor: color })}
        />
      </section>

      <div className="h-px bg-gray-200" />

      <section>
        <label className="block text-sm font-medium text-gray-700 mb-2">메인 문구</label>
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={config.mainText}
            onChange={(e) => updateConfig({ mainText: e.target.value })}
            placeholder="메인 텍스트를 입력하세요"
            className="flex-1 bg-white border border-gray-200 rounded-lg px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          />
          <ColorSwatch
            value={config.mainTextColor}
            onChange={(color) => updateConfig({ mainTextColor: color })}
          />
        </div>
      </section>

      <section>
        <label className="block text-sm font-medium text-gray-700 mb-2">서브 문구</label>
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={config.subText}
            onChange={(e) => updateConfig({ subText: e.target.value })}
            placeholder="서브 텍스트를 입력하세요"
            className="flex-1 bg-white border border-gray-200 rounded-lg px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          />
          <ColorSwatch
            value={config.subTextColor}
            onChange={(color) => updateConfig({ subTextColor: color })}
          />
        </div>
      </section>

      <div className="h-px bg-gray-200" />

      <section>
        <label className="block text-sm font-medium text-gray-700 mb-2">할인율</label>
        <div className="relative">
          <input
            type="text"
            value={config.percentage}
            onChange={(e) => updateConfig({ percentage: e.target.value.replace(/[^\d]/g, '') })}
            placeholder="30"
            className="w-full bg-white border border-gray-200 rounded-lg px-4 py-2.5 pr-12 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          />
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">%</span>
        </div>
      </section>

      <section>
        <label className="block text-sm font-medium text-gray-700 mb-2">정가</label>
        <div className="relative">
          <input
            type="text"
            value={formatPrice(config.originPrice)}
            onChange={(e) => handlePriceChange('originPrice', e.target.value)}
            placeholder="89,000"
            className="w-full bg-white border border-gray-200 rounded-lg px-4 py-2.5 pr-12 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          />
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">원</span>
        </div>
      </section>

      <section>
        <label className="block text-sm font-medium text-gray-700 mb-2">세일가</label>
        <div className="relative">
          <input
            type="text"
            value={formatPrice(config.salePrice)}
            onChange={(e) => handlePriceChange('salePrice', e.target.value)}
            placeholder="62,300"
            className="w-full bg-white border border-gray-200 rounded-lg px-4 py-2.5 pr-12 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          />
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">원</span>
        </div>
      </section>

      <div className="h-px bg-gray-200" />

      <section>
        <label className="block text-sm font-medium text-gray-700 mb-3">타입별 하이라이트</label>
        <div className="space-y-2.5">
          {SNS_SECTIONS.map((section) => (
            <div key={section.code} className="flex items-center gap-3">
              <span className="text-xs text-gray-600 w-24 shrink-0 truncate">{section.name}</span>
              <ColorSwatch
                value={config.sectionAccentColors[section.code] || '#CCFF00'}
                onChange={(color) =>
                  updateConfig({
                    sectionAccentColors: {
                      ...config.sectionAccentColors,
                      [section.code]: color,
                    },
                  })
                }
              />
            </div>
          ))}
        </div>
      </section>

      <div className="h-px bg-gray-200" />

      <section>
        <label className="block text-sm font-medium text-gray-700 mb-2">컬렉션 이미지</label>
        <div className="space-y-3">
          {config.collectionImages.length > 0 && (
            <div className="grid grid-cols-3 gap-2">
              {config.collectionImages.map((img, index) => (
                <div key={index} className="relative group">
                  <img
                    src={img}
                    alt={`Collection ${index + 1}`}
                    className="w-full h-20 object-cover rounded-lg bg-gray-100"
                  />
                  <button
                    onClick={() => removeCollectionImage(index)}
                    className="absolute -top-1 -right-1 p-1 bg-red-500 hover:bg-red-600 rounded-full shadow-lg transition-all opacity-0 group-hover:opacity-100"
                  >
                    <X className="w-3 h-3 text-white" />
                  </button>
                </div>
              ))}
            </div>
          )}
          <label className="flex items-center justify-center gap-2 w-full border-2 border-dashed border-gray-300 hover:border-gray-400 rounded-lg p-4 cursor-pointer transition-colors">
            <Upload className="w-5 h-5 text-gray-500" />
            <span className="text-sm text-gray-600">이미지 추가</span>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleCollectionImageUpload}
              className="hidden"
            />
          </label>
        </div>
      </section>

      <div className="h-px bg-gray-200" />

      <section>
        <label className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-700">아웃라인</span>
          <button
            onClick={() => updateConfig({ outline: !config.outline })}
            className={`relative w-12 h-6 rounded-full transition-colors ${config.outline ? 'bg-orange-500' : 'bg-gray-200'}`}
          >
            <span
              className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${config.outline ? 'translate-x-6' : 'translate-x-0'}`}
            />
          </button>
        </label>
        {config.outline && (
          <div className="mt-3">
            <ColorPickerField
              label="아웃라인 색상"
              value={config.outlineColor}
              onChange={(color) => updateConfig({ outlineColor: color })}
            />
          </div>
        )}
      </section>

      <div className="h-px bg-gray-200" />

      <button
        onClick={generate}
        disabled={isGenerating}
        className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-bold py-4 rounded-lg transition-all shadow-lg hover:shadow-xl disabled:shadow-none"
      >
        {isGenerating ? '생성 중...' : '배너 생성'}
      </button>

      <div className="flex gap-2">
        <button
          onClick={exportBannerConfig}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors text-sm font-medium"
        >
          <Download className="w-4 h-4" />
          설정 내보내기
        </button>
        <label className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors text-sm font-medium cursor-pointer">
          <FolderUp className="w-4 h-4" />
          설정 불러오기
          <input
            ref={importFileRef}
            type="file"
            accept=".json"
            onChange={handleImportConfig}
            className="hidden"
          />
        </label>
      </div>
    </div>
  );
};
