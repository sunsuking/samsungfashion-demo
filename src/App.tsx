import { InputForm } from '@/components/editor/InputForm';
import { useBannerStore } from '@/stores/useBannerStore';
import MatrixGrid from '@/components/matrix/MatrixGrid';
import { Sparkles, Loader2 } from 'lucide-react';

function App() {
  const { generatedBanners, isGenerating } = useBannerStore();

  return (
    <div className="h-screen flex flex-col bg-[var(--background)]">
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-linear-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center shadow-lg">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">SSF Banner Generator</h1>
            <p className="text-xs text-gray-500">Samsung Fashion SNS 배너 자동 생성</p>
          </div>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        <aside className="w-96 bg-[var(--sidebar)] border-r border-[var(--sidebar-border)] shrink-0 overflow-hidden">
          <InputForm />
        </aside>

        <main className="flex-1 overflow-auto bg-[var(--background)]">
          {isGenerating ? (
            <div className="h-full flex items-center justify-center">
              <div className="text-center">
                <Loader2 className="w-12 h-12 text-orange-500 animate-spin mx-auto mb-4" />
                <p className="text-gray-600 text-lg">배너 생성 중...</p>
              </div>
            </div>
          ) : generatedBanners.length === 0 ? (
            <div className="h-full flex items-center justify-center p-8">
              <div className="text-center max-w-md">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Sparkles className="w-10 h-10 text-gray-400" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-3">배너 생성 준비 완료</h2>
                <p className="text-gray-600 leading-relaxed">
                  왼쪽 패널에서 상품 정보를 입력하고<br />
                  <span className="text-orange-500 font-semibold">배너 생성</span> 버튼을 클릭하세요
                </p>
                <div className="mt-8 p-4 bg-white rounded-lg border border-gray-200">
                  <p className="text-xs text-gray-500 leading-relaxed">
                    총 16개의 SNS 배너 템플릿이 자동으로 생성됩니다<br />
                    (할인율 강조 5개, 가격 강조 3개, 문구 강조 5개, 제품 컬렉션 3개)
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <MatrixGrid />
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
