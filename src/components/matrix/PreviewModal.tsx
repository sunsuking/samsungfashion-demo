import React, { useEffect, useState } from 'react';
import { X, Download, RotateCcw, ChevronDown, ChevronUp } from 'lucide-react';
import { GeneratedBanner } from '@/types';
import BannerRenderer from './BannerRenderer';
import { exportSingleBanner } from '@/lib/exportManager';
import { useBannerStore } from '@/stores/useBannerStore';
import { HexColorPicker } from 'react-colorful';

interface Props {
  banner: GeneratedBanner;
  onClose: () => void;
}

const NumberSlider: React.FC<{
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (v: number) => void;
}> = ({ label, value, min, max, step = 1, onChange }) => (
  <div>
    <div className="flex items-center justify-between mb-1">
      <label className="text-xs text-gray-600">{label}</label>
      <input
        type="number"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value) || min)}
        className="bg-white border border-gray-200 rounded px-2 py-0.5 text-gray-900 text-xs w-16 text-right"
      />
    </div>
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(parseFloat(e.target.value))}
      className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
    />
  </div>
);

const MiniColorPicker: React.FC<{
  label: string;
  value: string;
  onChange: (c: string) => void;
  onReset?: () => void;
  showReset?: boolean;
}> = ({ label, value, onChange, onReset, showReset }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <div className="flex items-center justify-between">
        <label className="text-xs text-gray-600">{label}</label>
        <div className="flex items-center gap-1.5">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="bg-white border border-gray-200 rounded px-2 py-0.5 text-gray-900 text-xs w-20 font-mono"
          />
          <button
            onClick={() => setOpen(!open)}
            className="w-6 h-6 rounded border border-gray-300 shrink-0"
            style={{ backgroundColor: value }}
          />
          {showReset && onReset && (
            <button
              onClick={onReset}
              className="w-5 h-5 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
              title="초기화"
            >
              <RotateCcw className="w-3 h-3 text-gray-600" />
            </button>
          )}
        </div>
      </div>
      {open && (
        <div className="absolute right-0 top-8 z-50 p-2 bg-white border border-gray-200 rounded-lg shadow-xl">
          <HexColorPicker color={value} onChange={onChange} style={{ width: 160, height: 120 }} />
        </div>
      )}
    </div>
  );
};

