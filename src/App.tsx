/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { 
  CheckCircle2, 
  ChevronRight, 
  Target, 
  BarChart3, 
  Users, 
  ArrowRight,
  HelpCircle,
  MessageSquare,
  ShieldCheck,
  FileText
} from 'lucide-react';
import { ConsultationFormData, ApiResponse } from './types';

export default function App() {
  const [formData, setFormData] = useState<ConsultationFormData>({
    name: '',
    phone: '',
    targetJob: '',
    mainConcern: '',
    agreedToPrivacy: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ type: 'success' | 'error', message: string } | null>(null);

  const formRef = useRef<HTMLDivElement>(null);

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.agreedToPrivacy) {
      alert("개인정보 수집 및 이용에 동의해주세요.");
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data: ApiResponse = await response.json();
      
      if (data.success) {
        setSubmitStatus({ type: 'success', message: data.message });
        setFormData({ name: '', phone: '', targetJob: '', mainConcern: '', agreedToPrivacy: false });
      } else {
        setSubmitStatus({ type: 'error', message: '오류가 발생했습니다. 다시 시도해주세요.' });
      }
    } catch (error) {
      setSubmitStatus({ type: 'error', message: '서버와의 통신에 실패했습니다.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center bg-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/src/assets/images/hero_career_coaching_1786064720431.jpg" 
            alt="Career Coaching Hero" 
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/50 to-slate-50"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center justify-center gap-4 mb-8">
              <span className="px-4 py-1.5 rounded-full bg-blue-50 text-blue-700 font-bold text-sm tracking-wider uppercase border border-blue-100">
                Incruit x Baro Coaching
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-tight mb-8">
              "취업, 방향을 모르면<br />
              <span className="text-blue-600">속도는 의미가 없습니다.</span>"
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 mb-12 max-w-3xl mx-auto leading-relaxed">
              서류 광탈, 면접 탈락… 이유를 모른 채 스펙만 쌓고 계신가요?<br className="hidden md:block" />
              대한민국 대표 취업포털 인크루트의 방대한 데이터 진단과,<br className="hidden md:block" />
              프리미엄 1:1 취업 컨설팅 바로코칭의 만남.
            </p>
            <p className="text-lg font-medium text-slate-800 mb-12">
              당신의 객관적 위치를 진단하고, 단 1시간 만에 합격의 방향을 찾아드립니다.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={scrollToForm}
              className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-5 rounded-2xl font-bold text-xl shadow-2xl shadow-blue-200 transition-all flex items-center gap-3 mx-auto"
            >
              지금 바로 맞춤형 취업 상담 신청하기
              <ArrowRight className="w-6 h-6" />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Pain Point Section */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6 max-w-6xl">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">이런 고민, 해보신 적 있나요?</h2>
            <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              "내 자소서가 왜 떨어지는지 이유를 모르겠다.",
              "인적성과 필기 전형에서 매번 한계를 느낀다.",
              "처음 접해보는 AI 영상면접, 어떻게 준비할지 막막하다.",
              "내 스펙으로 지원 가능한 직무와 기업이 어디인지 헷갈린다."
            ].map((point, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex items-start gap-5 hover:shadow-md transition-shadow"
              >
                <div className="bg-red-50 p-3 rounded-2xl">
                  <HelpCircle className="w-6 h-6 text-red-500" />
                </div>
                <p className="text-xl font-medium text-slate-700 pt-1">{point}</p>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-20 text-center bg-blue-900 text-white p-12 rounded-[2.5rem] shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <MessageSquare className="w-32 h-32" />
            </div>
            <p className="text-2xl md:text-3xl font-bold mb-0">
              "혼자 고민하지 마세요. 이제 데이터로 진단하고,<br className="hidden md:block" />
              전문가에게 직접 처방받을 때입니다."
            </p>
          </motion.div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black mb-6">
              인크루트 X 바로코칭 <span className="text-blue-600">[합격 처방 패키지]</span>
            </h2>
            <p className="text-xl text-slate-500">객관적 진단부터 확실한 전략까지, 원스톱 취업 솔루션</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Diagnosis */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-slate-50 p-10 rounded-[3rem] border border-slate-200"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="bg-blue-600 p-4 rounded-2xl">
                  <BarChart3 className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">🔍 진단은 인크루트에서 완벽하게!</h3>
                  <p className="text-blue-600 font-bold">[2026 최신판] 인크루트 종합 모의평가</p>
                </div>
              </div>
              <p className="text-lg text-slate-600 mb-8 font-medium">지원자님의 현재 역량을 다각도로 정밀 분석합니다.</p>
              
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-blue-600 mt-1 shrink-0" />
                  <div>
                    <h4 className="font-bold text-xl mb-1">자기소개서 평가</h4>
                    <p className="text-slate-500">직무 적합성 및 키워드 분석을 통한 서류 통과 가능성 점검</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-blue-600 mt-1 shrink-0" />
                  <div>
                    <h4 className="font-bold text-xl mb-1">인적성 & 필기 평가</h4>
                    <p className="text-slate-500">취약 유형 파악 및 보완점 도출을 위한 실전 문항 구성</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-blue-600 mt-1 shrink-0" />
                  <div>
                    <h4 className="font-bold text-xl mb-1">AI 영상면접 평가</h4>
                    <p className="text-slate-500">표정, 시선 처리, 답변 논리성 객관적 지표화 및 AI 분석</p>
                  </div>
                </li>
              </ul>
            </motion.div>

            {/* Prescription */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-orange-50 p-10 rounded-[3rem] border border-orange-200"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="bg-orange-500 p-4 rounded-2xl shadow-lg shadow-orange-200">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">💡 처방은 바로코칭에서 확실하게!</h3>
                  <p className="text-orange-600 font-bold">전문 코치진의 1:1 프리미엄 피드백 컨설팅 (1시간)</p>
                </div>
              </div>
              <p className="text-lg text-slate-600 mb-8 font-medium">결과 데이터를 기반으로 실질적인 합격 전략을 세워드립니다.</p>
              
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-orange-500 mt-1 shrink-0" />
                  <div>
                    <h4 className="font-bold text-xl mb-1">나침반 세우기</h4>
                    <p className="text-slate-500">모의평가 결과를 바탕으로 한 최적의 직무 선택 및 커리어 가이드</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-orange-500 mt-1 shrink-0" />
                  <div>
                    <h4 className="font-bold text-xl mb-1">서류 합격률 UP</h4>
                    <p className="text-slate-500">강점을 극대화하고 약점을 보완하는 자소서 작성 방향성 제시</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-orange-500 mt-1 shrink-0" />
                  <div>
                    <h4 className="font-bold text-xl mb-1">면접 완벽 대비</h4>
                    <p className="text-slate-500">실전 면접 준비 방안 및 멘탈 코칭, 답변 스크립트 첨삭</p>
                  </div>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-orange-500 rounded-full blur-[120px]"></div>
        </div>

        <div className="container mx-auto px-6 max-w-6xl relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">상담부터 코칭까지, 합격으로 가는 4 STEP</h2>
            <div className="w-20 h-1.5 bg-orange-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { 
                step: "01", 
                title: "상담 신청", 
                desc: "하단 폼에 연락처를 남겨주시면, 전문컨설턴트가 연락을 드립니다.",
                icon: <MessageSquare className="w-6 h-6" />
              },
              { 
                step: "02", 
                title: "맞춤 상담 및 결제", 
                desc: "고민을 듣고 패키지 안내를 도와드립니다. (상품가: 200,000원)",
                icon: <ShieldCheck className="w-6 h-6" />
              },
              { 
                step: "03", 
                title: "모의평가 진행", 
                desc: "편하신 시간에 자소서+인적성+필기+AI면접을 응시합니다.",
                icon: <FileText className="w-6 h-6" />
              },
              { 
                step: "04", 
                title: "1:1 전문 코칭", 
                desc: "결과지 분석을 바탕으로 비대면 1:1 피드백을 진행합니다.",
                icon: <Users className="w-6 h-6" />
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative bg-white/10 backdrop-blur-md p-8 rounded-[2.5rem] border border-white/10 group hover:bg-white/20 transition-all"
              >
                <div className="text-orange-500 font-black text-4xl mb-4 opacity-50 group-hover:opacity-100 transition-opacity">
                  {item.step}
                </div>
                <div className="bg-blue-600 w-12 h-12 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-blue-900/50">
                  {item.icon}
                </div>
                <h4 className="text-xl font-bold mb-4">{item.title}</h4>
                <p className="text-slate-400 leading-relaxed">{item.desc}</p>
                {index < 3 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 translate-x-1/2 -translate-y-1/2 z-20">
                    <ChevronRight className="w-8 h-8 text-white/20" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section ref={formRef} className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">더 이상 돌아가지 마세요.</h2>
            <p className="text-xl text-slate-600">전문 컨설턴트와의 통화로 합격의 첫 단추를 꿰어보세요!</p>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white rounded-[3rem] p-10 md:p-14 shadow-2xl border border-slate-100"
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-3 ml-2">이름</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="홍길동"
                    className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-3 ml-2">연락처</label>
                  <input 
                    type="tel" 
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    placeholder="010-0000-0000"
                    className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-3 ml-2">목표 기업/직무 (선택)</label>
                <input 
                  type="text" 
                  value={formData.targetJob}
                  onChange={(e) => setFormData({...formData, targetJob: e.target.value})}
                  placeholder="예: 삼성전자 마케팅, IT 개발직 등"
                  className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-3 ml-2">현재 가장 큰 취업 고민 (택 1)</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {['서류', '인적성', '면접', '직무설정'].map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setFormData({...formData, mainConcern: option as any})}
                      className={`py-4 rounded-2xl font-bold transition-all border-2 ${
                        formData.mainConcern === option 
                        ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-200' 
                        : 'bg-slate-50 text-slate-500 border-slate-100 hover:border-blue-200'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3 py-4">
                <input 
                  type="checkbox" 
                  id="privacy"
                  checked={formData.agreedToPrivacy}
                  onChange={(e) => setFormData({...formData, agreedToPrivacy: e.target.checked})}
                  className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                />
                <label htmlFor="privacy" className="text-slate-600 cursor-pointer select-none">
                  개인정보 수집 및 이용에 동의합니다. 
                  <button type="button" className="text-blue-600 underline ml-2 hover:text-blue-800">상세보기</button>
                </label>
              </div>

              {submitStatus && (
                <div className={`p-4 rounded-2xl text-center font-bold ${
                  submitStatus.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                }`}>
                  {submitStatus.message}
                </div>
              )}

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white py-6 rounded-[2rem] font-black text-2xl shadow-2xl shadow-blue-200 transition-all flex items-center justify-center gap-3"
              >
                {isSubmitting ? (
                  <div className="w-8 h-8 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>무료 사전 상담 신청하기 <ArrowRight className="w-8 h-8" /></>
                )}
              </motion.button>

              <p className="text-center text-slate-400 text-sm">
                💡 상담 신청을 남겨주시면 영업일 기준 1~2일 내에<br />
                바로코칭 전문컨설턴트가 순차적으로 연락을 드립니다.
              </p>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-slate-50 border-t border-slate-200">
        <div className="container mx-auto px-6 text-center text-slate-400">
          <div className="flex justify-center items-center gap-6 mb-6">
            <span className="font-bold text-slate-600">Incruit</span>
            <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
            <span className="font-bold text-slate-600">Baro Coaching</span>
          </div>
          <p className="text-sm">© 2026 인크루트 x 바로코칭 합격 처방 패키지. All rights reserved.</p>
        </div>
      </footer>

      {/* Sticky Bottom Bar (Mobile only) */}
      <div className="md:hidden fixed bottom-0 left-0 w-full p-4 z-50">
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={scrollToForm}
          className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold shadow-2xl flex items-center justify-center gap-2"
        >
          무료 상담 신청하기
          <ArrowRight className="w-5 h-5" />
        </motion.button>
      </div>
    </div>
  );
}
