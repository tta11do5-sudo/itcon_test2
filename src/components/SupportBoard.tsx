/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { NoticePost, GeneralPost, Comment, User } from '../types';
import { 
  Pin, 
  Search, 
  Plus, 
  Trash2, 
  Edit3, 
  User as UserIcon, 
  Calendar, 
  MessageSquare,
  FileText,
  Eye,
  CheckCircle,
  PlusCircle,
  Trash
} from 'lucide-react';

interface SupportBoardProps {
  notices: NoticePost[];
  generalPosts: GeneralPost[];
  primaryColor: string;
  isAdminMode: boolean;
  onAddNotice: (post: Omit<NoticePost, 'id' | 'date'>) => void;
  onEditNotice: (post: NoticePost) => void;
  onDeleteNotice: (id: string) => void;
  onAddGeneralPost: (post: Omit<GeneralPost, 'id' | 'date' | 'comments'>) => void;
  onDeleteGeneralPost: (id: string) => void;
  onAddComment: (postId: string, comment: Omit<Comment, 'id' | 'date'>) => void;
  onDeleteComment: (postId: string, commentId: string) => void;
  currentUser: User | null;
}

export default function SupportBoard({
  notices,
  generalPosts,
  primaryColor,
  isAdminMode,
  onAddNotice,
  onEditNotice,
  onDeleteNotice,
  onAddGeneralPost,
  onDeleteGeneralPost,
  onAddComment,
  onDeleteComment,
  currentUser,
}: SupportBoardProps) {
  const [activeTab, setActiveTab] = useState<'notice' | 'general'>('notice');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Selected detail view models
  const [selectedNotice, setSelectedNotice] = useState<NoticePost | null>(null);
  const [selectedGeneralPost, setSelectedGeneralPost] = useState<GeneralPost | null>(null);

  // Write Forms
  const [showNoticeForm, setShowNoticeForm] = useState(false);
  const [showGeneralForm, setShowGeneralForm] = useState(false);
  
  // Notice Form Fields
  const [noticeTitle, setNoticeTitle] = useState('');
  const [noticeContent, setNoticeContent] = useState('');
  const [noticeIsPinned, setNoticeIsPinned] = useState(false);
  const [editingNotice, setEditingNotice] = useState<NoticePost | null>(null);

  // General Post Fields
  const [generalTitle, setGeneralTitle] = useState('');
  const [generalContent, setGeneralContent] = useState('');
  const [generalAuthor, setGeneralAuthor] = useState('');

  // Comment Field
  const [commentContent, setCommentContent] = useState('');

  // Filter Notice List
  const filteredNotices = useMemo(() => {
    let list = notices.slice();
    // Pinned notices first, then newest first
    list.sort((a, b) => {
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });

    if (!searchQuery.trim()) return list;
    return list.filter(
      (n) =>
        n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        n.content.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [notices, searchQuery]);

  // Filter General List
  const filteredGeneralPosts = useMemo(() => {
    let list = generalPosts.slice();
    list.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    if (!searchQuery.trim()) return list;
    return list.filter(
      (p) =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.author.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [generalPosts, searchQuery]);

  // Pre-fill general author
  React.useEffect(() => {
    if (showGeneralForm && currentUser) {
      setGeneralAuthor(currentUser.name);
    }
  }, [showGeneralForm, currentUser]);

  // Notice Submit
  const handleNoticeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noticeTitle.trim() || !noticeContent.trim()) return;

    if (editingNotice) {
      onEditNotice({
        ...editingNotice,
        title: noticeTitle,
        content: noticeContent,
        isPinned: noticeIsPinned,
      });
      setEditingNotice(null);
    } else {
      onAddNotice({
        title: noticeTitle,
        content: noticeContent,
        isPinned: noticeIsPinned,
        author: 'ITCON 관리자',
      });
    }

    setNoticeTitle('');
    setNoticeContent('');
    setNoticeIsPinned(false);
    setShowNoticeForm(false);
  };

  const startEditNotice = (post: NoticePost) => {
    setEditingNotice(post);
    setNoticeTitle(post.title);
    setNoticeContent(post.content);
    setNoticeIsPinned(post.isPinned);
    setShowNoticeForm(true);
    setSelectedNotice(null); // close detail
  };

  const handleNoticeDelete = (id: string) => {
    if (confirm('정말로 이 공지사항을 삭제하시겠습니까?')) {
      onDeleteNotice(id);
      setSelectedNotice(null);
    }
  };

  // General Post Submit
  const handleGeneralSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!generalTitle.trim() || !generalContent.trim() || !generalAuthor.trim()) return;

    onAddGeneralPost({
      title: generalTitle,
      content: generalContent,
      author: generalAuthor,
      authorId: currentUser?.id,
    });

    setGeneralTitle('');
    setGeneralContent('');
    setGeneralAuthor('');
    setShowGeneralForm(false);
  };

  const handleGeneralDelete = (id: string) => {
    if (confirm('정말로 이 게시글을 삭제하시겠습니까?')) {
      onDeleteGeneralPost(id);
      setSelectedGeneralPost(null);
    }
  };

  // Comments
  const handleCommentSubmit = (e: React.FormEvent, postId: string) => {
    e.preventDefault();
    if (!commentContent.trim()) return;

    const authorName = currentUser ? currentUser.name : '방문자';
    onAddComment(postId, {
      author: authorName,
      authorId: currentUser?.id,
      content: commentContent,
    });

    setCommentContent('');
    
    // update state in view locally if viewing
    if (selectedGeneralPost && selectedGeneralPost.id === postId) {
      const mockComment = {
        id: Math.random().toString(),
        author: authorName,
        authorId: currentUser?.id,
        content: commentContent,
        date: new Date().toISOString().split('T')[0]
      };
      setSelectedGeneralPost(prev => prev ? {
        ...prev,
        comments: [...(prev.comments || []), mockComment]
      } : null);
    }
  };

  const handleCommentDelete = (postId: string, commentId: string) => {
    if (confirm('정말로 이 댓글을 삭제하시겠습니까?')) {
      onDeleteComment(postId, commentId);
      
      if (selectedGeneralPost && selectedGeneralPost.id === postId) {
        setSelectedGeneralPost(prev => prev ? {
          ...prev,
          comments: (prev.comments || []).filter(c => c.id !== commentId)
        } : null);
      }
    }
  };

  return (
    <section className="bg-transparent py-24 relative" id="customer-support">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3 text-left">
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-white/60 backdrop-blur-xs border border-white/40 rounded-full">
              <FileText className="w-3.5 h-3.5" style={{ color: primaryColor }} />
              <span className="text-xs font-bold text-slate-500 tracking-wider">ITCON Help Desk</span>
            </div>
            <h2 className="font-sans text-3xl font-extrabold text-slate-900 tracking-tight">
              고객지원 및 기술 소통 광장
            </h2>
            <p className="text-sm text-slate-400 font-normal">
              안전한 클라우드 및 서버 장비 운영을 위한 신규 동향 정보와 ITCON 파트너십을 위한 일반 소통 공간입니다.
            </p>
          </div>

          {/* Table Tab control buttons */}
          <div className="flex bg-white/40 backdrop-blur-xs p-1.5 rounded-xl border border-white/45 shadow-xs">
            <button
              onClick={() => {
                setActiveTab('notice');
                setSearchQuery('');
              }}
              className="px-5 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer"
              style={{
                backgroundColor: activeTab === 'notice' ? 'white' : 'transparent',
                color: activeTab === 'notice' ? 'black' : '#64748b',
                boxShadow: activeTab === 'notice' ? '0 1px 3px rgba(0,0,0,0.05)' : 'none'
              }}
            >
              공지사항 (Notice)
            </button>
            <button
              onClick={() => {
                setActiveTab('general');
                setSearchQuery('');
              }}
              className="px-5 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer"
              style={{
                backgroundColor: activeTab === 'general' ? 'white' : 'transparent',
                color: activeTab === 'general' ? 'black' : '#64748b',
                boxShadow: activeTab === 'general' ? '0 1px 3px rgba(0,0,0,0.05)' : 'none'
              }}
            >
              자유 게시판 (Board)
            </button>
          </div>
        </div>

        {/* Search Bar & Write CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
          <div className="relative w-full sm:max-w-xs">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder={activeTab === 'notice' ? '공지 제목, 본문 검색...' : '작성자, 제목으로 게시판 검색...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white/60 backdrop-blur-xs border border-white/50 rounded-xl text-xs sm:text-sm focus:bg-white focus:outline-hidden focus:ring-1"
              style={{ '--tw-ring-color': primaryColor } as React.CSSProperties}
            />
          </div>

          {/* CTA Add Button */}
          {activeTab === 'notice' && isAdminMode && (
            <button
              onClick={() => {
                setEditingNotice(null);
                setNoticeTitle('');
                setNoticeContent('');
                setNoticeIsPinned(false);
                setShowNoticeForm(true);
              }}
              className="w-full sm:w-auto flex items-center justify-center space-x-1.5 px-4.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white shadow-xs hover:shadow-md transition-all duration-200 cursor-pointer"
              style={{ backgroundColor: primaryColor }}
            >
              <Plus className="w-4 h-4" />
              <span>공지사항 쓰기</span>
            </button>
          )}

          {activeTab === 'general' && (
            <button
              onClick={() => {
                setGeneralTitle('');
                setGeneralContent('');
                setGeneralAuthor(currentUser?.name || '');
                setShowGeneralForm(true);
              }}
              className="w-full sm:w-auto flex items-center justify-center space-x-1.5 px-4.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white shadow-xs hover:shadow-md transition-all duration-200 cursor-pointer"
              style={{ backgroundColor: primaryColor }}
            >
              <Plus className="w-4 h-4" />
              <span>게시글 작성하기</span>
            </button>
          )}
        </div>

        {/* TRADITIONAL BOARD GRID / TABLE */}
        <div className="bg-white/70 backdrop-blur-md rounded-2xl border border-white/50 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/50 text-slate-500 font-bold text-xs sm:text-sm uppercase tracking-wider">
                  <th className="py-4 px-6 text-center w-20">No.</th>
                  <th className="py-4 px-6">제목</th>
                  <th className="py-4 px-6 w-32 text-center">작성자</th>
                  <th className="py-4 px-6 w-36 text-center">작성일</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                
                {/* NOTICE LIST */}
                {activeTab === 'notice' && (
                  filteredNotices.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="py-12 text-center text-slate-400">
                        등록된 공지사항이 없습니다.
                      </td>
                    </tr>
                  ) : (
                    filteredNotices.map((post, idx) => {
                      const rowNum = post.isPinned ? '공지' : filteredNotices.filter(n => !n.isPinned).length - filteredNotices.slice(0, idx).filter(n => !n.isPinned).length;
                      
                      return (
                        <tr 
                          key={post.id} 
                          onClick={() => setSelectedNotice(post)}
                          className={`hover:bg-slate-50/80 cursor-pointer transition-colors ${post.isPinned ? 'bg-amber-500/5' : ''}`}
                        >
                          <td className="py-4 px-6 text-center font-bold">
                            {post.isPinned ? (
                              <span className="inline-flex items-center justify-center w-10 py-1 bg-amber-500/10 text-amber-600 rounded-md text-[10px] font-bold">
                                <Pin className="w-3 h-3 mr-0.5 inline" />
                                고정
                              </span>
                            ) : (
                              <span className="font-mono text-slate-400 font-medium">{rowNum}</span>
                            )}
                          </td>
                          <td className="py-4 px-6 font-semibold text-slate-900 truncate max-w-sm sm:max-w-md">
                            {post.title}
                          </td>
                          <td className="py-4 px-6 text-center text-slate-600 font-medium">
                            {post.author}
                          </td>
                          <td className="py-4 px-6 text-center text-slate-400 font-medium font-mono">
                            {post.date}
                          </td>
                        </tr>
                      );
                    })
                  )
                )}

                {/* GENERAL BOARD LIST */}
                {activeTab === 'general' && (
                  filteredGeneralPosts.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="py-12 text-center text-slate-400">
                        등록된 자유 게시글이 없습니다.
                      </td>
                    </tr>
                  ) : (
                    filteredGeneralPosts.map((post, idx) => {
                      const rowNum = filteredGeneralPosts.length - idx;
                      
                      return (
                        <tr 
                          key={post.id} 
                          onClick={() => setSelectedGeneralPost(post)}
                          className="hover:bg-slate-50/80 cursor-pointer transition-colors"
                        >
                          <td className="py-4 px-6 text-center font-mono text-slate-400 font-medium">
                            {rowNum}
                          </td>
                          <td className="py-4 px-6">
                            <div className="flex items-center space-x-2">
                              <span className="font-semibold text-slate-900 truncate max-w-sm sm:max-w-md">
                                {post.title}
                              </span>
                              {post.comments && post.comments.length > 0 && (
                                <span className="inline-flex items-center text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-slate-100 text-slate-600 shrink-0">
                                  <MessageSquare className="w-2.5 h-2.5 text-slate-400 mr-0.5" />
                                  {post.comments.length}
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="py-4 px-6 text-center text-slate-600 font-medium">
                            {post.author}
                          </td>
                          <td className="py-4 px-6 text-center text-slate-400 font-medium font-mono">
                            {post.date}
                          </td>
                        </tr>
                      );
                    })
                  )
                )}

              </tbody>
            </table>
          </div>
        </div>

        {/* NOTICE DETAIL MODAL */}
        {selectedNotice && (
          <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
            <div className="bg-white/95 backdrop-blur-lg rounded-2xl max-w-2xl w-full border border-white/50 shadow-2xl p-6 md:p-8 text-left space-y-6">
              
              <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                <div className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: primaryColor }} />
                  <h3 className="font-sans text-lg font-bold text-slate-900">
                    공지사항 열람
                  </h3>
                </div>
                <button 
                  onClick={() => setSelectedNotice(null)} 
                  className="text-slate-400 hover:text-slate-600 font-bold text-sm cursor-pointer"
                >
                  닫기
                </button>
              </div>

              <div className="space-y-4">
                <div className="space-y-2 pb-4 border-b border-slate-100">
                  {selectedNotice.isPinned && (
                    <span className="inline-flex items-center space-x-1 bg-amber-500/10 text-amber-700 px-2 py-0.5 rounded-md text-[10px] font-bold">
                      <Pin className="w-3 h-3" />
                      <span>고정 공지사항</span>
                    </span>
                  )}
                  <h4 className="font-bold text-lg sm:text-xl text-slate-950">
                    {selectedNotice.title}
                  </h4>
                  <div className="flex items-center space-x-4 text-xs text-slate-400 font-semibold">
                    <span className="flex items-center space-x-1">
                      <UserIcon className="w-3.5 h-3.5" />
                      <span>{selectedNotice.author}</span>
                    </span>
                    <span>|</span>
                    <span className="flex items-center space-x-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{selectedNotice.date}</span>
                    </span>
                  </div>
                </div>

                <div className="text-slate-600 text-sm whitespace-pre-line leading-relaxed py-4 min-h-[150px]">
                  {selectedNotice.content}
                </div>
              </div>

              {/* Admin actions inside modal */}
              {isAdminMode && (
                <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                  <button
                    onClick={() => startEditNotice(selectedNotice)}
                    className="flex items-center space-x-1 px-4 py-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>공지 수정</span>
                  </button>

                  <button
                    onClick={() => handleNoticeDelete(selectedNotice.id)}
                    className="flex items-center space-x-1 px-4 py-2 rounded-xl border border-red-100 text-red-600 hover:bg-red-50 text-xs font-bold"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>공지 삭제</span>
                  </button>
                </div>
              )}

            </div>
          </div>
        )}

        {/* GENERAL POST DETAIL MODAL */}
        {selectedGeneralPost && (
          <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
            <div className="bg-white/95 backdrop-blur-lg rounded-2xl max-w-2xl w-full border border-white/50 shadow-2xl overflow-hidden text-left flex flex-col max-h-[90vh]">
              
              {/* Header */}
              <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <div className="flex items-center space-x-2">
                  <MessageSquare className="w-4 h-4" style={{ color: primaryColor }} />
                  <h3 className="font-sans text-base sm:text-lg font-bold text-slate-900">
                    게시글 열람 및 소통
                  </h3>
                </div>
                <button 
                  onClick={() => setSelectedGeneralPost(null)} 
                  className="text-slate-400 hover:text-slate-600 font-bold text-sm cursor-pointer"
                >
                  닫기
                </button>
              </div>

              {/* Body */}
              <div className="p-6 md:p-8 space-y-6 overflow-y-auto flex-1">
                
                {/* Post detail */}
                <div className="space-y-4">
                  <div className="space-y-2 pb-4 border-b border-slate-100">
                    <h4 className="font-bold text-lg sm:text-xl text-slate-950 leading-tight">
                      {selectedGeneralPost.title}
                    </h4>
                    <div className="flex items-center space-x-4 text-xs text-slate-400 font-semibold">
                      <span className="flex items-center space-x-1">
                        <UserIcon className="w-3.5 h-3.5" />
                        <span>작성자: {selectedGeneralPost.author}</span>
                      </span>
                      <span>|</span>
                      <span className="flex items-center space-x-1">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>작성일: {selectedGeneralPost.date}</span>
                      </span>
                    </div>
                  </div>

                  <div className="text-slate-700 text-sm whitespace-pre-line leading-relaxed min-h-[120px]">
                    {selectedGeneralPost.content}
                  </div>
                </div>

                {/* Post delete capability (admin or owner) */}
                {(isAdminMode || (currentUser && selectedGeneralPost.authorId === currentUser.id)) && (
                  <div className="flex justify-end pt-2">
                    <button
                      onClick={() => handleGeneralDelete(selectedGeneralPost.id)}
                      className="flex items-center space-x-1 px-3 py-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 text-xs font-semibold"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>게시글 삭제</span>
                    </button>
                  </div>
                )}

                {/* Comment Section */}
                <div className="pt-6 border-t border-slate-100 space-y-4">
                  <h5 className="text-xs font-bold text-slate-800 flex items-center space-x-1">
                    <MessageSquare className="w-4 h-4 text-slate-400" />
                    <span>댓글 소통 ({selectedGeneralPost.comments?.length || 0})</span>
                  </h5>

                  {/* Comment List */}
                  <div className="space-y-3">
                    {!selectedGeneralPost.comments || selectedGeneralPost.comments.length === 0 ? (
                      <p className="text-xs text-slate-400 py-3 text-center">작성된 댓글이 없습니다. 첫 의견을 남겨보세요!</p>
                    ) : (
                      selectedGeneralPost.comments.map((cmt) => (
                        <div key={cmt.id} className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5 flex justify-between items-start gap-3">
                          <div className="space-y-1 flex-1 text-xs">
                            <div className="flex items-center space-x-2.5">
                              <span className="font-bold text-slate-800">{cmt.author}</span>
                              <span className="text-[10px] text-slate-400 font-mono font-medium">{cmt.date}</span>
                            </div>
                            <p className="text-slate-600 font-normal leading-relaxed">{cmt.content}</p>
                          </div>
                          
                          {/* Delete Comment */}
                          {(isAdminMode || (currentUser && cmt.authorId === currentUser.id)) && (
                            <button
                              onClick={() => handleCommentDelete(selectedGeneralPost.id, cmt.id)}
                              className="text-slate-400 hover:text-red-500 p-1 rounded-sm shrink-0"
                            >
                              <Trash className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      ))
                    )}
                  </div>

                  {/* Comment input form */}
                  <form onSubmit={(e) => handleCommentSubmit(e, selectedGeneralPost.id)} className="flex items-center gap-2 pt-2">
                    <input
                      type="text"
                      placeholder={currentUser ? "댓글 내용을 입력해 주십시오..." : "댓글을 달려면 로그인이 필요합니다..."}
                      value={commentContent}
                      onChange={(e) => setCommentContent(e.target.value)}
                      disabled={!currentUser}
                      className="flex-1 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-hidden focus:ring-1 disabled:bg-slate-100 disabled:cursor-not-allowed"
                      style={{ '--tw-ring-color': primaryColor } as React.CSSProperties}
                      required
                    />
                    <button
                      type="submit"
                      disabled={!currentUser}
                      className="px-4 py-2.5 bg-slate-800 text-white rounded-xl text-xs sm:text-sm font-bold flex items-center space-x-1 shrink-0 disabled:bg-slate-300 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <span>등록</span>
                    </button>
                  </form>
                  {!currentUser && (
                    <p className="text-[10px] text-slate-400 text-right">※ 댓글 작성은 상단 로그인을 완료한 후 이용 가능합니다.</p>
                  )}
                </div>

              </div>
            </div>
          </div>
        )}

        {/* NOTICE FORM MODAL */}
        {showNoticeForm && (
          <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
            <div className="bg-white/95 backdrop-blur-lg rounded-2xl max-w-xl w-full border border-white/50 shadow-2xl p-6 md:p-8 text-left space-y-6">
              
              <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                <h3 className="font-sans text-lg sm:text-xl font-bold text-slate-900">
                  {editingNotice ? '공지사항 수정' : '신규 공지사항 등록'}
                </h3>
                <button 
                  onClick={() => setShowNoticeForm(false)} 
                  className="text-slate-400 hover:text-slate-600 font-bold text-sm cursor-pointer"
                >
                  닫기
                </button>
              </div>

              <form onSubmit={handleNoticeSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">공지 제목</label>
                  <input
                    type="text"
                    placeholder="제목을 입력하세요..."
                    value={noticeTitle}
                    onChange={(e) => setNoticeTitle(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-hidden focus:ring-1"
                    style={{ '--tw-ring-color': primaryColor } as React.CSSProperties}
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">공지 본문</label>
                  <textarea
                    placeholder="공지할 상세 내용을 정밀 작성해 주십시오..."
                    value={noticeContent}
                    onChange={(e) => setNoticeContent(e.target.value)}
                    rows={6}
                    className="w-full p-3.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-hidden focus:ring-1"
                    style={{ '--tw-ring-color': primaryColor } as React.CSSProperties}
                    required
                  />
                </div>

                <div className="flex items-center space-x-2.5 p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                  <input
                    type="checkbox"
                    id="isPinned"
                    checked={noticeIsPinned}
                    onChange={(e) => setNoticeIsPinned(e.target.checked)}
                    className="h-4 w-4 text-amber-500 border-slate-300 rounded-sm focus:ring-amber-500"
                  />
                  <label htmlFor="isPinned" className="text-xs font-bold text-slate-700 cursor-pointer flex items-center space-x-1">
                    <Pin className="w-3.5 h-3.5 text-amber-500" />
                    <span>이 공지를 목록 최상단에 항상 고정시키기 (상단 배너 노출)</span>
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl font-bold text-xs sm:text-sm text-white shadow-md cursor-pointer"
                  style={{ backgroundColor: primaryColor }}
                >
                  {editingNotice ? '공지 수정 완료' : '공지 게시하기'}
                </button>
              </form>
            </div>
          </div>
        )}

        {/* GENERAL POST FORM MODAL */}
        {showGeneralForm && (
          <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
            <div className="bg-white/95 backdrop-blur-lg rounded-2xl max-w-xl w-full border border-white/50 shadow-2xl p-6 md:p-8 text-left space-y-6">
              
              <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                <h3 className="font-sans text-lg sm:text-xl font-bold text-slate-900">
                  새 게시글 작성
                </h3>
                <button 
                  onClick={() => setShowGeneralForm(false)} 
                  className="text-slate-400 hover:text-slate-600 font-bold text-sm cursor-pointer"
                >
                  닫기
                </button>
              </div>

              <form onSubmit={handleGeneralSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">작성자 명</label>
                  <input
                    type="text"
                    placeholder="작성자 성함을 입력하세요..."
                    value={generalAuthor}
                    onChange={(e) => setGeneralAuthor(e.target.value)}
                    disabled={!!currentUser}
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-hidden focus:ring-1 disabled:bg-slate-100 disabled:cursor-not-allowed"
                    style={{ '--tw-ring-color': primaryColor } as React.CSSProperties}
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">글 제목</label>
                  <input
                    type="text"
                    placeholder="제목을 작성하세요..."
                    value={generalTitle}
                    onChange={(e) => setGeneralTitle(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-hidden focus:ring-1"
                    style={{ '--tw-ring-color': primaryColor } as React.CSSProperties}
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">상세 본문 내용</label>
                  <textarea
                    placeholder="내용을 정성껏 기입해주십시오..."
                    value={generalContent}
                    onChange={(e) => setGeneralContent(e.target.value)}
                    rows={6}
                    className="w-full p-3.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-hidden focus:ring-1"
                    style={{ '--tw-ring-color': primaryColor } as React.CSSProperties}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl font-bold text-xs sm:text-sm text-white shadow-md cursor-pointer"
                  style={{ backgroundColor: primaryColor }}
                >
                  게시글 올리기
                </button>
              </form>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
