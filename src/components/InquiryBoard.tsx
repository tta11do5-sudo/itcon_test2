/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { InquiryPost, User } from '../types';
import { 
  Search, 
  Plus, 
  Trash2, 
  Lock, 
  Unlock, 
  CheckCircle, 
  Clock, 
  Send, 
  User as UserIcon, 
  Calendar, 
  Mail,
  HelpCircle,
  Eye,
  ChevronRight,
  Shield,
  MessageSquare
} from 'lucide-react';

interface InquiryBoardProps {
  inquiries: InquiryPost[];
  primaryColor: string;
  isAdminMode: boolean;
  onAddInquiry: (post: Omit<InquiryPost, 'id' | 'date' | 'status'>) => void;
  onAnswerInquiry: (id: string, answer: string) => void;
  onDeleteInquiry: (id: string) => void;
  currentUser: User | null;
}

export default function InquiryBoard({
  inquiries,
  primaryColor,
  isAdminMode,
  onAddInquiry,
  onAnswerInquiry,
  onDeleteInquiry,
  currentUser,
}: InquiryBoardProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedInquiry, setSelectedInquiry] = useState<InquiryPost | null>(null);
  const [simulatedAccessGrantedId, setSimulatedAccessGrantedId] = useState<string | null>(null);
  
  // Write Form states
  const [showInquiryForm, setShowInquiryForm] = useState(false);
  const [inquiryTitle, setInquiryTitle] = useState('');
  const [inquiryContent, setInquiryContent] = useState('');
  const [inquiryAuthor, setInquiryAuthor] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryIsPrivate, setInquiryIsPrivate] = useState(false);
  
  // Passcode verification
  const [privateAccessPassword, setPrivateAccessPassword] = useState('');
  const [adminAnswerText, setAdminAnswerText] = useState('');

  // Filter list
  const filteredInquiries = useMemo(() => {
    let list = inquiries.slice();
    list.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    if (!searchQuery.trim()) return list;
    return list.filter(
      (i) =>
        i.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        i.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        i.author.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [inquiries, searchQuery]);

  // Pre-fill fields for logged-in user
  React.useEffect(() => {
    if (showInquiryForm && currentUser) {
      setInquiryAuthor(currentUser.name);
      setInquiryEmail(currentUser.email);
    }
  }, [showInquiryForm, currentUser]);

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryTitle.trim() || !inquiryContent.trim() || !inquiryAuthor.trim()) return;

    onAddInquiry({
      title: inquiryTitle,
      content: inquiryContent,
      author: inquiryAuthor,
      email: inquiryEmail,
      isPrivate: inquiryIsPrivate,
    });

    // Reset
    setInquiryTitle('');
    setInquiryContent('');
    setInquiryAuthor('');
    setInquiryEmail('');
    setInquiryIsPrivate(false);
    setShowInquiryForm(false);
  };

  const handleAnswerSubmit = (e: React.FormEvent, inquiryId: string) => {
    e.preventDefault();
    if (!adminAnswerText.trim()) return;

    onAnswerInquiry(inquiryId, adminAnswerText);
    setAdminAnswerText('');
    
    // Update active detailed view with the answer locally if selected
    if (selectedInquiry && selectedInquiry.id === inquiryId) {
      setSelectedInquiry(prev => prev ? { ...prev, status: 'answered', answer: adminAnswerText } : null);
    }
  };

  const handleInquiryDelete = (id: string) => {
    if (confirm('정말로 이 문의글을 삭제하시겠습니까?')) {
      onDeleteInquiry(id);
      setSelectedInquiry(null);
    }
  };

  const isAccessGranted = (post: InquiryPost) => {
    if (!post.isPrivate) return true;
    if (isAdminMode) return true;
    if (simulatedAccessGrantedId === post.id) return true;
    if (currentUser && post.email && currentUser.email.toLowerCase() === post.email.toLowerCase()) return true;
    return false;
  };

  const handlePrivateAccessSubmit = (e: React.FormEvent, post: InquiryPost) => {
    e.preventDefault();
    // Simple mock check
    if (privateAccessPassword.trim() === '1234' || privateAccessPassword.trim().length >= 4) {
      setSimulatedAccessGrantedId(post.id);
      setPrivateAccessPassword('');
    } else {
      alert('비밀번호가 일치하지 않습니다. (임의의 4자리 이상 또는 1234 입력)');
    }
  };

  return (
    <section className="bg-transparent py-24 relative" id="contact-us">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4 animate-fadeIn">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-white/60 backdrop-blur-xs border border-white/45 rounded-full shadow-xs">
            <span className="flex h-1.5 w-1.5 rounded-full animate-pulse" style={{ backgroundColor: primaryColor }} />
            <span className="text-[11px] font-bold text-slate-500 tracking-wider uppercase">Contact & Inquiry</span>
          </div>
          <h2 className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            1:1 기술 및 파트너십 문의
          </h2>
          <p className="text-sm sm:text-base text-slate-500 max-w-2xl mx-auto font-normal leading-relaxed">
            서버 가상화 솔루션 및 견적 협의 등 개별 기술 자문이 필요하신 사항을 남겨주시면 담당 전담 엔지니어가 신속히 회신해 드립니다.
          </p>
        </div>

        {/* Search & Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
          <div className="relative w-full sm:max-w-xs">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="작성자, 제목으로 문의 검색..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white/60 backdrop-blur-xs border border-white/50 rounded-xl text-xs sm:text-sm focus:bg-white focus:outline-hidden focus:ring-1"
              style={{ '--tw-ring-color': primaryColor } as React.CSSProperties}
            />
          </div>

          <button
            onClick={() => setShowInquiryForm(true)}
            className="w-full sm:w-auto flex items-center justify-center space-x-1.5 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white shadow-xs hover:shadow-md transition-all duration-200"
            style={{ backgroundColor: primaryColor }}
          >
            <Plus className="w-4 h-4" />
            <span>문의 작성하기</span>
          </button>
        </div>

        {/* TRADITIONAL BOARD GRID / TABLE */}
        <div className="bg-white/70 backdrop-blur-md rounded-2xl border border-white/50 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/50 text-slate-500 font-bold text-xs sm:text-sm uppercase tracking-wider">
                  <th className="py-4 px-6 text-center w-16">번호</th>
                  <th className="py-4 px-6">제목</th>
                  <th className="py-4 px-6 w-28">작성자</th>
                  <th className="py-4 px-6 w-32 text-center">등록일</th>
                  <th className="py-4 px-6 w-28 text-center">상태</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                {filteredInquiries.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-12 text-center text-slate-400">
                      작성된 문의 내역이 없습니다.
                    </td>
                  </tr>
                ) : (
                  filteredInquiries.map((post, idx) => {
                    const rowNum = filteredInquiries.length - idx;
                    const hasAccess = isAccessGranted(post);

                    return (
                      <tr 
                        key={post.id} 
                        onClick={() => setSelectedInquiry(post)}
                        className="hover:bg-slate-50/80 cursor-pointer transition-colors"
                      >
                        <td className="py-4 px-6 text-center font-mono text-slate-400 font-medium">
                          {rowNum}
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex items-center space-x-2">
                            {post.isPrivate ? (
                              <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            ) : (
                              <Unlock className="w-3.5 h-3.5 text-slate-300 shrink-0" />
                            )}
                            <span className="font-semibold text-slate-900 truncate max-w-sm sm:max-w-md">
                              {post.title}
                            </span>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-slate-600 font-medium truncate">
                          {post.author}
                        </td>
                        <td className="py-4 px-6 text-center text-slate-400 font-medium">
                          {post.date}
                        </td>
                        <td className="py-4 px-6 text-center">
                          <span className={`inline-flex items-center space-x-1 text-[10px] sm:text-xs font-bold px-2.5 py-0.5 rounded-full ${
                            post.status === 'answered' 
                              ? 'bg-emerald-500/10 text-emerald-600' 
                              : 'bg-slate-100 text-slate-500'
                          }`}>
                            {post.status === 'answered' ? (
                              <>
                                <CheckCircle className="w-3 h-3" />
                                <span>답변완료</span>
                              </>
                            ) : (
                              <>
                                <Clock className="w-3 h-3 animate-pulse" />
                                <span>접수대기</span>
                              </>
                            )}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* INQUIRY DETAIL MODAL */}
        {selectedInquiry && (
          <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
            <div className="bg-white/95 backdrop-blur-lg rounded-2xl max-w-2xl w-full border border-white/50 shadow-2xl overflow-hidden text-left flex flex-col max-h-[90vh]">
              
              {/* Modal Header */}
              <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <div className="flex items-center space-x-2.5">
                  <HelpCircle className="w-5 h-5" style={{ color: primaryColor }} />
                  <h3 className="font-sans text-lg font-bold text-slate-900">
                    기술 문의 상세 내역
                  </h3>
                </div>
                <button 
                  onClick={() => {
                    setSelectedInquiry(null);
                    setSimulatedAccessGrantedId(null);
                  }} 
                  className="text-slate-400 hover:text-slate-600 font-bold text-sm cursor-pointer"
                >
                  닫기
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-6 md:p-8 space-y-6 overflow-y-auto flex-1">
                
                {/* Security Passcode Box */}
                {!isAccessGranted(selectedInquiry) ? (
                  <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 text-center space-y-4 max-w-md mx-auto my-8">
                    <Lock className="w-8 h-8 text-slate-400 mx-auto" />
                    <div className="space-y-1">
                      <h4 className="font-bold text-slate-800 text-sm">비밀글 보호 안내</h4>
                      <p className="text-xs text-slate-500">본 게시글은 작성자와 관리자만 확인이 가능합니다. 열람하시려면 임시 열람번호를 입력하세요.</p>
                    </div>

                    <form onSubmit={(e) => handlePrivateAccessSubmit(e, selectedInquiry)} className="space-y-3">
                      <input
                        type="password"
                        placeholder="열람번호 4자리 입력... (예: 1234)"
                        value={privateAccessPassword}
                        onChange={(e) => setPrivateAccessPassword(e.target.value)}
                        className="w-full text-center px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-hidden focus:ring-1"
                        style={{ '--tw-ring-color': primaryColor } as React.CSSProperties}
                        required
                      />
                      <button
                        type="submit"
                        className="w-full py-2.5 rounded-xl text-xs font-bold text-white shadow-xs"
                        style={{ backgroundColor: primaryColor }}
                      >
                        본인 인증 및 확인
                      </button>
                    </form>
                  </div>
                ) : (
                  /* Granted content detail */
                  <div className="space-y-6">
                    <div className="space-y-3 pb-4 border-b border-slate-100">
                      <h4 className="font-bold text-lg sm:text-xl text-slate-950">
                        {selectedInquiry.title}
                      </h4>
                      <div className="flex flex-wrap gap-4 text-xs font-semibold text-slate-400">
                        <span className="flex items-center space-x-1.5">
                          <UserIcon className="w-3.5 h-3.5 text-slate-400" />
                          <span>작성자: {selectedInquiry.author}</span>
                        </span>
                        <span>|</span>
                        <span className="flex items-center space-x-1.5">
                          <Calendar className="w-3.5 h-3.5 text-slate-400" />
                          <span>등록일: {selectedInquiry.date}</span>
                        </span>
                        {selectedInquiry.email && (
                          <>
                            <span>|</span>
                            <span className="flex items-center space-x-1.5">
                              <Mail className="w-3.5 h-3.5 text-slate-400" />
                              <span>회신처: {selectedInquiry.email}</span>
                            </span>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Question Content */}
                    <div className="space-y-2">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">문의 내용</p>
                      <div className="p-4 rounded-xl bg-slate-50/70 border border-slate-100 text-slate-700 whitespace-pre-line text-sm leading-relaxed">
                        {selectedInquiry.content}
                      </div>
                    </div>

                    {/* Admin Answer View / Write Panel */}
                    <div className="pt-4 border-t border-slate-100 space-y-4">
                      {selectedInquiry.status === 'answered' ? (
                        <div className="space-y-2">
                          <p className="text-xs font-bold text-emerald-600 flex items-center space-x-1">
                            <CheckCircle className="w-4 h-4" />
                            <span>ITCON 전담 엔지니어 공식 회신</span>
                          </p>
                          <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/10 text-slate-700 whitespace-pre-line text-sm leading-relaxed">
                            {selectedInquiry.answer}
                          </div>
                        </div>
                      ) : (
                        <div className="p-4 rounded-xl bg-slate-50 text-center space-y-1.5 border border-slate-100">
                          <Clock className="w-5 h-5 text-slate-400 mx-auto animate-pulse" />
                          <h5 className="text-xs font-bold text-slate-700">기술 지원 검토 중</h5>
                          <p className="text-[11px] text-slate-400">접수된 문의사항에 대해 전담 하드웨어 엔지니어가 구성 및 스펙을 정밀 검토 중입니다.</p>
                        </div>
                      )}

                      {/* Admin Panel Answer Submission */}
                      {isAdminMode && (
                        <form onSubmit={(e) => handleAnswerSubmit(e, selectedInquiry.id)} className="space-y-3 pt-3">
                          <div className="space-y-1 text-left">
                            <label className="text-xs font-bold text-slate-700">
                              관리자 답변 작성 (Admin Mode Only)
                            </label>
                            <textarea
                              placeholder="엔지니어 의견 또는 답변 내용을 작성하십시오..."
                              value={adminAnswerText}
                              onChange={(e) => setAdminAnswerText(e.target.value)}
                              rows={4}
                              className="w-full p-3.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-hidden focus:ring-1"
                              style={{ '--tw-ring-color': primaryColor } as React.CSSProperties}
                              required
                            />
                          </div>
                          <button
                            type="submit"
                            className="w-full py-2.5 rounded-xl font-bold text-xs sm:text-sm text-white shadow-xs flex items-center justify-center space-x-2"
                            style={{ backgroundColor: primaryColor }}
                          >
                            <Send className="w-3.5 h-3.5" />
                            <span>공식 기술 답변 등록하기</span>
                          </button>
                        </form>
                      )}
                    </div>

                    {/* Delete Inquiry Option for Author or Admin */}
                    {(isAdminMode || (currentUser && selectedInquiry.email === currentUser.email)) && (
                      <div className="flex justify-end pt-2">
                        <button
                          onClick={() => handleInquiryDelete(selectedInquiry.id)}
                          className="flex items-center space-x-1 px-3.5 py-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 text-xs font-semibold"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>문의글 삭제</span>
                        </button>
                      </div>
                    )}

                  </div>
                )}

              </div>
            </div>
          </div>
        )}

        {/* INQUIRY WRITE FORM MODAL */}
        {showInquiryForm && (
          <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
            <div className="bg-white/95 backdrop-blur-lg rounded-2xl max-w-xl w-full border border-white/50 shadow-2xl p-6 md:p-8 text-left space-y-6">
              
              <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                <h3 className="font-sans text-lg sm:text-xl font-bold text-slate-900">
                  신규 상담 문의 작성
                </h3>
                <button 
                  onClick={() => setShowInquiryForm(false)} 
                  className="text-slate-400 hover:text-slate-600 font-bold text-sm cursor-pointer"
                >
                  닫기
                </button>
              </div>

              <form onSubmit={handleInquirySubmit} className="space-y-4">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">성함 또는 담당자 명</label>
                    <input
                      type="text"
                      placeholder="이름을 입력하세요..."
                      value={inquiryAuthor}
                      onChange={(e) => setInquiryAuthor(e.target.value)}
                      disabled={!!currentUser}
                      className="w-full px-3.5 py-2.5 bg-white/40 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-hidden focus:ring-1 disabled:bg-slate-100 disabled:cursor-not-allowed"
                      style={{ '--tw-ring-color': primaryColor } as React.CSSProperties}
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">이메일 주소 (답변 알림)</label>
                    <input
                      type="email"
                      placeholder="name@company.com"
                      value={inquiryEmail}
                      onChange={(e) => setInquiryEmail(e.target.value)}
                      disabled={!!currentUser}
                      className="w-full px-3.5 py-2.5 bg-white/40 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-hidden focus:ring-1 disabled:bg-slate-100 disabled:cursor-not-allowed"
                      style={{ '--tw-ring-color': primaryColor } as React.CSSProperties}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">문의 제목</label>
                  <input
                    type="text"
                    placeholder="예: 서버 용량 증설에 따른 PureNVMe 어레이 견적 및 사양 문의"
                    value={inquiryTitle}
                    onChange={(e) => setInquiryTitle(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white/40 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-hidden focus:ring-1"
                    style={{ '--tw-ring-color': primaryColor } as React.CSSProperties}
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">상세 내용</label>
                  <textarea
                    placeholder="구축하고자 하시는 인프라 용량, 운영체제(OS) 환경, 특이 조건 등을 기술하여 주시면 보다 정확한 맞춤 견적이 가능합니다..."
                    value={inquiryContent}
                    onChange={(e) => setInquiryContent(e.target.value)}
                    rows={6}
                    className="w-full p-3.5 bg-white/40 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-hidden focus:ring-1"
                    style={{ '--tw-ring-color': primaryColor } as React.CSSProperties}
                    required
                  />
                </div>

                {/* Private option toggle */}
                <div className="flex items-center space-x-2.5 py-1.5 bg-slate-50/70 p-3.5 rounded-xl border border-slate-100">
                  <input
                    type="checkbox"
                    id="isPrivateInquiry"
                    checked={inquiryIsPrivate}
                    onChange={(e) => setInquiryIsPrivate(e.target.checked)}
                    className="h-4 w-4 text-emerald-600 border-slate-300 rounded-sm focus:ring-emerald-500"
                  />
                  <label htmlFor="isPrivateInquiry" className="text-xs font-bold text-slate-700 cursor-pointer flex items-center space-x-1">
                    <Lock className="w-3.5 h-3.5 text-slate-400" />
                    <span>비밀 상담 글로 작성하기 (개인정보 및 견적 세부 보호)</span>
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl font-bold text-xs sm:text-sm text-white shadow-md cursor-pointer"
                  style={{ backgroundColor: primaryColor }}
                >
                  상담 신청 등록하기
                </button>
              </form>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
