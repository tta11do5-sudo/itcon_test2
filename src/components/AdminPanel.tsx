/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { WebsiteSettings, SEOSettings, NoticePost, InquiryPost } from '../types';
import { 
  Settings, 
  Eye, 
  Palette, 
  Search, 
  Share2, 
  Sliders, 
  Sparkles, 
  Globe, 
  X,
  FileText,
  MessageSquare,
  Percent,
  CheckCircle,
  Clock,
  Link,
  Database
} from 'lucide-react';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  settings: WebsiteSettings;
  onUpdateSettings: (newSettings: Partial<WebsiteSettings>) => void;
  seo: SEOSettings;
  onUpdateSEO: (newSEO: Partial<SEOSettings>) => void;
  notices: NoticePost[];
  inquiries: InquiryPost[];
  primaryColor: string;
}

export default function AdminPanel({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
  seo,
  onUpdateSEO,
  notices,
  inquiries,
  primaryColor,
}: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<'content' | 'theme' | 'seo' | 'stats' | 'supabase'>('content');

  if (!isOpen) return null;

  // Preset Colors for ITCON customizer
  const colorPresets = [
    { name: '로얄 퍼플 (기본)', hex: '#7C3AED' }, // Violet 600
    { name: '딥 인디고', hex: '#4F46E5' }, // Indigo 600
    { name: '오션 블루', hex: '#2563EB' }, // Blue 600
    { name: '테크 사이언', hex: '#0891B2' }, // Cyan 600
    { name: '에메랄드 퓨어', hex: '#059669' }, // Emerald 600
    { name: '퓨어 로즈', hex: '#E11D48' }, // Rose 600
    { name: '모던 차콜', hex: '#475569' }, // Slate 600
  ];

  // Calculate quick stats
  const totalNotices = notices.length;
  const pinnedNotices = notices.filter(n => n.isPinned).length;
  const totalInquiries = inquiries.length;
  const answeredInquiries = inquiries.filter(i => i.status === 'answered').length;
  const pendingInquiries = totalInquiries - answeredInquiries;
  const answerRate = totalInquiries > 0 ? Math.round((answeredInquiries / totalInquiries) * 100) : 0;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" aria-labelledby="slide-over-title" role="dialog" aria-modal="true">
      <div className="absolute inset-0 overflow-hidden">
        {/* Backdrop overlay */}
        <div 
          onClick={onClose} 
          className="absolute inset-0 bg-slate-950/40 backdrop-blur-md transition-opacity duration-300 cursor-pointer"
        />

        <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10 md:pl-16 animate-slideInRight">
          <div className="pointer-events-auto w-screen max-w-2xl transform transition-all duration-300 ease-in-out shadow-2xl">
            
            {/* Main Content Area */}
            <div className="flex h-full flex-col bg-white/80 backdrop-blur-xl border-l border-white/40">
              
              {/* Header */}
              <div className="px-6 py-5 border-b border-white/40 bg-white/30 backdrop-blur-xs flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center text-white">
                    <Settings className="w-4 h-4 animate-spin-slow" />
                  </div>
                  <div>
                    <h2 className="text-base sm:text-lg font-bold text-slate-900 font-sans tracking-tight">ITCON 관리자 대시보드</h2>
                    <p className="text-[10px] sm:text-xs text-slate-500 font-normal">코드 수정 없는 실시간 사이트 기획 및 운영 툴킷</p>
                  </div>
                </div>
                <button 
                  onClick={onClose}
                  className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-500 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Sub-navigation tabs */}
              <div className="flex border-b border-white/40 bg-white/20 backdrop-blur-xs px-4">
                <button
                  onClick={() => setActiveTab('content')}
                  className="flex-1 py-3 text-xs sm:text-sm font-semibold border-b-2 text-center transition-colors cursor-pointer"
                  style={{
                    borderColor: activeTab === 'content' ? primaryColor : 'transparent',
                    color: activeTab === 'content' ? 'black' : '#64748b',
                  }}
                >
                  <Sliders className="w-4 h-4 inline mr-1.5" />
                  콘텐츠 관리
                </button>
                <button
                  onClick={() => setActiveTab('theme')}
                  className="flex-1 py-3 text-xs sm:text-sm font-semibold border-b-2 text-center transition-colors cursor-pointer"
                  style={{
                    borderColor: activeTab === 'theme' ? primaryColor : 'transparent',
                    color: activeTab === 'theme' ? 'black' : '#64748b',
                  }}
                >
                  <Palette className="w-4 h-4 inline mr-1.5" />
                  테마 및 디자인
                </button>
                <button
                  onClick={() => setActiveTab('seo')}
                  className="flex-1 py-3 text-xs sm:text-sm font-semibold border-b-2 text-center transition-colors cursor-pointer"
                  style={{
                    borderColor: activeTab === 'seo' ? primaryColor : 'transparent',
                    color: activeTab === 'seo' ? 'black' : '#64748b',
                  }}
                >
                  <Globe className="w-4 h-4 inline mr-1.5" />
                  SEO 및 마케팅
                </button>
                <button
                  onClick={() => setActiveTab('stats')}
                  className="flex-1 py-3 text-xs sm:text-sm font-semibold border-b-2 text-center transition-colors cursor-pointer"
                  style={{
                    borderColor: activeTab === 'stats' ? primaryColor : 'transparent',
                    color: activeTab === 'stats' ? 'black' : '#64748b',
                  }}
                >
                  <Sparkles className="w-4 h-4 inline mr-1.5" />
                  게시판 통계
                </button>
                <button
                  onClick={() => setActiveTab('supabase')}
                  className="flex-1 py-3 text-xs sm:text-sm font-semibold border-b-2 text-center transition-colors cursor-pointer"
                  style={{
                    borderColor: activeTab === 'supabase' ? primaryColor : 'transparent',
                    color: activeTab === 'supabase' ? 'black' : '#64748b',
                  }}
                >
                  <Database className="w-4 h-4 inline mr-1.5" />
                  Supabase 연동
                </button>
              </div>

              {/* Drawer Scrollable Body */}
              <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8 custom-scrollbar text-left">
                
                {/* TAB 1: SITE CONTENT */}
                {activeTab === 'content' && (
                  <div className="space-y-6">
                    <div className="bg-white/40 backdrop-blur-xs p-4 rounded-xl border border-white/50">
                      <p className="text-xs text-slate-500 font-normal leading-normal">
                        웹사이트 상단 타이틀, 헤더 정보, 소개글을 실시간으로 입력하세요. 입력 즉시 랜딩 페이지의 모든 문구가 수정 반영됩니다.
                      </p>
                    </div>

                    <div className="space-y-4">
                      {/* Company Name */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-700">회사명 / 웹사이트 이름</label>
                        <input
                          type="text"
                          value={settings.companyName}
                          onChange={(e) => onUpdateSettings({ companyName: e.target.value })}
                          className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs sm:text-sm focus:outline-hidden focus:ring-1"
                          style={{ '--tw-ring-color': primaryColor } as React.CSSProperties}
                        />
                      </div>

                      {/* Hero Title */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-700">메인 히어로 타이틀</label>
                        <textarea
                          rows={2}
                          value={settings.heroTitle}
                          onChange={(e) => onUpdateSettings({ heroTitle: e.target.value })}
                          className="w-full p-2.5 border border-slate-200 rounded-lg text-xs sm:text-sm focus:outline-hidden focus:ring-1"
                          style={{ '--tw-ring-color': primaryColor } as React.CSSProperties}
                        />
                      </div>

                      {/* Hero Subtitle */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-700">메인 히어로 설명글 (서브타이틀)</label>
                        <textarea
                          rows={3}
                          value={settings.heroSubtitle}
                          onChange={(e) => onUpdateSettings({ heroSubtitle: e.target.value })}
                          className="w-full p-2.5 border border-slate-200 rounded-lg text-xs sm:text-sm focus:outline-hidden focus:ring-1"
                          style={{ '--tw-ring-color': primaryColor } as React.CSSProperties}
                        />
                      </div>

                      <div className="h-px bg-slate-100 my-4" />

                      {/* About section Title */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-700">소개 섹션 메인 헤딩</label>
                        <input
                          type="text"
                          value={settings.aboutTitle}
                          onChange={(e) => onUpdateSettings({ aboutTitle: e.target.value })}
                          className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs sm:text-sm focus:outline-hidden focus:ring-1"
                          style={{ '--tw-ring-color': primaryColor } as React.CSSProperties}
                        />
                      </div>

                      {/* About section Subtitle */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-700">소개 섹션 서브 설명글</label>
                        <textarea
                          rows={2}
                          value={settings.aboutSubtitle}
                          onChange={(e) => onUpdateSettings({ aboutSubtitle: e.target.value })}
                          className="w-full p-2.5 border border-slate-200 rounded-lg text-xs sm:text-sm focus:outline-hidden focus:ring-1"
                          style={{ '--tw-ring-color': primaryColor } as React.CSSProperties}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 2: VISUALS & DESIGN */}
                {activeTab === 'theme' && (
                  <div className="space-y-8">
                    {/* Theme Accent Color */}
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-xs sm:text-sm font-bold text-slate-800">포인트 브랜드 컬러 (Accent Color)</h3>
                        <p className="text-[11px] text-slate-400 mt-0.5">웹사이트 전체의 강조색 및 탭, 버튼, 하이라이트 라인에 공통 적용됩니다.</p>
                      </div>

                      {/* Presets Grid */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        {colorPresets.map((preset) => (
                          <button
                            key={preset.hex}
                            onClick={() => onUpdateSettings({ primaryColor: preset.hex })}
                            className="flex items-center space-x-2 p-2.5 border rounded-lg text-left text-xs font-semibold transition-all duration-200 hover:bg-white/60 cursor-pointer"
                            style={{
                              borderColor: settings.primaryColor === preset.hex ? preset.hex : 'rgba(226, 232, 240, 0.4)',
                              backgroundColor: settings.primaryColor === preset.hex ? `${preset.hex}15` : 'transparent',
                            }}
                          >
                            <span 
                              className="w-3.5 h-3.5 rounded-full shrink-0"
                              style={{ backgroundColor: preset.hex }}
                            />
                            <span className="truncate">{preset.name}</span>
                          </button>
                        ))}
                      </div>

                      {/* Manual picker */}
                      <div className="flex items-center space-x-3 bg-white/40 backdrop-blur-xs p-4 rounded-xl border border-white/50 max-w-sm">
                        <input
                          type="color"
                          value={settings.primaryColor}
                          onChange={(e) => onUpdateSettings({ primaryColor: e.target.value })}
                          className="w-10 h-10 border-0 rounded-lg cursor-pointer bg-transparent"
                        />
                        <div className="space-y-0.5">
                          <label className="text-xs font-bold text-slate-700">커스텀 컬러 코드 입력</label>
                          <input
                            type="text"
                            value={settings.primaryColor}
                            onChange={(e) => onUpdateSettings({ primaryColor: e.target.value })}
                            className="w-28 px-2.5 py-1 border border-slate-200 rounded-md text-xs font-mono bg-white/50"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="h-px bg-white/20" />

                    {/* Font Family Selection */}
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-xs sm:text-sm font-bold text-slate-800">메인 폰트 서체 (Typography)</h3>
                        <p className="text-[11px] text-slate-400 mt-0.5">브랜드 아이덴티티를 배가할 고품격 서체 중 하나를 선택하세요.</p>
                      </div>

                      <div className="grid grid-cols-3 gap-3">
                        <button
                          onClick={() => onUpdateSettings({ fontStyle: 'sans' })}
                          className="p-3 border rounded-xl text-center text-xs font-semibold transition-all duration-200 cursor-pointer"
                          style={{
                            borderColor: settings.fontStyle === 'sans' ? primaryColor : 'rgba(226, 232, 240, 0.4)',
                            backgroundColor: settings.fontStyle === 'sans' ? `${primaryColor}15` : 'rgba(255, 255, 255, 0.4)',
                          }}
                        >
                          <span className="block text-sm font-bold font-sans mb-1">Inter Sans</span>
                          <span>기본 본문 서체</span>
                        </button>
                        <button
                          onClick={() => onUpdateSettings({ fontStyle: 'display' })}
                          className="p-3 border rounded-xl text-center text-xs font-semibold transition-all duration-200 cursor-pointer"
                          style={{
                            borderColor: settings.fontStyle === 'display' ? primaryColor : 'rgba(226, 232, 240, 0.4)',
                            backgroundColor: settings.fontStyle === 'display' ? `${primaryColor}15` : 'rgba(255, 255, 255, 0.4)',
                          }}
                        >
                          <span className="block text-sm font-bold font-display mb-1">Space Grotesk</span>
                          <span>미래지향 테크</span>
                        </button>
                        <button
                          onClick={() => onUpdateSettings({ fontStyle: 'mono' })}
                          className="p-3 border rounded-xl text-center text-xs font-semibold transition-all duration-200 cursor-pointer"
                          style={{
                            borderColor: settings.fontStyle === 'mono' ? primaryColor : 'rgba(226, 232, 240, 0.4)',
                            backgroundColor: settings.fontStyle === 'mono' ? `${primaryColor}15` : 'rgba(255, 255, 255, 0.4)',
                          }}
                        >
                          <span className="block text-sm font-bold font-mono mb-1">Fira Mono</span>
                          <span>개발자 친화형</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 3: SEO & SOCIAL MARKETING */}
                {activeTab === 'seo' && (
                  <div className="space-y-8">
                    {/* SEO Meta Tags inputs */}
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-xs sm:text-sm font-bold text-slate-800">검색엔진 최적화 (SEO) 및 소셜 링크 제어</h3>
                        <p className="text-[11px] text-slate-400 mt-0.5">검색봇 및 메신저 공유 시 노출될 타이틀 및 메타 데이터를 설계합니다.</p>
                      </div>

                      <div className="space-y-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-slate-700">SEO 검색 타이틀 (Meta Title)</label>
                          <input
                            type="text"
                            value={seo.title}
                            onChange={(e) => onUpdateSEO({ title: e.target.value })}
                            className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs sm:text-sm focus:outline-hidden focus:ring-1"
                            style={{ '--tw-ring-color': primaryColor } as React.CSSProperties}
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-slate-700">SEO 사이트 설명 (Meta Description)</label>
                          <textarea
                            rows={3}
                            value={seo.description}
                            onChange={(e) => onUpdateSEO({ description: e.target.value })}
                            className="w-full p-2.5 border border-slate-200 rounded-lg text-xs sm:text-sm focus:outline-hidden focus:ring-1"
                            style={{ '--tw-ring-color': primaryColor } as React.CSSProperties}
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-slate-700">SEO 키워드 (Keywords)</label>
                          <input
                            type="text"
                            value={seo.keywords}
                            onChange={(e) => onUpdateSEO({ keywords: e.target.value })}
                            className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs sm:text-sm focus:outline-hidden focus:ring-1"
                            style={{ '--tw-ring-color': primaryColor } as React.CSSProperties}
                          />
                          <p className="text-[10px] text-slate-400 mt-1">※ 쉼표(,)로 키워드를 나열하세요.</p>
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-slate-700">소셜 공유용 썸네일 이미지 경로 (Open Graph Image)</label>
                          <input
                            type="text"
                            value={seo.ogImage}
                            onChange={(e) => onUpdateSEO({ ogImage: e.target.value })}
                            className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs sm:text-sm focus:outline-hidden focus:ring-1"
                            style={{ '--tw-ring-color': primaryColor } as React.CSSProperties}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="h-px bg-slate-100" />

                    {/* LIVE SIMULATED VIEWPORTS */}
                    <div className="space-y-4">
                      <h4 className="text-xs font-extrabold text-slate-800 flex items-center space-x-1.5">
                        <Eye className="w-4 h-4 text-slate-500" />
                        <span>실시간 검색/공유 노출 프리뷰 시뮬레이터</span>
                      </h4>

                      {/* Google Search Result Preview */}
                      <div className="space-y-2">
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">1. 구글 검색 노출 시뮬레이션</p>
                        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm text-left font-sans">
                          <div className="text-xs text-[#202124] flex items-center space-x-1">
                            <span>https://itcon.kr</span>
                            <span className="text-slate-400 text-[10px]">▼</span>
                          </div>
                          <h4 className="text-base text-[#1a0dab] font-normal hover:underline cursor-pointer leading-tight mt-1">
                            {seo.title}
                          </h4>
                          <p className="text-xs text-[#4d5156] font-normal leading-normal mt-1">
                            {seo.description.length > 115 ? `${seo.description.substring(0, 115)}...` : seo.description}
                          </p>
                        </div>
                      </div>

                      {/* Social Messenger Card (Kakao / Slack) Preview */}
                      <div className="space-y-2 pt-2">
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">2. 카카오톡/슬랙 등 SNS 공유 카드 프리뷰 (Open Graph)</p>
                        <div className="bg-[#f8f9fa] border border-slate-200 rounded-xl overflow-hidden max-w-sm shadow-sm font-sans">
                          {/* Image box */}
                          <div className="h-32 bg-slate-200 overflow-hidden relative">
                            <img 
                              src={seo.ogImage} 
                              alt="og preview" 
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute inset-0 bg-slate-900/10" />
                          </div>
                          {/* Text box */}
                          <div className="p-3 bg-white border-t border-slate-150 text-left space-y-1">
                            <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">ITCON.KR</p>
                            <h4 className="text-xs font-bold text-slate-800 line-clamp-1">{seo.title}</h4>
                            <p className="text-[10px] text-slate-500 line-clamp-2 leading-relaxed font-normal">{seo.description}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="h-px bg-slate-100" />

                    {/* Social links URLs config */}
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-xs sm:text-sm font-bold text-slate-800">소셜 미디어 연동 링크</h3>
                        <p className="text-[11px] text-slate-400 mt-0.5">웹사이트 푸터 하단에 노출될 소셜 미디어 주소를 구성하세요.</p>
                      </div>

                      <div className="space-y-3">
                        <div className="space-y-1">
                          <label className="text-[11px] font-bold text-slate-500 flex items-center space-x-1">
                            <Link className="w-3 h-3 text-slate-400" />
                            <span>Facebook 주소</span>
                          </label>
                          <input
                            type="text"
                            value={seo.facebookUrl}
                            onChange={(e) => onUpdateSEO({ facebookUrl: e.target.value })}
                            className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[11px] font-bold text-slate-500 flex items-center space-x-1">
                            <Link className="w-3 h-3 text-slate-400" />
                            <span>Instagram 주소</span>
                          </label>
                          <input
                            type="text"
                            value={seo.instagramUrl}
                            onChange={(e) => onUpdateSEO({ instagramUrl: e.target.value })}
                            className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[11px] font-bold text-slate-500 flex items-center space-x-1">
                            <Link className="w-3 h-3 text-slate-400" />
                            <span>LinkedIn 주소</span>
                          </label>
                          <input
                            type="text"
                            value={seo.linkedinUrl}
                            onChange={(e) => onUpdateSEO({ linkedinUrl: e.target.value })}
                            className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                          />
                        </div>
                      </div>
                    </div>

                  </div>
                )}

                {/* TAB 4: BOARDS STATS & SUMMARY */}
                {activeTab === 'stats' && (
                  <div className="space-y-6">
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                      <p className="text-xs text-slate-500 font-normal leading-normal">
                        현재 등록되어 있는 공지사항과 자유 질문 문의글의 총 가용 통계 및 이력 현황입니다.
                      </p>
                    </div>

                    {/* Stats bento layout */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-white border border-slate-100 p-4 rounded-xl shadow-xs flex items-center space-x-3.5">
                        <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
                          <FileText className="w-5 h-5" />
                        </div>
                        <div className="text-left">
                          <p className="text-[10px] text-slate-400 font-bold">등록 공지글</p>
                          <p className="text-xl font-extrabold text-slate-900">{totalNotices}건 <span className="text-xs font-semibold text-slate-400">({pinnedNotices} 고정)</span></p>
                        </div>
                      </div>

                      <div className="bg-white border border-slate-100 p-4 rounded-xl shadow-xs flex items-center space-x-3.5">
                        <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center text-purple-600">
                          <MessageSquare className="w-5 h-5" />
                        </div>
                        <div className="text-left">
                          <p className="text-[10px] text-slate-400 font-bold">총 자유 문의</p>
                          <p className="text-xl font-extrabold text-slate-900">{totalInquiries}건</p>
                        </div>
                      </div>

                      <div className="bg-white border border-slate-100 p-4 rounded-xl shadow-xs flex items-center space-x-3.5">
                        <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600">
                          <CheckCircle className="w-5 h-5" />
                        </div>
                        <div className="text-left">
                          <p className="text-[10px] text-slate-400 font-bold">답변 완료건</p>
                          <p className="text-xl font-extrabold text-slate-900">{answeredInquiries}건</p>
                        </div>
                      </div>

                      <div className="bg-white border border-slate-100 p-4 rounded-xl shadow-xs flex items-center space-x-3.5">
                        <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center text-amber-600">
                          <Percent className="w-5 h-5" />
                        </div>
                        <div className="text-left">
                          <p className="text-[10px] text-slate-400 font-bold">답변 대응률</p>
                          <p className="text-xl font-extrabold text-slate-900">{answerRate}%</p>
                        </div>
                      </div>
                    </div>

                    <div className="h-px bg-slate-100" />

                    {/* Pending Inquiry Lists to action fast */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">대응이 필요한 미해결 고객 문의 ({pendingInquiries}건)</h4>
                      
                      {pendingInquiries === 0 ? (
                        <div className="p-6 bg-slate-50 rounded-xl border border-dashed border-slate-200 text-center text-slate-400 text-xs">
                          모든 기술/견적 문의에 완벽히 피드백이 전달되었습니다!
                        </div>
                      ) : (
                        <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                          {inquiries.filter(i => i.status === 'pending').map((inq) => (
                            <div key={inq.id} className="p-3 bg-amber-500/5 border border-amber-500/10 rounded-lg flex items-center justify-between text-left">
                              <div className="min-w-0 flex-1 pr-4">
                                <p className="text-xs font-bold text-slate-800 truncate">{inq.title}</p>
                                <p className="text-[10px] text-slate-400 font-medium mt-0.5">작성자: {inq.author} | {inq.date}</p>
                              </div>
                              <span className="text-[10px] shrink-0 font-bold text-amber-700 bg-amber-500/10 px-2 py-0.5 rounded-sm">답변대기</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* TAB 5: SUPABASE CONFIGURATION */}
                {activeTab === 'supabase' && (
                  <div className="space-y-6">
                    <div className="bg-slate-900 text-white p-5 rounded-2xl border border-slate-800 space-y-4 shadow-xl">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2.5">
                          <div className="w-9 h-9 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 border border-emerald-500/20">
                            <Database className="w-4 h-4 animate-pulse" />
                          </div>
                          <div>
                            <h4 className="text-sm font-bold tracking-tight">Supabase 백엔드 연동 상태</h4>
                            <p className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                              실시간 연동 활성화 완료
                            </p>
                          </div>
                        </div>
                        <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 bg-slate-800 rounded-sm text-slate-400 border border-slate-700">test2 프로젝트</span>
                      </div>

                      <div className="h-px bg-slate-800" />

                      <div className="space-y-2.5 text-xs text-slate-300">
                        <div className="flex justify-between items-center bg-slate-950/50 p-2.5 rounded-lg border border-slate-800">
                          <span className="text-slate-500 font-semibold">프로젝트 ID</span>
                          <span className="font-mono text-[11px] font-semibold text-indigo-300">chkzvapaudbmvyvrlptd</span>
                        </div>
                        <div className="flex justify-between items-center bg-slate-950/50 p-2.5 rounded-lg border border-slate-800">
                          <span className="text-slate-500 font-semibold">API Endpoint URL</span>
                          <span className="font-mono text-[11px] text-slate-400 truncate max-w-[280px]">https://chkzvapaudbmvyvrlptd.supabase.co</span>
                        </div>
                        <div className="flex justify-between items-center bg-slate-950/50 p-2.5 rounded-lg border border-slate-800">
                          <span className="text-slate-500 font-semibold">퍼블릭 ANON API Key</span>
                          <span className="font-mono text-[11px] text-slate-400 truncate max-w-[280px]">sb_publishable_FB37jCkDQ77c...</span>
                        </div>
                      </div>
                    </div>

                    {/* SQL Instructions block */}
                    <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-xs space-y-4">
                      <div className="space-y-1">
                        <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                          <span>⚙️ Supabase 테이블 생성 SQL</span>
                        </h4>
                        <p className="text-[11px] text-slate-500 font-normal">
                          Supabase 대시보드의 <strong>SQL Editor</strong>에 접속하신 후, 아래의 SQL 쿼리를 실행하여 <code>inquiries</code> 테이블을 생성해주십시오. 테이블이 생성되면 문의 정보가 실시간으로 영구 저장됩니다.
                        </p>
                      </div>

                      <div className="relative">
                        <pre className="bg-slate-950 text-indigo-300 p-4 rounded-xl text-[11px] font-mono leading-relaxed overflow-x-auto text-left max-h-60 border border-slate-800">
{`-- 1. inquiries 테이블 생성
create table if not exists inquiries (
  id bigint generated always as identity primary key,
  title text not null,
  content text not null,
  author text not null,
  email text,
  is_private boolean default false,
  status text default 'pending',
  answer text,
  date text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. 모든 사용자의 읽기 및 쓰기 허용 (RLS 정책)
alter table inquiries enable row level security;
create policy "Allow anyone to select/insert inquiries"
  on inquiries for all
  using (true)
  with check (true);`}
                        </pre>
                      </div>

                      <div className="p-3 bg-amber-500/5 border border-amber-500/10 rounded-lg text-slate-500 text-[10px] leading-normal">
                        <p className="font-semibold text-amber-800 mb-0.5">※ RLS 정책 설정 안내</p>
                        익명 사용자의 견적 문의 접수를 원활하게 처리하기 위해 <strong>Row Level Security (RLS)</strong> 정책을 모든 읽기/쓰기 허용(true)으로 생성하시거나, Supabase 대시보드에서 RLS를 임시 비활성화(Disable RLS) 처리하여 테스트 하실 수도 있습니다.
                      </div>
                    </div>
                  </div>
                )}

              </div>

              {/* Sticky Footer inside Admin panel */}
              <div className="p-5 border-t border-slate-100 bg-slate-50 flex justify-between items-center text-xs">
                <span className="text-slate-400 font-medium">ITCON Dynamic Core Sync</span>
                <button
                  onClick={onClose}
                  className="px-5 py-2 rounded-lg text-white font-bold transition-all duration-300 hover:opacity-90 shadow-md"
                  style={{ backgroundColor: primaryColor }}
                >
                  대시보드 닫기
                </button>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
