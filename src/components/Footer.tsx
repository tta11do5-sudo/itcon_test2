/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Facebook, Instagram, Linkedin, Shield, Info, HelpCircle } from 'lucide-react';
import Logo from './Logo';

interface FooterProps {
  companyName: string;
  primaryColor: string;
  facebookUrl: string;
  instagramUrl: string;
  linkedinUrl: string;
}

export default function Footer({
  companyName,
  primaryColor,
  facebookUrl,
  instagramUrl,
  linkedinUrl,
}: FooterProps) {
  return (
    <footer className="bg-slate-950 text-slate-300 py-16 border-t border-white/10 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4 text-left">
            <Logo primaryColor={primaryColor} lightMode={false} />
            <p className="text-xs text-slate-300 font-normal leading-relaxed pt-1">
              ITCON은 기업용 고성능 서버 하드웨어 및 안전한 대용량 하이브리드 클라우드 스토리지 어플리케이션 솔루션을 구축하는 신뢰의 기업입니다.
            </p>
            {/* Social icons */}
            <div className="flex space-x-4 pt-2">
              {facebookUrl && (
                <a 
                  href={facebookUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-8 h-8 rounded-full bg-slate-900 hover:bg-slate-850 text-slate-300 hover:text-white flex items-center justify-center transition-colors border border-white/5"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              )}
              {instagramUrl && (
                <a 
                  href={instagramUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-8 h-8 rounded-full bg-slate-900 hover:bg-slate-850 text-slate-300 hover:text-white flex items-center justify-center transition-colors border border-white/5"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              )}
              {linkedinUrl && (
                <a 
                  href={linkedinUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-8 h-8 rounded-full bg-slate-900 hover:bg-slate-850 text-slate-300 hover:text-white flex items-center justify-center transition-colors border border-white/5"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
 
          {/* Quick Links Column */}
          <div className="md:col-span-2 space-y-4 text-left">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">바로가기</h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <a href="#home" className="hover:text-white transition-colors">홈 화면</a>
              </li>
              <li>
                <a href="#solutions" className="hover:text-white transition-colors">기술 및 솔루션</a>
              </li>
              <li>
                <a href="#board" className="hover:text-white transition-colors">고객지원 게시판</a>
              </li>
            </ul>
          </div>
 
          {/* Corporate Information Column (Required exactly) */}
          <div className="md:col-span-6 space-y-4 text-left md:pl-6 border-t md:border-t-0 md:border-l border-white/10 pt-8 md:pt-0">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest flex items-center space-x-1.5">
              <Info className="w-4 h-4 text-slate-400" />
              <span>기업 상세 정보</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-xs">
              <p className="flex flex-col">
                <span className="text-slate-400 font-semibold">대표자</span>
                <span className="text-slate-100 font-medium mt-0.5">이준형</span>
              </p>
              <p className="flex flex-col">
                <span className="text-slate-400 font-semibold">사업자등록번호</span>
                <span className="text-slate-100 font-medium mt-0.5">114-86-61445</span>
              </p>
              <p className="flex flex-col sm:col-span-2">
                <span className="text-slate-400 font-semibold">주소</span>
                <span className="text-slate-100 font-medium mt-0.5 leading-normal">
                  서울시 영등포구 양평로21길 26 아이에스BIZ타워 26층 2601호
                </span>
              </p>
              <p className="flex flex-col">
                <span className="text-slate-400 font-semibold">대표전화</span>
                <span className="text-slate-100 font-medium mt-0.5 hover:text-white transition-colors">
                  <a href="tel:02-2070-3200">02-2070-3200</a>
                </span>
              </p>
              <p className="flex flex-col">
                <span className="text-slate-400 font-semibold">팩스 (FAX)</span>
                <span className="text-slate-100 font-medium mt-0.5">02-2070-3210</span>
              </p>
              <p className="flex flex-col sm:col-span-2">
                <span className="text-slate-400 font-semibold">영업 및 솔루션 기술문의</span>
                <span className="text-slate-100 font-medium mt-0.5 font-mono hover:text-white transition-colors">
                  <a href="mailto:sales@itcon.kr">sales@itcon.kr</a>
                </span>
              </p>
            </div>
          </div>
 
        </div>
 
        {/* Divider */}
        <div className="h-px bg-white/10 my-10" />
 
        {/* Bottom copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400 font-medium text-center sm:text-left">
          <p>© 2026 ITCON Corp. All Rights Reserved. Designed for Enterprise Infrastructure.</p>
          <div className="flex space-x-4">
            <span className="hover:text-slate-200 cursor-pointer">이용약관</span>
            <span className="text-slate-600">|</span>
            <span className="hover:text-slate-200 cursor-pointer font-bold text-slate-300">개인정보처리방침</span>
          </div>
        </div>
 
      </div>
    </footer>
  );
}
