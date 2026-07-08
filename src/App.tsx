/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Office from './components/Office';
import SupportBoard from './components/SupportBoard';
import InquiryBoard from './components/InquiryBoard';
import Footer from './components/Footer';
import AdminPanel from './components/AdminPanel';
import { 
  defaultWebsiteSettings, 
  defaultSEOSettings, 
  defaultProducts, 
  defaultNotices, 
  defaultInquiries,
  defaultGeneralPosts
} from './data/defaultData';
import { WebsiteSettings, SEOSettings, NoticePost, InquiryPost, User, GeneralPost, Comment } from './types';
import AuthModal from './components/AuthModal';
import { ShieldCheck, Sparkles, RefreshCcw, LayoutDashboard, Database } from 'lucide-react';
import { supabase } from './lib/supabase';

export default function App() {
  // 1. Initialize States from LocalStorage (with defaults fallback)
  const [settings, setSettings] = useState<WebsiteSettings>(() => {
    const saved = localStorage.getItem('itcon_settings');
    return saved ? JSON.parse(saved) : defaultWebsiteSettings;
  });

  const [seo, setSeo] = useState<SEOSettings>(() => {
    const saved = localStorage.getItem('itcon_seo');
    return saved ? JSON.parse(saved) : defaultSEOSettings;
  });

  const [notices, setNotices] = useState<NoticePost[]>(() => {
    const saved = localStorage.getItem('itcon_notices');
    const parsed = saved ? JSON.parse(saved) : defaultNotices;
    return Array.isArray(parsed) ? parsed.filter((n: any) => n && n.id && !n.id.toString().startsWith('notice-')) : [];
  });

  const [inquiries, setInquiries] = useState<InquiryPost[]>(() => {
    const saved = localStorage.getItem('itcon_inquiries');
    const parsed = saved ? JSON.parse(saved) : defaultInquiries;
    return Array.isArray(parsed) ? parsed.filter((i: any) => i && i.id && !i.id.toString().startsWith('inq-') && !i.id.toString().startsWith('inquiry-')) : [];
  });

  const [generalPosts, setGeneralPosts] = useState<GeneralPost[]>(() => {
    const saved = localStorage.getItem('itcon_general_posts');
    const parsed = saved ? JSON.parse(saved) : defaultGeneralPosts;
    return Array.isArray(parsed) ? parsed.filter((g: any) => g && g.id && !g.id.toString().startsWith('gen-') && !g.id.toString().startsWith('post-')) : [];
  });

  // UI state
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [boardTab, setBoardTab] = useState<'notice' | 'inquiry' | 'general'>('notice');

  // Authentication states
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('itcon_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  const handleAuthSuccess = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('itcon_current_user', JSON.stringify(user));
    if (user.isAdmin) {
      setIsAdminMode(true);
      setIsAdminPanelOpen(true);
    }
  };

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
    } catch (err) {
      console.error('Failed to sign out from Supabase Auth:', err);
    }
    setCurrentUser(null);
    localStorage.removeItem('itcon_current_user');
    setIsAdminMode(false);
    setIsAdminPanelOpen(false);
  };

  // Sync boardTab with activeSection navigation clicks
  useEffect(() => {
    if (activeSection === 'customer-support') {
      setBoardTab('notice');
    } else if (activeSection === 'contact-us') {
      setBoardTab('inquiry');
    }
  }, [activeSection]);

  // 2. Persist states on changes
  useEffect(() => {
    localStorage.setItem('itcon_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('itcon_seo', JSON.stringify(seo));
    // Live update page title matching dynamic SEO configuration
    document.title = seo.title;
  }, [seo]);

  useEffect(() => {
    localStorage.setItem('itcon_notices', JSON.stringify(notices));
  }, [notices]);

  useEffect(() => {
    localStorage.setItem('itcon_inquiries', JSON.stringify(inquiries));
  }, [inquiries]);

  useEffect(() => {
    localStorage.setItem('itcon_general_posts', JSON.stringify(generalPosts));
  }, [generalPosts]);

  // Fetch inquiries from Supabase on mount and synchronize auth session
  useEffect(() => {
    // 1. Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session && session.user) {
        const userObj = session.user;
        const email = userObj.email || '';
        const name = userObj.user_metadata?.name || email.split('@')[0] || '사용자';
        const isAdmin = !!userObj.user_metadata?.is_admin || email.toLowerCase() === 'tta11do5@gmail.com' || email.toLowerCase() === 'admin@itcon.co.kr';
        const user: User = {
          id: userObj.id,
          name,
          email,
          isAdmin,
          createdAt: userObj.created_at || new Date().toISOString(),
        };
        setCurrentUser(user);
        localStorage.setItem('itcon_current_user', JSON.stringify(user));
        if (isAdmin) {
          setIsAdminMode(true);
        }
      }
    });

    // 2. Listen to auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (session && session.user) {
        const userObj = session.user;
        const email = userObj.email || '';
        const name = userObj.user_metadata?.name || email.split('@')[0] || '사용자';
        const isAdmin = !!userObj.user_metadata?.is_admin || email.toLowerCase() === 'tta11do5@gmail.com' || email.toLowerCase() === 'admin@itcon.co.kr';
        const user: User = {
          id: userObj.id,
          name,
          email,
          isAdmin,
          createdAt: userObj.created_at || new Date().toISOString(),
        };
        setCurrentUser(user);
        localStorage.setItem('itcon_current_user', JSON.stringify(user));
        if (isAdmin) {
          setIsAdminMode(true);
        }
      } else if (event === 'SIGNED_OUT') {
        setCurrentUser(null);
        localStorage.removeItem('itcon_current_user');
        setIsAdminMode(false);
        setIsAdminPanelOpen(false);
      }
    });

    const fetchInquiries = async () => {
      try {
        const { data, error } = await supabase
          .from('inquiries')
          .select('*');

        if (error) {
          console.warn('Could not fetch inquiries from Supabase (maybe table inquiries does not exist yet?):', error);
        } else if (data && data.length > 0) {
          // Map database structure to our InquiryPost interface
          const mappedInquiries: InquiryPost[] = data.map((item: any) => ({
            id: String(item.id),
            title: item.title,
            content: item.content,
            author: item.author,
            email: item.email || undefined,
            isPrivate: !!(item.is_private ?? item.isPrivate ?? false),
            date: item.date || (item.created_at ? item.created_at.split('T')[0] : new Date().toISOString().split('T')[0]),
            status: item.status || 'pending',
            answer: item.answer || undefined
          }));
          
          setInquiries(mappedInquiries);
        }
      } catch (err) {
        console.error('Failed to load inquiries from Supabase:', err);
      }
    };

    const fetchGeneralPosts = async () => {
      try {
        const { data, error } = await supabase
          .from('general_posts')
          .select('*');

        if (error) {
          console.warn('Could not fetch general posts from Supabase (maybe table general_posts does not exist yet?):', error);
        } else if (data && data.length > 0) {
          const mappedGeneral: GeneralPost[] = data.map((item: any) => ({
            id: String(item.id),
            title: item.title,
            content: item.content,
            author: item.author,
            authorId: item.author_id || undefined,
            comments: Array.isArray(item.comments) ? item.comments : [],
            date: item.date || (item.created_at ? item.created_at.split('T')[0] : new Date().toISOString().split('T')[0])
          }));
          setGeneralPosts(mappedGeneral);
        }
      } catch (err) {
        console.error('Failed to load general posts from Supabase:', err);
      }
    };

    fetchInquiries();
    fetchGeneralPosts();

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  // Apply typography choice dynamically to document body
  useEffect(() => {
    const fontClass = settings.fontStyle === 'display' 
      ? 'font-display' 
      : settings.fontStyle === 'mono' 
        ? 'font-mono' 
        : 'font-sans';
    
    // Remove stale font classes and add new one
    document.body.classList.remove('font-sans', 'font-display', 'font-mono');
    document.body.classList.add(fontClass);
  }, [settings.fontStyle]);

  // 3. Action Handlers: Notice CRUD
  const handleAddNotice = (newPost: Omit<NoticePost, 'id' | 'date'>) => {
    const post: NoticePost = {
      ...newPost,
      id: `notice-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
    };
    setNotices((prev) => [post, ...prev]);
  };

  const handleEditNotice = (updatedPost: NoticePost) => {
    setNotices((prev) => prev.map((item) => (item.id === updatedPost.id ? updatedPost : item)));
  };

  const handleDeleteNotice = (id: string) => {
    setNotices((prev) => prev.filter((item) => item.id !== id));
  };

  // 4. Action Handlers: Inquiry Operations
  const handleAddInquiry = async (newPost: Omit<InquiryPost, 'id' | 'date' | 'status'>) => {
    const dateStr = new Date().toISOString().split('T')[0];
    const tempId = `inq-${Date.now()}`;
    const post: InquiryPost = {
      ...newPost,
      id: tempId,
      date: dateStr,
      status: 'pending',
    };
    
    // Add locally immediately (Optimistic update)
    setInquiries((prev) => [post, ...prev]);

    try {
      const { data, error } = await supabase
        .from('inquiries')
        .insert([
          {
            title: newPost.title,
            content: newPost.content,
            author: newPost.author,
            email: newPost.email || null,
            is_private: newPost.isPrivate,
            status: 'pending',
            date: dateStr
          }
        ])
        .select();

      if (error) {
        console.error('Error inserting inquiry into Supabase:', error);
      } else if (data && data.length > 0) {
        const dbPost = data[0];
        // Replace tempId with real database id
        setInquiries((prev) =>
          prev.map((item) =>
            item.id === tempId ? { ...item, id: String(dbPost.id) } : item
          )
        );
      }
    } catch (err) {
      console.error('Failed to submit to Supabase:', err);
    }
  };

  const handleAnswerInquiry = async (id: string, answer: string) => {
    setInquiries((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: 'answered' as const, answer } : item
      )
    );

    try {
      const { error } = await supabase
        .from('inquiries')
        .update({ status: 'answered', answer })
        .eq('id', id);

      if (error) {
        console.error('Error updating answer in Supabase:', error);
      }
    } catch (err) {
      console.error('Failed to update answer in Supabase:', err);
    }
  };

  const handleDeleteInquiry = async (id: string) => {
    setInquiries((prev) => prev.filter((item) => item.id !== id));

    try {
      const { error } = await supabase
        .from('inquiries')
        .delete()
        .eq('id', id);

      if (error) {
        console.error('Error deleting inquiry from Supabase:', error);
      }
    } catch (err) {
      console.error('Failed to delete inquiry from Supabase:', err);
    }
  };

  // 4.5 Action Handlers: General Board Operations
  const handleAddGeneralPost = async (newPost: Omit<GeneralPost, 'id' | 'date' | 'comments'>) => {
    const dateStr = new Date().toISOString().split('T')[0];
    const tempId = `gen-${Date.now()}`;
    const post: GeneralPost = {
      ...newPost,
      id: tempId,
      date: dateStr,
      comments: [],
    };

    // Add locally immediately (Optimistic update)
    setGeneralPosts((prev) => [post, ...prev]);

    try {
      const { data, error } = await supabase
        .from('general_posts')
        .insert([
          {
            title: newPost.title,
            content: newPost.content,
            author: newPost.author,
            author_id: newPost.authorId || null,
            comments: [],
            date: dateStr
          }
        ])
        .select();

      if (error) {
        console.error('Error inserting general post into Supabase:', error);
      } else if (data && data.length > 0) {
        const dbPost = data[0];
        setGeneralPosts((prev) =>
          prev.map((item) =>
            item.id === tempId ? { ...item, id: String(dbPost.id) } : item
          )
        );
      }
    } catch (err) {
      console.error('Failed to submit general post to Supabase:', err);
    }
  };

  const handleDeleteGeneralPost = async (id: string) => {
    setGeneralPosts((prev) => prev.filter((item) => item.id !== id));

    try {
      const { error } = await supabase
        .from('general_posts')
        .delete()
        .eq('id', id);

      if (error) {
        console.error('Error deleting general post from Supabase:', error);
      }
    } catch (err) {
      console.error('Failed to delete general post from Supabase:', err);
    }
  };

  const handleAddComment = async (postId: string, commentData: Omit<Comment, 'id' | 'date'>) => {
    const dateStr = new Date().toISOString().split('T')[0];
    const newComment: Comment = {
      ...commentData,
      id: `comment-${Date.now()}`,
      date: dateStr
    };

    let updatedComments: Comment[] = [];

    setGeneralPosts((prev) =>
      prev.map((post) => {
        if (post.id === postId) {
          const currentComments = post.comments || [];
          updatedComments = [...currentComments, newComment];
          return { ...post, comments: updatedComments };
        }
        return post;
      })
    );

    // If post is stored in Supabase (numeric ID), update there as well
    if (!postId.startsWith('gen-')) {
      try {
        const { error } = await supabase
          .from('general_posts')
          .update({ comments: updatedComments })
          .eq('id', postId);

        if (error) {
          console.error('Error updating comments in Supabase:', error);
        }
      } catch (err) {
        console.error('Failed to sync comment with Supabase:', err);
      }
    }
  };

  const handleDeleteComment = async (postId: string, commentId: string) => {
    let updatedComments: Comment[] = [];

    setGeneralPosts((prev) =>
      prev.map((post) => {
        if (post.id === postId) {
          const currentComments = post.comments || [];
          updatedComments = currentComments.filter((c) => c.id !== commentId);
          return { ...post, comments: updatedComments };
        }
        return post;
      })
    );

    if (!postId.startsWith('gen-')) {
      try {
        const { error } = await supabase
          .from('general_posts')
          .update({ comments: updatedComments })
          .eq('id', postId);

        if (error) {
          console.error('Error deleting comment in Supabase:', error);
        }
      } catch (err) {
        console.error('Failed to delete comment in Supabase:', err);
      }
    }
  };

  // 5. Simulated Actions for Interactive Demonstration
  const handleSimulateInquiry = () => {
    const simulatedInquiriesList = [
      {
        title: 'HCI 하드웨어 이중화 장애 시 자동 페일오버 시간 검증 요청',
        content: `안녕하세요, 신설 ERP 인프라 기획 부서의 박민우 대리입니다.

당사가 검토 중인 ITCON 고성능 하이퍼컨버지드(HCI) 서버 어플리케이션 환경에서 물리 노드 하나가 예기치 않게 셧다운되었을 때, 세컨더리 예비 노드로 가상 스토리지 볼륨이 안전하게 백그라운드 재마운트 완료되는 소요 시간이 평균 몇 초 인가요?

저희 공공 금융 SLA 지침 기준인 3분 이내 복구 및 대역폭 유지가 가능할지 실제 백서 데이터가 필요합니다.`,
        author: '박민우 대리',
        email: 'mw.park@erp-finance.co.kr',
        isPrivate: false,
      },
      {
        title: '군사 작전 및 국가 보안망 전용 암호화 스토리지 칩 탑재 가능 여부',
        content: `안녕하세요. 국방 정보통신 연구원의 신선경 선임입니다.

현재 구축 중인 군 내부 전용 프라이빗 스토리지 인프라 구축 건으로 문의 드립니다.
ITCON PureNVMe 어레이 내 각 드라이브별 하드웨어 수준의 AES-256 비트 암호 가속 모듈(WORM)에 저희 연구소에서 검증한 독자 KCMVP 국산 칩셋을 커스텀 인서트하여 드라이버를 로드할 수 있는지 검토를 요청 드립니다. 

망분리 환경이라 현장 당사 엔지니어 입회 하에 작업이 필요할 수 있습니다.`,
        author: '신선경 연구원',
        email: 'sk.shin@defence-net.re.kr',
        isPrivate: true,
      }
    ];

    // Select randomly
    const randomItem = simulatedInquiriesList[Math.floor(Math.random() * simulatedInquiriesList.length)];
    handleAddInquiry(randomItem);
    
    // Smooth scroll to contact-us
    const boardElement = document.getElementById('contact-us');
    if (boardElement) {
      boardElement.scrollIntoView({ behavior: 'smooth' });
    }
    
    alert('🎉 가상의 신규 고객 문의가 성공적으로 접수되었습니다. [고객지원 및 문의] 목록을 확인해 주십시오!');
  };

  const handleResetToDefault = () => {
    if (confirm('모든 사용자 정의 콘텐츠와 설정을 공장 초기 상태로 되돌리시겠습니까?')) {
      localStorage.removeItem('itcon_settings');
      localStorage.removeItem('itcon_seo');
      localStorage.removeItem('itcon_notices');
      localStorage.removeItem('itcon_inquiries');
      localStorage.removeItem('itcon_general_posts');

      setSettings(defaultWebsiteSettings);
      setSeo(defaultSEOSettings);
      setNotices(defaultNotices);
      setInquiries(defaultInquiries);
      setGeneralPosts(defaultGeneralPosts);
      setIsAdminMode(false);
      setIsAdminPanelOpen(false);
      
      alert('초기화 완료되었습니다!');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col justify-between selection:bg-slate-900 selection:text-white relative">
      
      {/* Ambient glowing background blobs for Frosted Glass effect */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-gradient-to-tr from-slate-50 via-slate-100 to-slate-50">
        <div 
          className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full blur-[140px] opacity-25 animate-pulse"
          style={{ backgroundColor: `${settings.primaryColor}` }}
        />
        <div 
          className="absolute top-1/3 -right-40 w-[500px] h-[500px] rounded-full blur-[120px] opacity-20"
          style={{ backgroundColor: `${settings.primaryColor}` }}
        />
        <div 
          className="absolute -bottom-20 left-1/3 w-[550px] h-[550px] rounded-full blur-[130px] opacity-15"
          style={{ backgroundColor: `${settings.primaryColor}` }}
        />
      </div>

      {/* Floating Admin Ribbon */}
      {isAdminMode && (
        <div className="sticky top-0 z-55 bg-slate-950/90 backdrop-blur-md text-white text-xs py-2 px-4 flex flex-col sm:flex-row items-center justify-between gap-2.5 border-b border-slate-800/80 shadow-lg">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400 animate-pulse" />
            <span className="font-bold tracking-wide">ITCON 관리자 세션 로그인 중</span>
            <span className="text-[10px] text-slate-500 bg-slate-800 px-1.5 py-0.5 rounded-sm">Frontend State Sync</span>
          </div>

          <div className="flex items-center space-x-3.5">
            {/* Launch Admin Dashboard Drawer */}
            <button
              onClick={() => setIsAdminPanelOpen(true)}
              className="flex items-center space-x-1 px-3 py-1 bg-white hover:bg-slate-100 text-slate-950 font-bold rounded-md shadow-xs transition-colors cursor-pointer"
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>실시간 커스터마이징 대시보드</span>
            </button>

            {/* Simulated Customer Inquiry Trigger */}
            <button
              onClick={handleSimulateInquiry}
              className="flex items-center space-x-1 px-3 py-1 bg-violet-600 hover:bg-violet-500 text-white font-bold rounded-md shadow-xs transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>가상 문의 등록 시뮬레이터</span>
            </button>

            {/* Reset Defaults button */}
            <button
              onClick={handleResetToDefault}
              className="flex items-center space-x-1 px-2.5 py-1 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 rounded-md transition-colors cursor-pointer"
              title="데이터 초기화"
            >
              <RefreshCcw className="w-3 h-3" />
              <span>초기화</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Layout Component Wrapper */}
      <div className="flex-1 flex flex-col justify-between relative z-10">
        
        {/* Navigation Bar */}
        <Navbar
          companyName={settings.companyName}
          primaryColor={settings.primaryColor}
          isAdminMode={isAdminMode}
          setIsAdminMode={(val) => {
            setIsAdminMode(val);
            if (val) {
              // Open panel by default when entering admin mode to onboard users
              setIsAdminPanelOpen(true);
            }
          }}
          activeSection={activeSection}
          setActiveSection={setActiveSection}
          currentUser={currentUser}
          onLogout={handleLogout}
          onOpenAuthModal={() => setIsAuthModalOpen(true)}
        />

        {/* Hero Banner Section */}
        <Hero
          heroTitle={settings.heroTitle}
          heroSubtitle={settings.heroSubtitle}
          primaryColor={settings.primaryColor}
          companyName={settings.companyName}
          onNavigateToBoard={() => {
            setActiveSection('contact-us');
            document.getElementById('contact-us')?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* Office & Naver Maps Section (Company Profile) */}
        <Office primaryColor={settings.primaryColor} />

        {/* Technical Capabilities Bento Section */}
        <About
          aboutTitle={settings.aboutTitle}
          aboutSubtitle={settings.aboutSubtitle}
          products={defaultProducts}
          primaryColor={settings.primaryColor}
        />

        {/* Support Board Section (Notice, General Board) */}
        <SupportBoard
          notices={notices}
          generalPosts={generalPosts}
          primaryColor={settings.primaryColor}
          isAdminMode={isAdminMode}
          onAddNotice={handleAddNotice}
          onEditNotice={handleEditNotice}
          onDeleteNotice={handleDeleteNotice}
          onAddGeneralPost={handleAddGeneralPost}
          onDeleteGeneralPost={handleDeleteGeneralPost}
          onAddComment={handleAddComment}
          onDeleteComment={handleDeleteComment}
          currentUser={currentUser}
        />

        {/* Inquiry Board Section (1:1 Q&A Inquiry) */}
        <InquiryBoard
          inquiries={inquiries}
          primaryColor={settings.primaryColor}
          isAdminMode={isAdminMode}
          onAddInquiry={handleAddInquiry}
          onAnswerInquiry={handleAnswerInquiry}
          onDeleteInquiry={handleDeleteInquiry}
          currentUser={currentUser}
        />

        {/* Enterprise Grade Footer */}
        <Footer
          companyName={settings.companyName}
          primaryColor={settings.primaryColor}
          facebookUrl={seo.facebookUrl}
          instagramUrl={seo.instagramUrl}
          linkedinUrl={seo.linkedinUrl}
        />

      </div>

      {/* Sliding Customizer / Admin Dashboard Drawer */}
      <AdminPanel
        isOpen={isAdminPanelOpen}
        onClose={() => setIsAdminPanelOpen(false)}
        settings={settings}
        onUpdateSettings={(newSettings) => setSettings((prev) => ({ ...prev, ...newSettings }))}
        seo={seo}
        onUpdateSEO={(newSEO) => setSeo((prev) => ({ ...prev, ...newSEO }))}
        notices={notices}
        inquiries={inquiries}
        primaryColor={settings.primaryColor}
      />

      {/* Login & Sign Up Portal Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        primaryColor={settings.primaryColor}
        onAuthSuccess={handleAuthSuccess}
      />

    </div>
  );
}
