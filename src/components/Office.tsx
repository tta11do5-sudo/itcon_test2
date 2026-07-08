/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MapPin, Phone, Printer, Clock, Navigation, Map, Shield, Compass, Train, Bus, Car } from 'lucide-react';

interface OfficeProps {
  primaryColor: string;
}

export default function Office({ primaryColor }: OfficeProps) {
  const historyItems = [
    {
      year: '2018',
      title: 'KT매니지드 사업 협정 및 특허 출원',
      description: '• KT매니지드 사업 협정 체결\n• 정보통신공사업 등록 및 특허 출원중'
    },
    {
      year: '2012',
      title: '글로벌 파트너십 구축 및 유통 파트너십',
      description: '• HP 채널 파트너 등록\n• 연구 개발 전담부서 개설 및 와이즈기가 NAS 총판계약 체결'
    },
    {
      year: '2010',
      title: '사업 인프라 확장 및 공식 등록',
      description: '• 통신판매업 신고 완료\n• 소프트웨어 사업자 공식 등록'
    },
    {
      year: '2008',
      title: '기술 혁신 벤처인증 및 파트너 지정',
      description: '• 벤처기업인증 획득\n• Dell International 시스템 통합 사업지 지정 및 Fortinet Korea 공식 협력사 계약 체결'
    },
    {
      year: '2007',
      title: '주식회사 아이티콘 법인 설립',
      description: '• 주식회사 아이티콘 설립\n• 정예 서버 엔지니어 5인으로 경원대학교 창업센터에서 본사 설립 및 데이터 전담 유지보수 서비스 개시'
    }
  ];

  const address = '서울시 영등포구 양평로21길 26 아이에스BIZ타워 26층 2601호';
  const kakaoMapSearchUrl = `https://map.kakao.com/?q=${encodeURIComponent(address)}`;
  const kakaoMapDirectionsUrl = `https://map.kakao.com/link/to/주식회사ITCON,37.537244,126.89265`;
  const naverMapUrl = `https://map.naver.com/v5/search/${encodeURIComponent(address)}`;

  return (
    <section className="bg-transparent py-24 relative" id="company">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4 animate-fadeIn">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-white/60 backdrop-blur-xs border border-white/45 rounded-full shadow-xs">
            <span className="flex h-1.5 w-1.5 rounded-full animate-ping" style={{ backgroundColor: primaryColor }} />
            <span className="text-[11px] font-bold text-slate-500 tracking-wider uppercase">Company Profile & HQ</span>
          </div>
          <h2 className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            회사 소개 및 오피스 안내
          </h2>
          <p className="text-sm sm:text-base text-slate-500 max-w-2xl mx-auto font-normal leading-relaxed">
            최상의 엔터프라이즈 클라우드 및 스토리지 솔루션을 개발하는 ITCON의 기업 비전과 최첨단 R&D 센터 및 찾아오시는 길을 소개합니다.
          </p>
        </div>

        {/* History (연혁) Section */}
        <div className="bg-white/60 backdrop-blur-md rounded-3xl border border-white/50 p-6 sm:p-8 shadow-sm mb-20">
          <div className="border-b border-slate-100 pb-5 mb-8 text-left">
            <h3 className="font-bold text-lg sm:text-xl text-slate-950 flex items-center space-x-2">
              <span className="p-1.5 rounded-lg bg-slate-100 mr-1 flex items-center justify-center">
                <Clock className="w-5 h-5 animate-pulse" style={{ color: primaryColor }} />
              </span>
              <span>아이티콘 주요 연혁</span>
            </h3>
            <p className="text-xs text-slate-400 mt-1">ITCON이 걸어온 기술 혁신과 끊임없는 도전의 역사입니다.</p>
          </div>

          <div className="relative border-l border-slate-200 ml-4 md:ml-8 space-y-8 pb-4 text-left">
            {historyItems.map((item, idx) => (
              <div key={idx} className="relative pl-8 md:pl-10 group">
                {/* Timeline dot */}
                <div 
                  className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-4 border-white shadow-xs transition-all duration-300 group-hover:scale-125"
                  style={{ 
                    backgroundColor: idx === 0 ? primaryColor : '#94A3B8',
                    borderColor: '#FFFFFF',
                    boxShadow: idx === 0 ? `0 0 0 4px ${primaryColor}20` : '0 2px 4px rgba(0,0,0,0.05)'
                  }}
                />

                <div className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6">
                  {/* Year info */}
                  <div className="md:col-span-3">
                    <span 
                      className="inline-block text-lg font-extrabold font-mono tracking-tight"
                      style={{ color: idx === 0 ? primaryColor : '#475569' }}
                    >
                      {item.year}
                    </span>
                  </div>

                  {/* Details */}
                  <div className="md:col-span-9 space-y-1">
                    <h4 className="font-bold text-sm sm:text-base text-slate-900 group-hover:text-slate-950 transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-500 font-normal leading-relaxed whitespace-pre-line">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Maps and Transport Integration Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Interactive Map Block (Left 7 Columns) */}
          <div className="lg:col-span-7 bg-white/60 backdrop-blur-md rounded-3xl border border-white/50 p-6 shadow-sm flex flex-col justify-between space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div className="text-left space-y-1">
                <h3 className="font-bold text-base sm:text-lg text-slate-950 flex items-center space-x-2">
                  <Map className="w-5 h-5 text-slate-500" />
                  <span>실시간 오피스 상세 지도</span>
                </h3>
                <p className="text-xs text-slate-400">마우스 드래그와 휠 줌을 통해 주변 교통망을 탐색할 수 있습니다.</p>
              </div>

              {/* Status Badge */}
              <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 text-[10px] font-bold border border-amber-100">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                <span>카카오맵 연동 완료</span>
              </span>
            </div>

            {/* Interactive OpenStreetMap Embed as core interactive display */}
            <div className="w-full h-[320px] sm:h-[380px] rounded-2xl overflow-hidden border border-slate-200/60 shadow-inner relative">
              <iframe 
                src="https://www.openstreetmap.org/export/embed.html?bbox=126.8850%2C37.5330%2C126.9002%2C37.5415&amp;layer=mapnik&amp;marker=37.537244%2C126.89265" 
                className="w-full h-full border-0 rounded-2xl"
                title="ITCON Office Location Map"
              />
              {/* Styled Overlay Float */}
              <div className="absolute top-4 left-4 p-3.5 bg-white/90 backdrop-blur-md border border-slate-200/60 shadow-lg rounded-xl text-left space-y-1.5 max-w-xs pointer-events-auto">
                <p className="text-[11px] font-bold text-slate-900 flex items-center space-x-1">
                  <MapPin className="w-3.5 h-3.5" style={{ color: '#EAB308' }} />
                  <span>주식회사 ITCON (본사)</span>
                </p>
                <p className="text-[10px] text-slate-500 font-medium leading-normal">
                  서울시 영등포구 양평로21길 26 아이에스BIZ타워 26층 2601호
                </p>
              </div>
            </div>

            {/* Core Action Linkages to Naver Maps and Kakao Map */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <a 
                href={kakaoMapDirectionsUrl}
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 py-3 px-4 rounded-xl text-xs font-bold text-slate-950 shadow-xs transition-all hover:brightness-105 active:scale-98"
                style={{ backgroundColor: '#FEE500' }} // Kakao Yellow Brand Color
              >
                <Navigation className="w-4 h-4 text-slate-950" />
                <span>카카오맵 길찾기</span>
              </a>
              <a 
                href={kakaoMapSearchUrl}
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 py-3 px-4 rounded-xl text-xs font-bold bg-white hover:bg-slate-50 border border-slate-200 shadow-xs transition-all text-slate-700 hover:text-slate-900"
              >
                <Map className="w-4 h-4 text-amber-500" />
                <span>카카오맵 크게보기</span>
              </a>
              <a 
                href={naverMapUrl}
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 py-3 px-4 rounded-xl text-xs font-bold text-white shadow-xs transition-all hover:brightness-105 active:scale-98"
                style={{ backgroundColor: '#03C75A' }} // Naver Green Brand Color
              >
                <Compass className="w-4 h-4" />
                <span>네이버 지도 바로가기</span>
              </a>
            </div>
          </div>

          {/* Transport Information Block (Right 5 Columns) */}
          <div className="lg:col-span-5 bg-white/60 backdrop-blur-md rounded-3xl border border-white/50 p-6 sm:p-8 shadow-sm flex flex-col justify-between text-left">
            <div className="space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <h3 className="font-bold text-base sm:text-lg text-slate-950">교통 및 오시는 길 안내</h3>
                <p className="text-xs text-slate-400">지하철, 버스 및 개인 자가용으로 오시는 구체적인 가이드입니다.</p>
              </div>

              {/* Contact Information Cards */}
              <div className="grid grid-cols-1 gap-3.5 bg-slate-50/70 p-4.5 rounded-2xl border border-slate-100">
                <div className="flex items-center space-x-3.5 text-xs">
                  <div className="w-8 h-8 rounded-lg bg-white shadow-xs border border-slate-100 flex items-center justify-center">
                    <Phone className="w-4 h-4 text-slate-500" />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold leading-none">본사 기술지원 및 대표전화</p>
                    <p className="text-slate-800 font-bold font-mono mt-1">02-2070-3200</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3.5 text-xs">
                  <div className="w-8 h-8 rounded-lg bg-white shadow-xs border border-slate-100 flex items-center justify-center">
                    <Printer className="w-4 h-4 text-slate-500" />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold leading-none">팩스 번호 (FAX)</p>
                    <p className="text-slate-800 font-bold font-mono mt-1">02-2070-3210</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3.5 text-xs">
                  <div className="w-8 h-8 rounded-lg bg-white shadow-xs border border-slate-100 flex items-center justify-center">
                    <Clock className="w-4 h-4 text-slate-500" />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold leading-none">방문 및 지원 상시 접수</p>
                    <p className="text-slate-800 font-bold mt-1">평일 09:00 ~ 18:00 (주말/공휴일 휴무)</p>
                  </div>
                </div>
              </div>

              {/* Travel Instructions */}
              <div className="space-y-4">
                
                {/* Subway */}
                <div className="flex items-start space-x-3 text-xs">
                  <div className="w-7 h-7 rounded-full bg-orange-500 text-white flex items-center justify-center shrink-0 shadow-xs font-bold font-sans">
                    <Train className="w-3.5 h-3.5" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-bold text-slate-900">지하철 이용 시 (9호선 선유도역)</p>
                    <p className="text-slate-500 leading-normal">
                      **9호선 선유도역 5번 출구**로 진출하신 후, 한신아파트 방면으로 약 350m 도보 이동 (도보 약 5분 소요). 아이에스BIZ타워 26층 엘리베이터 홀을 이용해 주십시오.
                    </p>
                  </div>
                </div>

                {/* Bus */}
                <div className="flex items-start space-x-3 text-xs">
                  <div className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-xs font-bold">
                    <Bus className="w-3.5 h-3.5" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-bold text-slate-900">버스 이용 시 (한신아파트 정류장)</p>
                    <p className="text-slate-500 leading-normal">
                      **한신아파트·선유도역 정류장** 하차 후 도보 2분.<br/>
                      - 간선버스: **605번**<br/>
                      - 지선버스: **5620번**, **6620번**, **6514번**
                    </p>
                  </div>
                </div>

                {/* Car */}
                <div className="flex items-start space-x-3 text-xs">
                  <div className="w-7 h-7 rounded-full bg-teal-600 text-white flex items-center justify-center shrink-0 shadow-xs font-bold">
                    <Car className="w-3.5 h-3.5" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-bold text-slate-900">자가용 이용 시 (방문객 무료 주차)</p>
                    <p className="text-slate-500 leading-normal">
                      내비게이션에 **"아이에스BIZ타워"** 또는 **"양평로21길 26"** 검색. 건물 지하 1층~4층 주차 타워에 편리한 주차가 가능합니다. (기술 상담 및 방문 시 **무료 주차 등록 지원**).
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Support Message */}
            <p className="text-[11px] text-slate-400 font-medium leading-relaxed mt-6 border-t border-slate-100 pt-4.5">
              ※ 현장 장비 테스트 및 도입 실무 협의를 위해 데모 룸을 방문하고자 하실 경우, 방문 전 **고객지원 게시판**이나 **기술문의 전화**를 통해 일정을 미리 확정해주시면 맞춤 엔지니어가 준비하겠습니다.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
