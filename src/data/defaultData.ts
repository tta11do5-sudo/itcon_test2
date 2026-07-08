/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { WebsiteSettings, SEOSettings, ProductSolution, NoticePost, InquiryPost, GeneralPost } from '../types';

export const defaultWebsiteSettings: WebsiteSettings = {
  companyName: 'ITCON',
  heroTitle: '차세대 하이브리드 클라우드 서버·스토리지 솔루션',
  heroSubtitle: '비즈니스의 안정성과 초고속 데이터 처리를 보장하는 ITCON의 맞춤형 엔터프라이즈 하드웨어 및 어플리케이션 솔루션입니다.',
  primaryColor: '#7C3AED', // Violet 600
  fontStyle: 'sans',
  aboutTitle: 'ITCON만의 핵심 서버 & 스토리지 기술',
  aboutSubtitle: '글로벌 엔터프라이즈 환경에서 완벽하게 검증된 최첨단 인프라 어플리케이션 솔루션을 제공합니다.',
};

export const defaultSEOSettings: SEOSettings = {
  title: 'ITCON - 엔터프라이즈 IT 솔루션 전문 기업',
  description: '고성능 가상화 서버, 올플래시 스토리지 어플리케이션 및 하이브리드 클라우드 데이터 관리 인프라 전문 기업 ITCON입니다.',
  keywords: 'ITCON, 서버스토리지, 클라우드인프라, 올플래시스토리지, 데이터솔루션, 재해복구, 백업솔루션',
  ogImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&h=630&q=80',
  facebookUrl: 'https://facebook.com/itcon.solutions',
  instagramUrl: 'https://instagram.com/itcon.solutions',
  linkedinUrl: 'https://linkedin.com/company/itcon-solutions',
};

export const defaultProducts: ProductSolution[] = [
  {
    id: 'prod-1',
    title: '엔터프라이즈 고성능 서버',
    description: '고밀도 연산 및 대규모 가상화 환경에 최적화된 하이퍼컨버지드 인프라(HCI) 하드웨어 및 서버 어플리케이션입니다.',
    icon: 'Cpu',
    features: [
      '최신 Intel Xeon / AMD EPYC 다중 코어 프로세서 지원',
      '핫스왑 가능한 이중 전원 장치 및 팬 구성',
      '지능형 원격 서버 관리 모듈(IPMI 2.0 / iLO 호환)',
      '최대 2TB 대용량 고속 DDR5 ECC 메모리 지원'
    ]
  },
  {
    id: 'prod-2',
    title: '올플래시 & 하이브리드 스토리지',
    description: '밀리초 이하의 초저지연 성능을 제공하는 NVMe 기반 올플래시 스토리지 및 무제한 클라우드 아카이빙 연동 어플리케이션입니다.',
    icon: 'HardDrive',
    features: [
      '엔드투엔드 NVMe 초고속 대역폭 및 성능 보장',
      '실시간 중복 제거 및 데이터 압축 기능 제공',
      '자동 계층화(Dynamic Tiering)를 통한 비용 절감',
      '무중단 스토리지 용량 증설 및 스케일아웃 아키텍처'
    ]
  },
  {
    id: 'prod-3',
    title: '재해 복구 & 가상 백업 시스템',
    description: '어떤 불의의 사고에서도 실시간으로 안전하게 비즈니스를 연속시킬 수 있는 고성능 백업 및 재해 복구(DR) 솔루션입니다.',
    icon: 'ShieldAlert',
    features: [
      '제로 데이터 손실(RPO=0) 및 즉각적 복구(RTO<15분)',
      'AES-256 비트 암호화 기반 불변 스토리지 백업',
      '멀티 리전 퍼블릭 클라우드 원격 복제 솔루션',
      '랜섬웨어 사전 차단용 데이터 위변조 방지(WORM)'
    ]
  }
];

export const defaultNotices: NoticePost[] = [];

export const defaultInquiries: InquiryPost[] = [];

export const defaultGeneralPosts: GeneralPost[] = [];