const PreviewModal: React.FC<Props> = ({ banner, onClose }) => {
  const bannerRef = React.useRef<HTMLDivElement>(null);
  
  const liveBanner = useBannerStore((s) => 
    s.generatedBanners.find((b) => b.variant.id === banner.variant.id)
  ) ?? banner;

  const [textOpen, setTextOpen] = useState(true);
  const [colorsOpen, setColorsOpen] = useState(false);
  const [imageOpen, setImageOpen] = useState(true);
  const [detailOpen, setDetailOpen] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const isDiscountType = liveBanner.variant.subType === 'A1';
  const isPriceType = liveBanner.variant.subType === 'A2';
  const isTextType = liveBanner.variant.subType === 'A3';
  const isProductType = liveBanner.variant.subType === 'A4';

  const defaultMainFontSize = isDiscountType ? 89 : isPriceType ? 76 : isTextType ? 89 : 76;
  const defaultSubFontSize = 38;
  const defaultOriginPriceFontSize = isPriceType ? 34 : 34;
  const defaultSalePriceFontSize = isPriceType ? 140 : 64;
  const defaultPercentageFontSize = isDiscountType ? 248 : 200;
  const defaultHighlightHeight = isDiscountType ? 83 : isPriceType ? 50 : 83;

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  const handleDownload = async () => {
    if (!bannerRef.current) return;

    try {
      const date = new Date().toISOString().split('T')[0].replace(/-/g, '');
      const filename = `${banner.config.brand}_${banner.variant.category}_${banner.variant.subType}_v${banner.variant.variantIndex}_${banner.variant.size.label}_${date}`;
      await exportSingleBanner(bannerRef.current, filename);
    } catch (error) {
      console.error('Download failed:', error);
      alert('다운로드에 실패했습니다.');
    }
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose();
  };

  const updateConfig = (partial: Record<string, string | number | undefined>) => {
    useBannerStore.getState().updateBannerConfig(banner.variant.id, partial);
  };

  const resetField = (key: string) => {
    const value = liveBanner.baseConfig[key as keyof typeof liveBanner.baseConfig];
    if (typeof value === 'string' || typeof value === 'number' || value === undefined) {
      updateConfig({ [key]: value });
    }
  };

  const resetAllConfig = () => {
    useBannerStore.getState().resetBannerConfig(banner.variant.id);
  };

  const formatPrice = (value: string): string => {
    const numbers = value.replace(/[^\d]/g, '');
    return numbers.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  const handlePriceChange = (field: 'originPrice' | 'salePrice', value: string) => {
    const numbers = value.replace(/[^\d]/g, '');
    updateConfig({ [field]: numbers });
  };

  const isFieldModified = (key: string) => {
    return liveBanner.config[key as keyof typeof liveBanner.config] !== 
           liveBanner.baseConfig[key as keyof typeof liveBanner.baseConfig];
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
      onClick={handleBackdropClick}
    >
      <div className="relative max-w-[min(95vw,1200px)] max-h-[92vh] flex flex-col bg-white rounded-lg shadow-2xl overflow-hidden border border-gray-200">
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 bg-white shrink-0">
          <div>
            <h3 className="text-base font-semibold text-gray-900">{banner.variant.name}</h3>
            <p className="text-xs text-gray-600 mt-0.5">
              {banner.variant.size.label} • {banner.config.brand}
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
          >
            <X className="w-4 h-4 text-gray-600" />
          </button>
        </div>

        <div className="flex-1 flex overflow-hidden min-h-0">
          <div className="flex-[45] flex items-center justify-center p-3 bg-gray-50 min-w-0">
            <div
              ref={bannerRef}
              style={{
                width: liveBanner.variant.size.width,
                height: liveBanner.variant.size.height,
                transform: `scale(${Math.min(0.45, (window.innerWidth * 0.42 - 24) / liveBanner.variant.size.width, (window.innerHeight * 0.92 - 100) / liveBanner.variant.size.height)})`,
                transformOrigin: 'center center',
              }}
              className="shadow-2xl shrink-0 relative"
            >
              <BannerRenderer variant={liveBanner.variant} config={liveBanner.config} />
              
              {focusedField && (
                <div
                  className="absolute pointer-events-none transition-opacity duration-200 field-highlight-active"
                  style={{
                    ...(focusedField === 'mainText' || focusedField === 'mainTextColor' ? { top: '5%', left: '5%', width: '60%', height: '20%', backgroundColor: 'rgba(255, 132, 0, 0.15)', borderRadius: '8px' } :
                       focusedField === 'subText' || focusedField === 'subTextColor' ? { top: '25%', left: '5%', width: '50%', height: '8%', backgroundColor: 'rgba(255, 132, 0, 0.15)', borderRadius: '8px' } :
                       focusedField === 'percentage' || focusedField === 'percentageColor' ? { top: '70%', left: '5%', width: '50%', height: '25%', backgroundColor: 'rgba(255, 132, 0, 0.15)', borderRadius: '8px' } :
                       focusedField === 'originPrice' || focusedField === 'originPriceColor' ? { top: '55%', left: '5%', width: '40%', height: '8%', backgroundColor: 'rgba(255, 132, 0, 0.15)', borderRadius: '8px' } :
                       focusedField === 'salePrice' || focusedField === 'salePriceColor' ? { top: '63%', left: '5%', width: '45%', height: '12%', backgroundColor: 'rgba(255, 132, 0, 0.15)', borderRadius: '8px' } :
                       focusedField === 'backgroundColor' ? { inset: 0, border: '3px solid rgba(255, 132, 0, 0.3)', borderRadius: '4px' } :
                       focusedField === 'brand' ? { top: '2%', left: '2%', width: '30%', height: '5%', backgroundColor: 'rgba(255, 132, 0, 0.15)', borderRadius: '8px' } :
                       focusedField === 'imageOffset' ? { top: '10%', left: '15%', width: '80%', height: '85%', backgroundColor: 'rgba(59, 130, 246, 0.1)', border: '2px dashed rgba(59, 130, 246, 0.3)', borderRadius: '8px' } :
                       {})
                  }}
                />
              )}
            </div>
          </div>

          <div className="flex-[55] min-w-[300px] max-w-[420px] bg-gray-50 border-l border-gray-200 overflow-y-auto">
            <div className="p-4 space-y-3">
              
              <section className="border-b border-gray-200 pb-4">
                <button
                  onClick={() => setTextOpen(!textOpen)}
                  className="w-full flex items-center justify-between text-sm font-semibold text-gray-700 hover:text-gray-900 transition-colors uppercase tracking-wide"
                >
                  <span>텍스트</span>
                  {textOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>

                {textOpen && (
                  <div className="mt-3 space-y-3">
                    <div
                      onMouseEnter={() => setFocusedField('brand')}
                      onMouseLeave={() => setFocusedField(null)}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-xs text-gray-600">브랜드</label>
                        {isFieldModified('brand') && (
                          <button
                            onClick={() => resetField('brand')}
                            className="w-5 h-5 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
                            title="초기화"
                          >
                            <RotateCcw className="w-3 h-3 text-gray-600" />
                          </button>
                        )}
                      </div>
                      <input
                        type="text"
                        value={liveBanner.config.brand}
                        onChange={(e) => updateConfig({ brand: e.target.value })}
                        className="w-full bg-white border border-gray-200 rounded px-3 py-2 text-gray-900 text-sm"
                      />
                    </div>

                    <div
                      onMouseEnter={() => setFocusedField('mainText')}
                      onMouseLeave={() => setFocusedField(null)}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-xs text-gray-600">메인 문구</label>
                        {isFieldModified('mainText') && (
                          <button
                            onClick={() => resetField('mainText')}
                            className="w-5 h-5 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
                            title="초기화"
                          >
                            <RotateCcw className="w-3 h-3 text-gray-600" />
                          </button>
                        )}
                      </div>
                      <textarea
                        value={liveBanner.config.mainText}
                        onChange={(e) => updateConfig({ mainText: e.target.value })}
                        rows={2}
                        className="w-full bg-white border border-gray-200 rounded px-3 py-2 text-gray-900 text-sm resize-none"
                      />
                    </div>

                    <div
                      onMouseEnter={() => setFocusedField('subText')}
                      onMouseLeave={() => setFocusedField(null)}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-xs text-gray-600">서브 문구</label>
                        {isFieldModified('subText') && (
                          <button
                            onClick={() => resetField('subText')}
                            className="w-5 h-5 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
                            title="초기화"
                          >
                            <RotateCcw className="w-3 h-3 text-gray-600" />
                          </button>
                        )}
                      </div>
                      <input
                        type="text"
                        value={liveBanner.config.subText}
                        onChange={(e) => updateConfig({ subText: e.target.value })}
                        className="w-full bg-white border border-gray-200 rounded px-3 py-2 text-gray-900 text-sm"
                      />
                    </div>

                    <div
                      onMouseEnter={() => setFocusedField('percentage')}
                      onMouseLeave={() => setFocusedField(null)}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-xs text-gray-600">할인율</label>
                        {isFieldModified('percentage') && (
                          <button
                            onClick={() => resetField('percentage')}
                            className="w-5 h-5 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
                            title="초기화"
                          >
                            <RotateCcw className="w-3 h-3 text-gray-600" />
                          </button>
                        )}
                      </div>
                      <div className="relative">
                        <input
                          type="text"
                          value={liveBanner.config.percentage}
                          onChange={(e) => updateConfig({ percentage: e.target.value.replace(/[^\d]/g, '') })}
                          className="w-full bg-white border border-gray-200 rounded px-3 py-2 pr-10 text-gray-900 text-sm"
                        />
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">%</span>
                      </div>
                    </div>

                    <div
                      onMouseEnter={() => setFocusedField('originPrice')}
                      onMouseLeave={() => setFocusedField(null)}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-xs text-gray-600">정가</label>
                        {isFieldModified('originPrice') && (
                          <button
                            onClick={() => resetField('originPrice')}
                            className="w-5 h-5 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
                            title="초기화"
                          >
                            <RotateCcw className="w-3 h-3 text-gray-600" />
                          </button>
                        )}
                      </div>
                      <div className="relative">
                        <input
                          type="text"
                          value={formatPrice(liveBanner.config.originPrice)}
                          onChange={(e) => handlePriceChange('originPrice', e.target.value)}
                          className="w-full bg-white border border-gray-200 rounded px-3 py-2 pr-10 text-gray-900 text-sm"
                        />
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">원</span>
                      </div>
                    </div>

                    <div
                      onMouseEnter={() => setFocusedField('salePrice')}
                      onMouseLeave={() => setFocusedField(null)}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-xs text-gray-600">세일가</label>
                        {isFieldModified('salePrice') && (
                          <button
                            onClick={() => resetField('salePrice')}
                            className="w-5 h-5 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
                            title="초기화"
                          >
                            <RotateCcw className="w-3 h-3 text-gray-600" />
                          </button>
                        )}
                      </div>
                      <div className="relative">
                        <input
                          type="text"
                          value={formatPrice(liveBanner.config.salePrice)}
                          onChange={(e) => handlePriceChange('salePrice', e.target.value)}
                          className="w-full bg-white border border-gray-200 rounded px-3 py-2 pr-10 text-gray-900 text-sm"
                        />
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">원</span>
                      </div>
                    </div>
                  </div>
                )}
              </section>

              <section className="border-b border-gray-200 pb-4">
                <button
                  onClick={() => setColorsOpen(!colorsOpen)}
                  className="w-full flex items-center justify-between text-sm font-semibold text-gray-700 hover:text-gray-900 transition-colors uppercase tracking-wide"
                >
                  <span>컬러</span>
                  {colorsOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>

                {colorsOpen && (
                  <div className="mt-3 space-y-3">
                    <div className="p-3 bg-white rounded-lg border border-gray-200 space-y-3">
                      <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">폰트 컬러</span>
                      
                      <div
                        onMouseEnter={() => setFocusedField('mainTextColor')}
                        onMouseLeave={() => setFocusedField(null)}
                      >
                        <MiniColorPicker
                          label="메인 텍스트"
                          value={liveBanner.config.mainTextColor}
                          onChange={(c) => updateConfig({ mainTextColor: c })}
                          onReset={() => resetField('mainTextColor')}
                          showReset={isFieldModified('mainTextColor')}
                        />
                      </div>
                      
                      <div
                        onMouseEnter={() => setFocusedField('subTextColor')}
                        onMouseLeave={() => setFocusedField(null)}
                      >
                        <MiniColorPicker
                          label="서브 텍스트"
                          value={liveBanner.config.subTextColor}
                          onChange={(c) => updateConfig({ subTextColor: c })}
                          onReset={() => resetField('subTextColor')}
                          showReset={isFieldModified('subTextColor')}
                        />
                      </div>
                      
                      {(isDiscountType || isProductType) && (
                        <div
                          onMouseEnter={() => setFocusedField('percentageColor')}
                          onMouseLeave={() => setFocusedField(null)}
                        >
                          <MiniColorPicker
                            label="할인율"
                            value={liveBanner.config.percentageColor}
                            onChange={(c) => updateConfig({ percentageColor: c })}
                            onReset={() => resetField('percentageColor')}
                            showReset={isFieldModified('percentageColor')}
                          />
                        </div>
                      )}
                      
                      {isPriceType && (
                        <div
                          onMouseEnter={() => setFocusedField('originPriceColor')}
                          onMouseLeave={() => setFocusedField(null)}
                        >
                          <MiniColorPicker
                            label="정가"
                            value={liveBanner.config.originPriceColor}
                            onChange={(c) => updateConfig({ originPriceColor: c })}
                            onReset={() => resetField('originPriceColor')}
                            showReset={isFieldModified('originPriceColor')}
                          />
                        </div>
                      )}
                      
                      {(isPriceType || isProductType) && (
                        <div
                          onMouseEnter={() => setFocusedField('salePriceColor')}
                          onMouseLeave={() => setFocusedField(null)}
                        >
                          <MiniColorPicker
                            label="세일가"
                            value={liveBanner.config.salePriceColor}
                            onChange={(c) => updateConfig({ salePriceColor: c })}
                            onReset={() => resetField('salePriceColor')}
                            showReset={isFieldModified('salePriceColor')}
                          />
                        </div>
                      )}
                    </div>

                    <div className="p-3 bg-white rounded-lg border border-gray-200 space-y-3">
                      <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">하이라이팅 컬러</span>
                      
                      <div
                        onMouseEnter={() => setFocusedField('backgroundColor')}
                        onMouseLeave={() => setFocusedField(null)}
                      >
                        <MiniColorPicker
                          label="배경색"
                          value={liveBanner.config.backgroundColor}
                          onChange={(c) => updateConfig({ backgroundColor: c })}
                          onReset={() => resetField('backgroundColor')}
                          showReset={isFieldModified('backgroundColor')}
                        />
                      </div>
                      
                      {(isDiscountType || isPriceType || isProductType) && (
                        <div
                          onMouseEnter={() => setFocusedField('highlightBar')}
                          onMouseLeave={() => setFocusedField(null)}
                        >
                          <MiniColorPicker
                            label="하이라이트 바"
                            value={liveBanner.config.sectionAccentColors?.[liveBanner.variant.subType] ?? '#CCFF00'}
                            onChange={(c) => useBannerStore.getState().updateBannerHighlight(banner.variant.id, c)}
                            onReset={() => {
                              const baseColor = liveBanner.baseConfig.sectionAccentColors?.[liveBanner.variant.subType] ?? '#CCFF00';
                              useBannerStore.getState().updateBannerHighlight(banner.variant.id, baseColor);
                            }}
                            showReset={
                              liveBanner.config.sectionAccentColors?.[liveBanner.variant.subType] !== 
                              liveBanner.baseConfig.sectionAccentColors?.[liveBanner.variant.subType]
                            }
                          />
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </section>

              <section className="border-b border-gray-200 pb-4">
                <button
                  onClick={() => setImageOpen(!imageOpen)}
                  className="w-full flex items-center justify-between text-sm font-semibold text-gray-700 hover:text-gray-900 transition-colors uppercase tracking-wide"
                >
                  <span>이미지</span>
                  {imageOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>

                {imageOpen && (
                  <div
                    className="mt-3 space-y-3"
                    onMouseEnter={() => setFocusedField('imageOffset')}
                    onMouseLeave={() => setFocusedField(null)}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-xs text-gray-600">X 오프셋</label>
                        {isFieldModified('imageOffsetX') && (
                          <button
                            onClick={() => resetField('imageOffsetX')}
                            className="w-5 h-5 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
                            title="초기화"
                          >
                            <RotateCcw className="w-3 h-3 text-gray-600" />
                          </button>
                        )}
                      </div>
                      <input
                        type="number"
                        min="-50"
                        max="50"
                        step="0.1"
                        value={liveBanner.config.imageOffsetX}
                        onChange={(e) => updateConfig({ imageOffsetX: parseFloat(e.target.value) })}
                        className="w-full bg-white border border-gray-200 rounded px-3 py-2 text-gray-900 text-sm"
                      />
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-xs text-gray-600">Y 오프셋</label>
                        {isFieldModified('imageOffsetY') && (
                          <button
                            onClick={() => resetField('imageOffsetY')}
                            className="w-5 h-5 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
                            title="초기화"
                          >
                            <RotateCcw className="w-3 h-3 text-gray-600" />
                          </button>
                        )}
                      </div>
                      <input
                        type="number"
                        min="-50"
                        max="50"
                        step="0.1"
                        value={liveBanner.config.imageOffsetY}
                        onChange={(e) => updateConfig({ imageOffsetY: parseFloat(e.target.value) })}
                        className="w-full bg-white border border-gray-200 rounded px-3 py-2 text-gray-900 text-sm"
                      />
                    </div>
                  </div>
                )}
              </section>

              <section className="border-b border-gray-200 pb-4">
                <button
                  onClick={() => setDetailOpen(!detailOpen)}
                  className="w-full flex items-center justify-between text-sm font-semibold text-gray-700 hover:text-gray-900 transition-colors uppercase tracking-wide"
                >
                  <span>디테일</span>
                  {detailOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>

                {detailOpen && (
                  <div className="mt-3 space-y-3">
                    <div className="p-3 bg-white rounded-lg border border-gray-200 space-y-3">
                      <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">폰트 사이즈</span>

                      <NumberSlider
                        label="메인 텍스트"
                        value={liveBanner.config.mainTextFontSize ?? defaultMainFontSize}
                        min={40}
                        max={120}
                        onChange={(v) => updateConfig({ mainTextFontSize: v })}
                      />

                      <NumberSlider
                        label="서브 텍스트"
                        value={liveBanner.config.subTextFontSize ?? defaultSubFontSize}
                        min={20}
                        max={80}
                        onChange={(v) => updateConfig({ subTextFontSize: v })}
                      />

                      {isPriceType && (
                        <>
                          <NumberSlider
                            label="정가"
                            value={liveBanner.config.originPriceFontSize ?? defaultOriginPriceFontSize}
                            min={16}
                            max={60}
                            onChange={(v) => updateConfig({ originPriceFontSize: v })}
                          />
                          <NumberSlider
                            label="세일가"
                            value={liveBanner.config.salePriceFontSize ?? defaultSalePriceFontSize}
                            min={60}
                            max={200}
                            onChange={(v) => updateConfig({ salePriceFontSize: v })}
                          />
                        </>
                      )}

                      {isDiscountType && (
                        <NumberSlider
                          label="할인율 (~%)"
                          value={liveBanner.config.percentageFontSize ?? defaultPercentageFontSize}
                          min={120}
                          max={320}
                          onChange={(v) => updateConfig({ percentageFontSize: v })}
                        />
                      )}
                    </div>

                    {(isPriceType || isDiscountType) && (
                      <div className="p-3 bg-white rounded-lg border border-gray-200 space-y-3">
                        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">하이라이트 바</span>

                        <NumberSlider
                          label="높이"
                          value={liveBanner.config.highlightHeight ?? defaultHighlightHeight}
                          min={10}
                          max={120}
                          onChange={(v) => updateConfig({ highlightHeight: v })}
                        />

                        <NumberSlider
                          label="Y 오프셋"
                          value={liveBanner.config.highlightOffsetY ?? 0}
                          min={-100}
                          max={100}
                          onChange={(v) => updateConfig({ highlightOffsetY: v })}
                        />
                      </div>
                    )}
                  </div>
                )}
              </section>

              <button
                onClick={resetAllConfig}
                className="w-full px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm flex items-center justify-center gap-2 font-medium"
              >
                <RotateCcw className="w-4 h-4" />
                전체 초기화
              </button>

              <div className="pt-4 border-t border-gray-200">
                <button
                  onClick={handleDownload}
                  className="w-full px-4 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors flex items-center justify-center gap-2 font-medium"
                >
                  <Download className="w-4 h-4" />
                  다운로드
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="px-4 py-2 border-t border-gray-200 bg-white shrink-0">
          <div className="flex items-center justify-between text-[11px] text-gray-400">
            <span>{banner.variant.size.width}×{banner.variant.size.height}px</span>
            <span>Esc 닫기</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PreviewModal;
