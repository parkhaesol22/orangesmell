import { Target, CheckCircle, DollarSign, TrendingUp, Shield, BarChart3, Users, Zap } from "lucide-react";

export default function CpaAdPage() {
  return (
    <>
      {/* 히어로 */}
      <section className="bg-orange-500 py-16">
        <div className="mx-auto max-w-6xl px-4 text-center text-white">
          <Target className="mx-auto mb-4 h-16 w-16" />
          <h1 className="text-4xl font-bold mb-2">CPA광고</h1>
          <p className="text-xl">Cost Per Action</p>
        </div>
      </section>

      {/* 소개 */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">CPA광고란?</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                CPA(Cost Per Action) 광고는 실제 전환(구매, 회원가입, 앱 설치, 상담신청 등)이
                발생했을 때만 비용이 발생하는 성과형 광고입니다.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                노출이나 클릭이 아닌 실제 성과에 대해서만 비용을 지불하므로
                광고 효과를 명확하게 측정할 수 있고, 리스크를 최소화하면서
                효율적인 마케팅 예산 운용이 가능합니다.
              </p>
              <p className="text-gray-600 leading-relaxed">
                오렌지향기는 다양한 CPA 네트워크와의 제휴를 통해
                최적의 성과형 광고 솔루션을 제공합니다.
              </p>
            </div>
            <div className="bg-gray-100  p-8">
              <h3 className="text-xl font-bold mb-4">전환 유형</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-orange-500" />
                  <span>회원가입 (CPA)</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-orange-500" />
                  <span>앱 설치 (CPI)</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-orange-500" />
                  <span>구매 완료 (CPS)</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-orange-500" />
                  <span>상담/견적 신청 (CPL)</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-orange-500" />
                  <span>이벤트 참여</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 특징 */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-center mb-12">CPA광고의 특징</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white  p-6 shadow-sm">
              <DollarSign className="w-12 h-12 text-orange-500 mb-4" />
              <h3 className="text-xl font-bold mb-2">성과 기반 과금</h3>
              <p className="text-gray-600">
                실제 전환이 발생할 때만 비용이 청구되어
                광고비 낭비 없이 효율적인 운영이 가능합니다.
              </p>
            </div>
            <div className="bg-white  p-6 shadow-sm">
              <Shield className="w-12 h-12 text-orange-500 mb-4" />
              <h3 className="text-xl font-bold mb-2">리스크 최소화</h3>
              <p className="text-gray-600">
                성과가 없으면 비용이 발생하지 않아
                광고 집행의 리스크를 최소화할 수 있습니다.
              </p>
            </div>
            <div className="bg-white  p-6 shadow-sm">
              <BarChart3 className="w-12 h-12 text-orange-500 mb-4" />
              <h3 className="text-xl font-bold mb-2">명확한 ROI</h3>
              <p className="text-gray-600">
                전환당 비용이 명확하여 투자 대비 수익률을
                정확하게 계산하고 예측할 수 있습니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CPA vs 다른 광고 비교 */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-center mb-12">광고 과금 방식 비교</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-orange-500 text-white">
                  <th className="p-4 text-left">과금 방식</th>
                  <th className="p-4 text-left">의미</th>
                  <th className="p-4 text-left">과금 시점</th>
                  <th className="p-4 text-left">특징</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-4 font-bold">CPM</td>
                  <td className="p-4">Cost Per Mille</td>
                  <td className="p-4">1,000회 노출당</td>
                  <td className="p-4 text-gray-600">브랜드 인지도 향상에 적합</td>
                </tr>
                <tr className="border-b bg-gray-50">
                  <td className="p-4 font-bold">CPC</td>
                  <td className="p-4">Cost Per Click</td>
                  <td className="p-4">클릭당</td>
                  <td className="p-4 text-gray-600">트래픽 유입에 적합</td>
                </tr>
                <tr className="border-b">
                  <td className="p-4 font-bold">CPA</td>
                  <td className="p-4">Cost Per Action</td>
                  <td className="p-4">전환당</td>
                  <td className="p-4 text-gray-600">실제 성과 달성에 적합</td>
                </tr>
                <tr className="border-b bg-orange-50">
                  <td className="p-4 font-bold text-orange-500">CPS</td>
                  <td className="p-4">Cost Per Sale</td>
                  <td className="p-4">구매당</td>
                  <td className="p-4 text-gray-600">이커머스에 최적화</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 적합한 업종 */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-center mb-12">CPA광고가 적합한 업종</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white border  p-6">
              <Zap className="w-10 h-10 text-orange-500 mb-4" />
              <h3 className="font-bold mb-2">앱 서비스</h3>
              <p className="text-sm text-gray-600">앱 설치, 회원가입, 첫 구매 등 명확한 전환 목표가 있는 앱 서비스</p>
            </div>
            <div className="bg-white border  p-6">
              <DollarSign className="w-10 h-10 text-orange-500 mb-4" />
              <h3 className="font-bold mb-2">금융/보험</h3>
              <p className="text-sm text-gray-600">카드 발급, 대출 신청, 보험 가입 등 리드 생성이 중요한 업종</p>
            </div>
            <div className="bg-white border  p-6">
              <Users className="w-10 h-10 text-orange-500 mb-4" />
              <h3 className="font-bold mb-2">교육/학원</h3>
              <p className="text-sm text-gray-600">수강 신청, 상담 예약, 무료 체험 신청 등</p>
            </div>
            <div className="bg-white border  p-6">
              <TrendingUp className="w-10 h-10 text-orange-500 mb-4" />
              <h3 className="font-bold mb-2">이커머스</h3>
              <p className="text-sm text-gray-600">회원가입, 첫 구매, 특정 금액 이상 구매 등</p>
            </div>
            <div className="bg-white border  p-6">
              <Target className="w-10 h-10 text-orange-500 mb-4" />
              <h3 className="font-bold mb-2">게임</h3>
              <p className="text-sm text-gray-600">게임 설치, 튜토리얼 완료, 레벨 달성 등</p>
            </div>
            <div className="bg-white border  p-6">
              <BarChart3 className="w-10 h-10 text-orange-500 mb-4" />
              <h3 className="font-bold mb-2">B2B 서비스</h3>
              <p className="text-sm text-gray-600">데모 신청, 견적 요청, 상담 예약 등 리드 확보</p>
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
              <h3 className="font-bold mb-2">목표 설정</h3>
              <p className="text-sm text-gray-600">전환 목표 정의, 타겟 CPA 설정</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-500 text-white  flex items-center justify-center text-2xl font-bold mx-auto mb-4">2</div>
              <h3 className="font-bold mb-2">트래킹 설정</h3>
              <p className="text-sm text-gray-600">전환 추적 픽셀/SDK 설치</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-500 text-white  flex items-center justify-center text-2xl font-bold mx-auto mb-4">3</div>
              <h3 className="font-bold mb-2">캠페인 집행</h3>
              <p className="text-sm text-gray-600">CPA 네트워크 연동, 광고 집행</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-500 text-white  flex items-center justify-center text-2xl font-bold mx-auto mb-4">4</div>
              <h3 className="font-bold mb-2">성과 정산</h3>
              <p className="text-sm text-gray-600">전환 검수, 성과 정산, 리포팅</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-center mb-12">자주 묻는 질문</h2>
          <div className="space-y-4 max-w-3xl mx-auto">
            <div className="bg-white border  p-6">
              <h3 className="font-bold mb-2">Q. CPA 단가는 어떻게 결정되나요?</h3>
              <p className="text-gray-600">업종, 전환 난이도, 경쟁 상황 등에 따라 CPA 단가가 결정됩니다. 일반적으로 회원가입은 1,000~5,000원, 앱 설치는 2,000~10,000원, 구매 전환은 매출의 5~15% 수준입니다.</p>
            </div>
            <div className="bg-white border  p-6">
              <h3 className="font-bold mb-2">Q. 허위/부정 전환은 어떻게 관리하나요?</h3>
              <p className="text-gray-600">전환 검수 시스템을 통해 IP, 디바이스, 행동 패턴 등을 분석하여 부정 전환을 필터링합니다. 또한, 전환 후 일정 기간 유지되는 유효 전환만 정산하는 방식으로 품질을 관리합니다.</p>
            </div>
            <div className="bg-white border  p-6">
              <h3 className="font-bold mb-2">Q. 최소 집행 기간이나 물량이 있나요?</h3>
              <p className="text-gray-600">네트워크와 캠페인 특성에 따라 다르지만, 일반적으로 최소 1개월 이상, 월 100건 이상의 전환 목표를 권장드립니다. 상담을 통해 적합한 규모를 안내해 드립니다.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-orange-500 py-16">
        <div className="mx-auto max-w-6xl px-4 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">성과로 증명하는 CPA광고</h2>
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
