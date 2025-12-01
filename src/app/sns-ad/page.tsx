import { Instagram, CheckCircle, Users, Video, Heart, BarChart3, Target, Zap } from "lucide-react";

export default function SnsAdPage() {
  return (
    <>
      {/* 히어로 */}
      <section className="bg-orange-500 py-16">
        <div className="mx-auto max-w-6xl px-4 text-center text-white">
          <Instagram className="mx-auto mb-4 h-16 w-16" />
          <h1 className="text-4xl font-bold mb-2">SNS광고</h1>
          <p className="text-xl">Social Media Advertising</p>
        </div>
      </section>

      {/* 소개 */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">SNS광고란?</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                SNS광고는 인스타그램, 페이스북, 유튜브, 틱톡 등 소셜미디어 플랫폼을
                활용한 타겟 광고입니다. 수억 명의 사용자가 매일 이용하는 플랫폼에서
                정밀한 타겟팅으로 잠재 고객에게 도달합니다.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                사용자의 관심사, 행동 패턴, 인구통계 정보를 기반으로 정밀한 타겟팅이
                가능하며, 이미지, 동영상, 스토리, 릴스 등 다양한 형태의 광고를
                집행할 수 있습니다.
              </p>
              <p className="text-gray-600 leading-relaxed">
                오렌지향기는 플랫폼별 특성을 반영한 맞춤 전략으로
                최대의 광고 효과를 도출합니다.
              </p>
            </div>
            <div className="bg-gray-100  p-8">
              <h3 className="text-xl font-bold mb-4">지원 플랫폼</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-orange-500" />
                  <span>인스타그램 (피드, 스토리, 릴스)</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-orange-500" />
                  <span>페이스북 (피드, 스토리, 메신저)</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-orange-500" />
                  <span>유튜브 (인스트림, 디스커버리, 쇼츠)</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-orange-500" />
                  <span>틱톡 (인피드, 브랜드 테이크오버)</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-orange-500" />
                  <span>카카오 (카카오톡, 카카오스토리)</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 특징 */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-center mb-12">SNS광고의 특징</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white  p-6 shadow-sm">
              <Target className="w-12 h-12 text-orange-500 mb-4" />
              <h3 className="text-xl font-bold mb-2">정밀 타겟팅</h3>
              <p className="text-gray-600">
                연령, 성별, 지역, 관심사, 행동 등 다양한 조건으로
                원하는 고객에게만 광고를 노출합니다.
              </p>
            </div>
            <div className="bg-white  p-6 shadow-sm">
              <Heart className="w-12 h-12 text-orange-500 mb-4" />
              <h3 className="text-xl font-bold mb-2">높은 참여율</h3>
              <p className="text-gray-600">
                좋아요, 댓글, 공유 등 사용자 참여를 유도하여
                브랜드와 고객 간의 관계를 강화합니다.
              </p>
            </div>
            <div className="bg-white  p-6 shadow-sm">
              <Video className="w-12 h-12 text-orange-500 mb-4" />
              <h3 className="text-xl font-bold mb-2">다양한 포맷</h3>
              <p className="text-gray-600">
                이미지, 동영상, 스토리, 릴스, 캐러셀 등
                다양한 형태로 창의적인 광고가 가능합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 플랫폼별 특징 */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-center mb-12">플랫폼별 특징</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="border  p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500  flex items-center justify-center">
                  <Instagram className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold">인스타그램</h3>
              </div>
              <p className="text-gray-600 mb-3">시각적 콘텐츠에 최적화된 플랫폼으로 20-40대 여성 타겟에 효과적입니다.</p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• 피드 광고, 스토리 광고, 릴스 광고</li>
                <li>• 쇼핑 태그 연동 가능</li>
                <li>• 인플루언서 마케팅 연계</li>
              </ul>
            </div>
            <div className="border  p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-blue-600  flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold">페이스북</h3>
              </div>
              <p className="text-gray-600 mb-3">가장 상세한 타겟팅이 가능하며 30-50대 타겟에 효과적입니다.</p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• 상세한 관심사 타겟팅</li>
                <li>• 리드 생성 광고</li>
                <li>• 유사 타겟 생성</li>
              </ul>
            </div>
            <div className="border  p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-red-600  flex items-center justify-center">
                  <Video className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold">유튜브</h3>
              </div>
              <p className="text-gray-600 mb-3">동영상 콘텐츠를 통한 스토리텔링에 최적화된 플랫폼입니다.</p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• 스킵 가능/불가능 인스트림 광고</li>
                <li>• 유튜브 쇼츠 광고</li>
                <li>• 디스커버리 광고</li>
              </ul>
            </div>
            <div className="border  p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-black  flex items-center justify-center">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold">틱톡</h3>
              </div>
              <p className="text-gray-600 mb-3">MZ세대 타겟에 최적화된 숏폼 비디오 플랫폼입니다.</p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• 인피드 광고</li>
                <li>• 해시태그 챌린지</li>
                <li>• 브랜드 이펙트</li>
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
              <h3 className="font-bold mb-2">전략 수립</h3>
              <p className="text-sm text-gray-600">타겟 분석, 플랫폼 선정, KPI 설정</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-500 text-white  flex items-center justify-center text-2xl font-bold mx-auto mb-4">2</div>
              <h3 className="font-bold mb-2">크리에이티브 제작</h3>
              <p className="text-sm text-gray-600">플랫폼별 최적화 소재 제작</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-500 text-white  flex items-center justify-center text-2xl font-bold mx-auto mb-4">3</div>
              <h3 className="font-bold mb-2">광고 집행</h3>
              <p className="text-sm text-gray-600">타겟팅 설정, 입찰 전략, A/B 테스트</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-500 text-white  flex items-center justify-center text-2xl font-bold mx-auto mb-4">4</div>
              <h3 className="font-bold mb-2">최적화 & 리포팅</h3>
              <p className="text-sm text-gray-600">성과 분석, 지속적 최적화, 월간 리포트</p>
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
              <h3 className="font-bold mb-2">Q. 어떤 플랫폼이 우리 업종에 맞나요?</h3>
              <p className="text-gray-600">업종과 타겟 고객에 따라 적합한 플랫폼이 다릅니다. 상담을 통해 업종 분석 후 최적의 플랫폼을 추천드립니다. 일반적으로 B2C는 인스타그램/페이스북, MZ세대는 틱톡, 동영상 콘텐츠는 유튜브가 효과적입니다.</p>
            </div>
            <div className="border  p-6">
              <h3 className="font-bold mb-2">Q. 광고 소재도 제작해 주시나요?</h3>
              <p className="text-gray-600">네, 전문 디자이너와 영상 편집자가 플랫폼별 최적화된 광고 소재를 제작해 드립니다. 이미지, 동영상, 모션 그래픽 등 다양한 형태의 소재 제작이 가능합니다.</p>
            </div>
            <div className="border  p-6">
              <h3 className="font-bold mb-2">Q. 인플루언서 마케팅도 가능한가요?</h3>
              <p className="text-gray-600">네, SNS 광고와 연계한 인플루언서 마케팅도 진행 가능합니다. 업종에 맞는 인플루언서 섭외부터 콘텐츠 기획, 성과 측정까지 통합 관리해 드립니다.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-orange-500 py-16">
        <div className="mx-auto max-w-6xl px-4 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">SNS광고로 고객과 소통하세요</h2>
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
