/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowRight, Cpu, Database, Server, ChevronRight } from 'lucide-react';

interface HeroProps {
  heroTitle: string;
  heroSubtitle: string;
  primaryColor: string;
  companyName: string;
  onNavigateToBoard: () => void;
}

export default function Hero({
  heroTitle,
  heroSubtitle,
  primaryColor,
  companyName,
  onNavigateToBoard,
}: HeroProps) {
  return (
    <div className="relative bg-transparent pt-20 pb-24 overflow-hidden" id="home">
      {/* Decorative Grid and Lighting Effects */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-35">
        <div 
          className="absolute -top-40 -right-40 w-120 h-120 rounded-full blur-[140px]"
          style={{ backgroundColor: `${primaryColor}18` }}
        />
        <div 
          className="absolute top-1/2 -left-40 w-96 h-96 rounded-full blur-[120px]"
          style={{ backgroundColor: `${primaryColor}12` }}
        />
        
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.2)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.2)_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text Content Column */}
          <div className="lg:col-span-7 space-y-8 text-left">
            {/* Tag */}
            <div className="inline-flex items-center space-x-2 bg-white/60 backdrop-blur-xs border border-white/40 rounded-full px-3.5 py-1.5 shadow-xs">
              <span className="flex h-2 w-2 rounded-full" style={{ backgroundColor: primaryColor }} />
              <span className="text-xs font-bold text-slate-600 tracking-wider uppercase">
                {companyName} Enterprise Infrastructure
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="font-sans font-extrabold tracking-tight text-slate-900 leading-[1.15]" style={{ fontSize: '55px' }}>
              {heroTitle}
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-500 font-normal leading-relaxed max-w-2xl">
              {heroSubtitle}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={onNavigateToBoard}
                className="inline-flex items-center justify-center px-6 py-3.5 border border-transparent text-sm font-semibold rounded-xl text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
                style={{ backgroundColor: primaryColor }}
              >
                무료 기술 상담 신청
                <ArrowRight className="ml-2 w-4 h-4" />
              </button>
              <a
                href="#solutions"
                className="inline-flex items-center justify-center px-6 py-3.5 border border-white/50 bg-white/40 backdrop-blur-xs text-sm font-semibold rounded-xl text-slate-700 hover:bg-white/60 hover:border-white/60 transition-all duration-200 cursor-pointer"
              >
                주요 솔루션 둘러보기
                <ChevronRight className="ml-1 w-4 h-4 text-slate-400" />
              </a>
            </div>

            {/* Feature Badges */}
            <div className="pt-6 border-t border-slate-100 grid grid-cols-3 gap-4">
              <div>
                <p className="text-2xl font-bold" style={{ color: primaryColor }}>99.999%</p>
                <p className="text-xs font-medium text-slate-500 mt-1">시스템 고가용성 보장</p>
              </div>
              <div>
                <p className="text-2xl font-bold" style={{ color: primaryColor }}>X 4.5</p>
                <p className="text-xs font-medium text-slate-500 mt-1">실시간 중복 압축률</p>
              </div>
              <div>
                <p className="text-2xl font-bold" style={{ color: primaryColor }}>15분 미만</p>
                <p className="text-xs font-medium text-slate-500 mt-1">최단 재해 복구 시간(RTO)</p>
              </div>
            </div>
          </div>

          {/* Interactive Server Visual Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Glow background behind mockup */}
              <div 
                className="absolute inset-0 rounded-3xl blur-2xl opacity-20 transform -rotate-3"
                style={{ backgroundColor: primaryColor }}
              />

              {/* Hardware Mockup Box */}
              <div className="relative bg-slate-950/80 backdrop-blur-md rounded-2xl p-6 border border-white/10 shadow-2xl text-left font-mono text-xs text-slate-400">
                {/* Window header */}
                <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
                  <div className="flex space-x-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  </div>
                  <span className="text-[10px] text-slate-600 font-sans font-medium uppercase tracking-wider">ITCON Console OS v2.5</span>
                </div>

                {/* Simulated Server Stats */}
                <div className="space-y-4">
                  <div className="space-y-1">
                    <p className="text-[10px] text-slate-600 uppercase">System Status</p>
                    <div className="flex items-center space-x-2 text-emerald-400">
                      <span className="flex h-2 w-2 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ backgroundColor: primaryColor }} />
                        <span className="relative inline-flex rounded-full h-2 w-2" style={{ backgroundColor: primaryColor }} />
                      </span>
                      <span className="font-semibold text-xs tracking-wide">CORE_SYSTEM_ONLINE</span>
                    </div>
                  </div>

                  {/* Active Hardware Modules */}
                  <div className="bg-slate-900/40 backdrop-blur-xs p-3.5 rounded-lg border border-white/5 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 text-slate-300">
                        <Server className="w-4 h-4" style={{ color: primaryColor }} />
                        <span className="font-sans font-semibold text-[11px]">ITCON-NVMe-Rack_01</span>
                      </div>
                      <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-md font-sans">ACTIVE</span>
                    </div>
                    {/* Simulated loading bar */}
                    <div className="w-full bg-slate-800/50 rounded-full h-1 overflow-hidden">
                      <div className="h-full rounded-full animate-pulse" style={{ backgroundColor: primaryColor, width: '74%' }} />
                    </div>
                    <div className="flex justify-between text-[10px] text-slate-500">
                      <span>NVMe RAID 10 Array</span>
                      <span>104.3 TB / 140 TB</span>
                    </div>
                  </div>

                  <div className="bg-slate-900/40 backdrop-blur-xs p-3.5 rounded-lg border border-white/5 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 text-slate-300">
                        <Database className="w-4 h-4" style={{ color: primaryColor }} />
                        <span className="font-sans font-semibold text-[11px]">Hybrid-Cloud-Backup_Sync</span>
                      </div>
                      <span className="text-[10px] bg-slate-500/10 text-slate-400 px-2 py-0.5 rounded-md font-sans">SYNCED</span>
                    </div>
                    {/* Simulated loading bar */}
                    <div className="w-full bg-slate-800/50 rounded-full h-1 overflow-hidden">
                      <div className="h-full rounded-full" style={{ backgroundColor: primaryColor, width: '100%' }} />
                    </div>
                    <div className="flex justify-between text-[10px] text-slate-500">
                      <span>RPO=0 DR Replication</span>
                      <span>Next Sync: Instantly</span>
                    </div>
                  </div>

                  {/* Terminal code lines */}
                  <div className="pt-2 border-t border-slate-800/80 space-y-1 text-[10px] text-slate-500">
                    <p><span className="text-indigo-400">itcon@node-primary:~$</span> sysctl -a | grep itcon_storage</p>
                    <p className="text-slate-400">itcon_storage.dedup_ratio = 4.51</p>
                    <p className="text-slate-400">itcon_storage.encryption = AES-256-XTS</p>
                    <p className="text-emerald-400">✓ All 12/12 controller nodes health-checked perfectly</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
