import React, { useState } from 'react';
import { X, Mail, Lock, User, Eye, EyeOff, LogIn, UserPlus, AlertCircle, CheckCircle2 } from 'lucide-react';
import { User as UserType } from '../types';
import { supabase } from '../lib/supabase';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  primaryColor: string;
  onAuthSuccess: (user: UserType) => void;
}

export default function AuthModal({ isOpen, onClose, primaryColor, onAuthSuccess }: AuthModalProps) {
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');
  
  // Login fields
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  
  // Signup fields
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupConfirmPassword, setSignupConfirmPassword] = useState('');
  const [signupIsAdmin, setSignupIsAdmin] = useState(false);

  // Status & Feedback states
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsLoading(true);

    if (!loginEmail || !loginPassword) {
      setError('이메일과 비밀번호를 입력해주세요.');
      setIsLoading(false);
      return;
    }

    try {
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email: loginEmail,
        password: loginPassword,
      });

      if (authError) {
        let errMsg = authError.message;
        if (errMsg.includes('Invalid login credentials')) {
          errMsg = '이메일 또는 비밀번호가 일치하지 않습니다.';
        } else if (errMsg.includes('Email not confirmed')) {
          errMsg = '이메일 인증이 완료되지 않았습니다. 메일함을 확인하여 이메일 인증을 진행해 주십시오.';
        }
        setError(errMsg);
        setIsLoading(false);
        return;
      }

      if (data.user) {
        const userObj = data.user;
        const email = userObj.email || '';
        const name = userObj.user_metadata?.name || email.split('@')[0] || '사용자';
        const isAdmin = !!userObj.user_metadata?.is_admin || email.toLowerCase() === 'tta11do5@gmail.com' || email.toLowerCase() === 'admin@itcon.co.kr';
        
        setSuccess(`${name}님, 환영합니다!`);
        setTimeout(() => {
          onAuthSuccess({
            id: userObj.id,
            name,
            email,
            isAdmin,
            createdAt: userObj.created_at || new Date().toISOString()
          });
          onClose();
          // Clear inputs
          setLoginEmail('');
          setLoginPassword('');
          setIsLoading(false);
        }, 1200);
      }
    } catch (err: any) {
      setError(err.message || '로그인 중 오류가 발생했습니다.');
      setIsLoading(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsLoading(true);

    if (!signupName || !signupEmail || !signupPassword || !signupConfirmPassword) {
      setError('모든 필드를 입력해주세요.');
      setIsLoading(false);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(signupEmail)) {
      setError('올바른 이메일 형식을 입력해주세요.');
      setIsLoading(false);
      return;
    }

    if (signupPassword.length < 6) {
      setError('비밀번호는 최소 6자 이상이어야 합니다.');
      setIsLoading(false);
      return;
    }

    if (signupPassword !== signupConfirmPassword) {
      setError('비밀번호가 서로 일치하지 않습니다.');
      setIsLoading(false);
      return;
    }

    try {
      const { data, error: authError } = await supabase.auth.signUp({
        email: signupEmail,
        password: signupPassword,
        options: {
          data: {
            name: signupName,
            is_admin: signupIsAdmin,
          },
        },
      });

      if (authError) {
        setError(authError.message);
        setIsLoading(false);
        return;
      }

      if (data.user) {
        setSuccess('이메일 인증 링크가 발송되었습니다! 입력하신 메일함에서 인증 링크를 클릭하시면 회원가입이 완료됩니다.');
        
        // Clear forms and switch back to login
        setTimeout(() => {
          setLoginEmail(signupEmail);
          setLoginPassword('');
          setActiveTab('login');
          setSignupName('');
          setSignupEmail('');
          setSignupPassword('');
          setSignupConfirmPassword('');
          setSignupIsAdmin(false);
          setSuccess('');
          setIsLoading(false);
        }, 4500);
      }
    } catch (err: any) {
      setError(err.message || '회원가입 중 오류가 발생했습니다.');
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-white/90 backdrop-blur-lg rounded-2xl max-w-md w-full border border-white/50 shadow-2xl p-6 md:p-8 text-left space-y-6 relative">
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center space-y-1">
          <h3 className="font-sans text-xl font-bold text-slate-900">
            {activeTab === 'login' ? 'ITCON 파트너 포털 로그인' : 'ITCON 신규 회원가입'}
          </h3>
          <p className="text-xs text-slate-500 font-normal">
            {activeTab === 'login' 
              ? '고객지원 서비스 및 1:1 기술 문의를 이용하실 수 있습니다.' 
              : '고객 등록 후 실시간 기술 상담 및 인프라 견적 관리가 가능합니다.'}
          </p>
        </div>

        {/* Custom Tab Selection */}
        <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200/50">
          <button
            onClick={() => { setActiveTab('login'); setError(''); setSuccess(''); }}
            className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all duration-200 cursor-pointer ${
              activeTab === 'login' 
                ? 'bg-white shadow-xs text-slate-900' 
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            로그인
          </button>
          <button
            onClick={() => { setActiveTab('signup'); setError(''); setSuccess(''); }}
            className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all duration-200 cursor-pointer ${
              activeTab === 'signup' 
                ? 'bg-white shadow-xs text-slate-900' 
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            회원가입
          </button>
        </div>

        {/* Alert Messages */}
        {error && (
          <div className="flex items-center space-x-2 p-3 bg-rose-50 border border-rose-100 rounded-xl text-xs font-semibold text-rose-600 animate-shake">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="flex items-center space-x-2 p-3 bg-emerald-50 border border-emerald-100 rounded-xl text-xs font-semibold text-emerald-600 animate-pulse">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{success}</span>
          </div>
        )}

        {/* LOGIN FORM */}
        {activeTab === 'login' ? (
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500">이메일 주소</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  placeholder="name@itcon.kr"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:bg-white focus:outline-hidden focus:ring-1"
                  style={{ '--tw-ring-color': primaryColor } as React.CSSProperties}
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500">비밀번호</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:bg-white focus:outline-hidden focus:ring-1"
                  style={{ '--tw-ring-color': primaryColor } as React.CSSProperties}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 rounded-xl font-semibold text-white text-xs sm:text-sm shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ backgroundColor: primaryColor }}
              >
                {isLoading ? (
                  <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                ) : (
                  <LogIn className="w-4 h-4" />
                )}
                <span>{isLoading ? '로그인 처리 중...' : '포털 로그인'}</span>
              </button>
            </div>

            {/* Quick Demo Credentials Help */}
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 space-y-1.5">
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">테스트 계정 가이드</p>
              <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-400 leading-relaxed">
                <div>
                  <span className="font-bold text-slate-500 block">관리자 계정:</span>
                  <span>admin@itcon.co.kr</span>
                  <span className="block font-medium">비밀번호: admin123</span>
                </div>
                <div>
                  <span className="font-bold text-slate-500 block">일반 회원 계정:</span>
                  <span>demo@itcon.co.kr</span>
                  <span className="block font-medium">비밀번호: demo123</span>
                </div>
              </div>
            </div>
          </form>
        ) : (
          /* SIGNUP FORM */
          <form onSubmit={handleSignup} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500">이름 / 담당자명</label>
              <div className="relative">
                <User className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="예: 홍길동 과장"
                  value={signupName}
                  onChange={(e) => setSignupName(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:bg-white focus:outline-hidden focus:ring-1"
                  style={{ '--tw-ring-color': primaryColor } as React.CSSProperties}
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500">이메일 주소</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  placeholder="name@itcon.kr"
                  value={signupEmail}
                  onChange={(e) => setSignupEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:bg-white focus:outline-hidden focus:ring-1"
                  style={{ '--tw-ring-color': primaryColor } as React.CSSProperties}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500">비밀번호</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                  <input
                    type="password"
                    placeholder="6자 이상"
                    value={signupPassword}
                    onChange={(e) => setSignupPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:bg-white focus:outline-hidden focus:ring-1"
                    style={{ '--tw-ring-color': primaryColor } as React.CSSProperties}
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500">비밀번호 확인</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                  <input
                    type="password"
                    placeholder="다시 입력"
                    value={signupConfirmPassword}
                    onChange={(e) => setSignupConfirmPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:bg-white focus:outline-hidden focus:ring-1"
                    style={{ '--tw-ring-color': primaryColor } as React.CSSProperties}
                    required
                  />
                </div>
              </div>
            </div>

            {/* Admin Toggle Checkbox for Test purposes */}
            <div className="flex items-center space-x-2 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
              <input
                type="checkbox"
                id="signupIsAdmin"
                checked={signupIsAdmin}
                onChange={(e) => setSignupIsAdmin(e.target.checked)}
                className="w-4 h-4 rounded-sm border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />
              <label htmlFor="signupIsAdmin" className="text-[11px] font-semibold text-slate-600 cursor-pointer select-none">
                관리자(Admin) 권한으로 가입 <span className="text-slate-400 font-normal">(체크 시 관리자 패널 활성화)</span>
              </label>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 rounded-xl font-semibold text-white text-xs sm:text-sm shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ backgroundColor: primaryColor }}
              >
                {isLoading ? (
                  <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                ) : (
                  <UserPlus className="w-4 h-4" />
                )}
                <span>{isLoading ? '계정 생성 중...' : '계정 생성하기'}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
