import { Search, CheckCircle, TrendingUp, Users, Clock, BarChart3, Settings } from "lucide-react";

export default function SearchAdPage() {
  return (
    <>
      {/* 히어로 */}
      <section className="bg-orange-500 py-16">
        <div className="mx-auto max-w-6xl px-4 text-center text-white">
          <Search className="mx-auto mb-4 h-16 w-16" />
          <h1 className="text-4xl font-bold mb-2">검색광고</h1>
          <p className="text-xl">Search Advertising</p>
        </div>
      </section>

      {/* 소개 */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">검색광고란?</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                검색광고는 네이버, 구글, 다음 등 검색엔진에서 사용자가 특정 키워드를 검색할 때
                검색 결과 상단에 노출되는 광고입니다.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                잠재 고객이 직접 검색한 키워드와 관련된 광고를 노출하기 때문에
                구매 의향이 높은 고객에게 직접 도달할 수 있어 높은 전환율을 기대할 수 있습니다.
              </p>
              <p className="text-gray-600 leading-relaxed">
                오렌지향기는 10년 이상의 검색광고 운영 노하우를 바탕으로
                최적의 키워드 전략과 효율적인 예산 운용을 제공합니다.
              </p>
            </div>
            <div className="bg-gray-100 p-8">
              <h3 className="text-xl font-bold mb-4">지원 플랫폼</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-orange-500" />
                  <span>네이버 검색광고 (파워링크, 쇼핑검색)</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-orange-500" />
                  <span>구글 애즈 (Google Ads)</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-orange-500" />
                  <span>다음 카카오 키워드광고</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-orange-500" />
                  <span>네이버 브랜드검색</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 특징 */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-center mb-12">검색광고의 특징</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 border border-gray-200">
              <TrendingUp className="w-12 h-12 text-orange-500 mb-4" />
              <h3 className="text-xl font-bold mb-2">높은 전환율</h3>
              <p className="text-gray-600">
                이미 관심을 가지고 검색하는 고객에게 노출되어
                일반 광고 대비 3~5배 높은 전환율을 보입니다.
              </p>
            </div>
            <div className="bg-white p-6 border border-gray-200">
              <Users className="w-12 h-12 text-orange-500 mb-4" />
              <h3 className="text-xl font-bold mb-2">정확한 타겟팅</h3>
              <p className="text-gray-600">
                지역, 시간, 기기, 연령 등 다양한 조건으로
                원하는 고객에게만 광고를 노출할 수 있습니다.
              </p>
            </div>
            <div className="bg-white p-6 border border-gray-200">
              <BarChart3 className="w-12 h-12 text-orange-500 mb-4" />
              <h3 className="text-xl font-bold mb-2">실시간 성과 분석</h3>
              <p className="text-gray-600">
                클릭수, 전환율, ROI 등 모든 성과를 실시간으로
                확인하고 즉시 최적화할 수 있습니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 진행 프로세스 */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-center mb-12">진행 프로세스</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-500 text-white  flex items-center justify-center text-2xl font-bold mx-auto mb-4">1</div>
              <h3 className="font-bold mb-2">상담 및 분석</h3>
              <p className="text-sm text-gray-600">업종 분석, 경쟁사 분석, 목표 설정</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-500 text-white  flex items-center justify-center text-2xl font-bold mx-auto mb-4">2</div>
              <h3 className="font-bold mb-2">키워드 전략 수립</h3>
              <p className="text-sm text-gray-600">핵심 키워드 발굴, 예산 배분 계획</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-500 text-white  flex items-center justify-center text-2xl font-bold mx-auto mb-4">3</div>
              <h3 className="font-bold mb-2">광고 세팅 및 집행</h3>
              <p className="text-sm text-gray-600">광고 문구 작성, 캠페인 설정, 집행</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-500 text-white  flex items-center justify-center text-2xl font-bold mx-auto mb-4">4</div>
              <h3 className="font-bold mb-2">최적화 및 리포팅</h3>
              <p className="text-sm text-gray-600">성과 분석, 지속적 최적화, 월간 리포트</p>
            </div>
          </div>
        </div>
      </section>

      {/* 왜 오렌지향기인가 */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-center mb-12">왜 오렌지향기인가?</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="flex gap-4">
              <Clock className="w-8 h-8 text-orange-500 flex-shrink-0" />
              <div>
                <h3 className="font-bold mb-2">10년+ 운영 노하우</h3>
                <p className="text-gray-600">다양한 업종의 검색광고를 운영하며 쌓아온 노하우로 최적의 성과를 도출합니다.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Settings className="w-8 h-8 text-orange-500 flex-shrink-0" />
              <div>
                <h3 className="font-bold mb-2">전담 매니저 배정</h3>
                <p className="text-gray-600">전담 광고 매니저가 1:1로 관리하여 빠른 커뮤니케이션과 맞춤 전략을 제공합니다.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <BarChart3 className="w-8 h-8 text-orange-500 flex-shrink-0" />
              <div>
                <h3 className="font-bold mb-2">투명한 리포팅</h3>
                <p className="text-gray-600">주간/월간 리포트를 통해 광고 성과와 예산 사용 내역을 투명하게 공유합니다.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <TrendingUp className="w-8 h-8 text-orange-500 flex-shrink-0" />
              <div>
                <h3 className="font-bold mb-2">성과 중심 운영</h3>
                <p className="text-gray-600">단순 노출이 아닌 실제 매출과 전환에 집중하는 성과 중심의 광고 운영을 합니다.</p>
              </div>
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
              <h3 className="font-bold mb-2">Q. 검색광고 최소 예산은 얼마인가요?</h3>
              <p className="text-gray-600">업종과 목표에 따라 다르지만, 효과적인 테스트를 위해 월 50만원 이상을 권장드립니다. 상담을 통해 적정 예산을 안내해 드립니다.</p>
            </div>
            <div className="border  p-6">
              <h3 className="font-bold mb-2">Q. 광고 효과는 언제부터 나타나나요?</h3>
              <p className="text-gray-600">검색광고는 세팅 즉시 노출이 시작되며, 보통 1~2주 내에 초기 데이터 수집 후 최적화를 진행합니다. 안정적인 성과는 1~2개월 후부터 기대할 수 있습니다.</p>
            </div>
            <div className="border  p-6">
              <h3 className="font-bold mb-2">Q. 광고비 외에 별도 수수료가 있나요?</h3>
              <p className="text-gray-600">네, 광고 운영 대행 수수료가 별도로 발생합니다. 광고비 규모에 따라 수수료율이 달라지며, 상담 시 자세히 안내해 드립니다.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-orange-500 py-16">
        <div className="mx-auto max-w-6xl px-4 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">검색광고, 지금 시작하세요</h2>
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
