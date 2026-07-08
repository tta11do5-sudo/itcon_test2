/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Menu, X, Settings, ShieldAlert, MonitorCheck, HelpCircle, LogIn, LogOut, User as UserIcon } from 'lucide-react';
import Logo from './Logo';
import { User } from '../types';

interface NavbarProps {
  companyName: string;
  primaryColor: string;
  isAdminMode: boolean;
  setIsAdminMode: (isAdmin: boolean) => void;
  activeSection: string;
  setActiveSection: (section: string) => void;
  currentUser: User | null;
  onLogout: () => void;
  onOpenAuthModal: () => void;
}

export default function Navbar({
  companyName,
  primaryColor,
  isAdminMode,
  setIsAdminMode,
  activeSection,
  setActiveSection,
  currentUser,
  onLogout,
  onOpenAuthModal,
}: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: '홈' },
    { id: 'company', label: '회사 소개' },
    { id: 'solutions', label: '기술 및 솔루션' },
    { id: 'customer-support', label: '고객지원' },
    { id: 'contact-us', label: '문의하기' },
  ];

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setIsMobileMenuOpen(false);
    
    // Scroll to section smoothly
    const targetId = id;
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/60 backdrop-blur-md border-b border-white/40 shadow-xs transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div 
            onClick={() => handleNavClick('home')} 
            className="flex items-center space-x-2 cursor-pointer group"
          >
            <Logo primaryColor={primaryColor} lightMode={true} />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="text-sm font-semibold transition-colors duration-200 relative py-2 cursor-pointer"
                style={{
                  color: activeSection === item.id ? primaryColor : '#475569',
                }}
              >
                {item.label}
                {activeSection === item.id && (
                  <span 
                    className="absolute bottom-0 left-0 w-full h-0.5 rounded-full"
                    style={{ backgroundColor: primaryColor }}
                  />
                )}
              </button>
            ))}

            {/* User Profile / Auth Button */}
            {currentUser ? (
              <div className="flex items-center space-x-3.5 border-l border-slate-200/60 pl-6">
                <div className="flex items-center space-x-2.5">
                  <div 
                    className="w-8 h-8 rounded-full text-white text-xs font-bold flex items-center justify-center shadow-xs transition-transform hover:scale-105 select-none"
                    style={{ backgroundColor: primaryColor }}
                  >
                    {currentUser.name.substring(0, 2)}
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-xs font-bold text-slate-800 leading-tight">{currentUser.name}</span>
                    <span className="text-[10px] text-slate-400 font-medium leading-none mt-0.5">
                      {currentUser.isAdmin ? '대표 관리자' : '일반 파트너'}
                    </span>
                  </div>
                </div>
                
                <button
                  onClick={onLogout}
                  className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors cursor-pointer"
                  title="로그아웃"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenAuthModal}
                className="flex items-center space-x-1.5 px-4 py-2.5 rounded-xl text-xs font-bold border border-slate-200 bg-white hover:bg-slate-50 transition-all duration-200 cursor-pointer text-slate-700 shadow-xs hover:shadow-sm"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>로그인 / 회원가입</span>
              </button>
            )}

            {/* Admin Toggle Switch */}
            {currentUser?.isAdmin && (
              <button
                onClick={() => setIsAdminMode(!isAdminMode)}
                className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full border text-xs font-semibold transition-all duration-200 hover:shadow-sm cursor-pointer"
                style={{
                  borderColor: isAdminMode ? primaryColor : 'rgba(226, 232, 240, 0.4)',
                  backgroundColor: isAdminMode ? `${primaryColor}15` : 'rgba(255, 255, 255, 0.5)',
                  color: isAdminMode ? primaryColor : '#64748b',
                  backdropFilter: 'blur(4px)',
                }}
              >
                <Settings className={`w-3.5 h-3.5 ${isAdminMode ? 'animate-spin' : ''}`} />
                <span>{isAdminMode ? '관리자 모드 활성' : '관리자 패널'}</span>
              </button>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-3">
            {currentUser?.isAdmin && (
              <button
                onClick={() => setIsAdminMode(!isAdminMode)}
                className="flex items-center justify-center p-2 rounded-lg border border-slate-200/50 bg-white/40 text-slate-500 cursor-pointer"
                style={{
                  borderColor: isAdminMode ? primaryColor : '',
                  backgroundColor: isAdminMode ? `${primaryColor}15` : '',
                  color: isAdminMode ? primaryColor : '',
                }}
                title="관리자 설정"
              >
                <Settings className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-slate-500 hover:bg-white/40 hover:text-slate-900 transition-colors cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white/90 backdrop-blur-md border-b border-white/30 px-4 pt-2 pb-4 space-y-2 animate-fadeIn">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="block w-full text-left px-3 py-2 rounded-md text-base font-medium transition-colors cursor-pointer"
              style={{
                backgroundColor: activeSection === item.id ? `${primaryColor}15` : 'transparent',
                color: activeSection === item.id ? primaryColor : '#334155',
              }}
            >
              {item.label}
            </button>
          ))}
          
          <div className="pt-2 border-t border-white/30 space-y-2">
            {/* Mobile Auth Section */}
            {currentUser ? (
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-200/50">
                <div className="flex items-center space-x-2.5">
                  <div 
                    className="w-8 h-8 rounded-full text-white text-xs font-bold flex items-center justify-center"
                    style={{ backgroundColor: primaryColor }}
                  >
                    {currentUser.name.substring(0, 2)}
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-xs font-bold text-slate-800">{currentUser.name}</span>
                    <span className="text-[10px] text-slate-400 font-medium">
                      {currentUser.isAdmin ? '대표 관리자' : '일반 파트너'}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => { onLogout(); setIsMobileMenuOpen(false); }}
                  className="flex items-center space-x-1 px-2.5 py-1.5 rounded-lg text-xs font-bold text-slate-500 bg-white border border-slate-200 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>로그아웃</span>
                </button>
              </div>
            ) : (
              <button
                onClick={() => { onOpenAuthModal(); setIsMobileMenuOpen(false); }}
                className="flex w-full items-center justify-center space-x-2 px-4 py-2.5 rounded-xl border text-sm font-bold text-slate-700 bg-white hover:bg-slate-50 cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span>로그인 / 회원가입</span>
              </button>
            )}

            {/* Mobile Admin Switch */}
            {currentUser?.isAdmin && (
              <button
                onClick={() => {
                  setIsAdminMode(!isAdminMode);
                  setIsMobileMenuOpen(false);
                }}
                className="flex w-full items-center justify-center space-x-2 px-4 py-2.5 rounded-lg border text-sm font-semibold text-center cursor-pointer"
                style={{
                  borderColor: isAdminMode ? primaryColor : 'rgba(226, 232, 240, 0.4)',
                  backgroundColor: isAdminMode ? `${primaryColor}15` : 'rgba(255, 255, 255, 0.5)',
                  color: isAdminMode ? primaryColor : '#475569',
                }}
              >
                <Settings className="w-4 h-4" />
                <span>{isAdminMode ? '관리자 모드 해제' : '관리자 모드 실행'}</span>
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
