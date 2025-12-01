import { ImageIcon, CheckCircle, Eye, MousePointer, Smartphone, Monitor, BarChart3, Palette } from "lucide-react";

export default function BannerAdPage() {
  return (
    <>
      {/* 히어로 */}
      <section className="bg-orange-500 py-16">
        <div className="mx-auto max-w-6xl px-4 text-center text-white">
          <ImageIcon className="mx-auto mb-4 h-16 w-16" />
          <h1 className="text-4xl font-bold mb-2">배너광고</h1>
          <p className="text-xl">Banner Advertising</p>
        </div>
      </section>

      {/* 소개 */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">배너광고란?</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                배너광고는 다양한 웹사이트와 앱에 이미지, 동영상 형태로 노출되는
                디스플레이 광고입니다. GDN(구글 디스플레이 네트워크), 네이버 성과형 DA 등
                다양한 플랫폼을 통해 집행됩니다.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                시각적으로 강렬한 메시지를 전달하여 브랜드 인지도를 높이고
                잠재 고객의 관심을 끌 수 있으며, 리타겟팅을 통해 이탈 고객을 다시 유입시킬 수 있습니다.
              </p>
              <p className="text-gray-600 leading-relaxed">
                오렌지향기는 타겟 고객 분석부터 크리에이티브 제작, 매체 선정, 성과 최적화까지
                배너광고의 전 과정을 책임집니다.
              </p>
            </div>
            <div className="bg-gray-100  p-8">
              <h3 className="text-xl font-bold mb-4">지원 플랫폼</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-orange-500" />
                  <span>구글 디스플레이 네트워크 (GDN)</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-orange-500" />
                  <span>네이버 성과형 디스플레이 광고</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-orange-500" />
                  <span>카카오 디스플레이 광고</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-orange-500" />
                  <span>크리테오 (Criteo) 리타겟팅</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-orange-500" />
                  <span>모비온, 타겟팅게이츠 등 DSP</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 특징 */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-center mb-12">배너광고의 특징</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white  p-6 shadow-sm">
              <Eye className="w-12 h-12 text-orange-500 mb-4" />
              <h3 className="text-xl font-bold mb-2">높은 도달률</h3>
              <p className="text-gray-600">
                수백만 개의 웹사이트와 앱에 광고를 노출하여
                대규모 잠재 고객에게 브랜드를 알릴 수 있습니다.
              </p>
            </div>
            <div className="bg-white  p-6 shadow-sm">
              <MousePointer className="w-12 h-12 text-orange-500 mb-4" />
              <h3 className="text-xl font-bold mb-2">리타겟팅</h3>
              <p className="text-gray-600">
                사이트 방문 후 이탈한 고객에게 다시 광고를 노출하여
                전환율을 높이고 이탈률을 낮출 수 있습니다.
              </p>
            </div>
            <div className="bg-white  p-6 shadow-sm">
              <Palette className="w-12 h-12 text-orange-500 mb-4" />
              <h3 className="text-xl font-bold mb-2">다양한 포맷</h3>
              <p className="text-gray-600">
                이미지, GIF, HTML5, 동영상 등 다양한 형태로
                창의적인 광고 메시지를 전달할 수 있습니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 배너 종류 */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-center mb-12">배너광고 종류</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="border  p-6">
              <Monitor className="w-10 h-10 text-orange-500 mb-4" />
              <h3 className="text-xl font-bold mb-3">PC 배너광고</h3>
              <p className="text-gray-600 mb-4">데스크톱 웹사이트에 노출되는 배너 광고로, 큰 화면을 활용한 상세한 정보 전달이 가능합니다.</p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• 리더보드 (728x90)</li>
                <li>• 미디엄 렉탱글 (300x250)</li>
                <li>• 스카이스크래퍼 (160x600)</li>
                <li>• 빅배너 (970x250)</li>
              </ul>
            </div>
            <div className="border  p-6">
              <Smartphone className="w-10 h-10 text-orange-500 mb-4" />
              <h3 className="text-xl font-bold mb-3">모바일 배너광고</h3>
              <p className="text-gray-600 mb-4">모바일 웹과 앱에 노출되는 배너 광고로, 높은 모바일 사용률을 활용한 효과적인 도달이 가능합니다.</p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• 모바일 배너 (320x50, 320x100)</li>
                <li>• 모바일 인터스티셜 (320x480)</li>
                <li>• 네이티브 광고</li>
                <li>• 앱 내 배너</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 진행 프로세스 */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-center mb-12">진행 프로세스</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-500 text-white  flex items-center justify-center text-2xl font-bold mx-auto mb-4">1</div>
              <h3 className="font-bold mb-2">타겟 분석</h3>
              <p className="text-sm text-gray-600">타겟 고객 정의, 관심사 분석, 매체 선정</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-500 text-white  flex items-center justify-center text-2xl font-bold mx-auto mb-4">2</div>
              <h3 className="font-bold mb-2">크리에이티브 제작</h3>
              <p className="text-sm text-gray-600">배너 디자인, 카피라이팅, A/B 테스트 소재</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-500 text-white  flex items-center justify-center text-2xl font-bold mx-auto mb-4">3</div>
              <h3 className="font-bold mb-2">캠페인 세팅</h3>
              <p className="text-sm text-gray-600">타겟팅 설정, 입찰 전략, 픽셀 설치</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-500 text-white  flex items-center justify-center text-2xl font-bold mx-auto mb-4">4</div>
              <h3 className="font-bold mb-2">최적화 운영</h3>
              <p className="text-sm text-gray-600">성과 분석, 소재 최적화, 리포팅</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-center mb-12">자주 묻는 질문</h2>
          <div className="space-y-4 max-w-3xl mx-auto">
            <div className="border  p-6">
              <h3 className="font-bold mb-2">Q. 배너 디자인도 제작해 주시나요?</h3>
              <p className="text-gray-600">네, 전문 디자이너가 광고 목적에 맞는 배너를 제작해 드립니다. 기본 제작비는 포함되어 있으며, 복잡한 애니메이션이나 다량 제작 시 별도 협의가 필요합니다.</p>
            </div>
            <div className="border  p-6">
              <h3 className="font-bold mb-2">Q. 리타겟팅 광고란 무엇인가요?</h3>
              <p className="text-gray-600">웹사이트를 방문했다가 구매 없이 이탈한 고객에게 다시 광고를 노출하는 방식입니다. 이미 관심을 보인 고객이므로 전환율이 높고, 이탈 고객 재유입에 매우 효과적입니다.</p>
            </div>
            <div className="border  p-6">
              <h3 className="font-bold mb-2">Q. 배너광고의 과금 방식은 어떻게 되나요?</h3>
              <p className="text-gray-600">주로 CPM(1,000회 노출당 과금) 또는 CPC(클릭당 과금) 방식으로 운영됩니다. 캠페인 목적에 따라 적합한 과금 방식을 선택하여 운영합니다.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-orange-500 py-16">
        <div className="mx-auto max-w-6xl px-4 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">배너광고로 브랜드를 알리세요</h2>
          <p className="text-xl mb-8">전문 컨설턴트가 무료로 맞춤 상담을 제공합니다.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:070-5050-2719"
              className="inline-block  bg-white px-8 py-4 font-semibold text-orange-500 hover:bg-gray-100 transition"
            >
              전화 상담: 070-5050-2719
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
