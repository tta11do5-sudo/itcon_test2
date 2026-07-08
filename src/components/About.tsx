/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ProductSolution } from '../types';
import * as Icons from 'lucide-react';

interface AboutProps {
  aboutTitle: string;
  aboutSubtitle: string;
  products: ProductSolution[];
  primaryColor: string;
}

export default function About({
  aboutTitle,
  aboutSubtitle,
  products,
  primaryColor,
}: AboutProps) {
  return (
    <section className="bg-transparent py-24 relative" id="solutions">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-white/60 backdrop-blur-xs border border-white/40 rounded-full shadow-xs">
            <span className="flex h-1.5 w-1.5 rounded-full" style={{ backgroundColor: primaryColor }} />
            <span className="text-[11px] font-bold text-slate-500 tracking-wider uppercase">Our Capabilities</span>
          </div>
          <h2 className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            {aboutTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-500 max-w-2xl mx-auto font-normal leading-relaxed">
            {aboutSubtitle}
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {products.map((product) => {
            // Dynamically map icon strings to Lucide icon components
            const IconComponent = (Icons as any)[product.icon] || Icons.HelpCircle;
            
            return (
              <div 
                key={product.id}
                className="bg-white/60 backdrop-blur-md rounded-2xl p-8 border border-white/50 shadow-xs transition-all duration-300 hover:bg-white/80 hover:shadow-xl hover:border-white/60 hover:-translate-y-1.5 flex flex-col justify-between"
              >
                <div className="space-y-6">
                  {/* Icon Frame */}
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-md shadow-slate-100"
                    style={{ backgroundColor: `${primaryColor}` }}
                  >
                    <IconComponent className="w-6 h-6" />
                  </div>

                  {/* Title & Desc */}
                  <div className="space-y-2">
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                      {product.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 font-normal leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  {/* Divider */}
                  <div className="h-px bg-slate-100 w-full" />

                  {/* Features List */}
                  <ul className="space-y-3">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start text-xs sm:text-sm text-slate-600 font-normal">
                        <span 
                          className="mr-2.5 mt-1 flex-shrink-0 w-1.5 h-1.5 rounded-full"
                          style={{ backgroundColor: primaryColor }}
                        />
                        <span className="leading-tight">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Decor */}
                <div className="mt-8 pt-4 border-t border-slate-50 flex items-center justify-between text-xs font-semibold text-slate-500">
                  <span className="uppercase tracking-wider">Enterprise Grade</span>
                  <span style={{ color: primaryColor }}>ITCON Verified</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Trust Stats banner */}
        <div className="mt-16 bg-white/50 backdrop-blur-md border border-white/45 rounded-2xl p-8 shadow-sm grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="space-y-1">
            <p className="text-3xl font-extrabold text-slate-900">50+</p>
            <p className="text-xs font-medium text-slate-400">국내외 주요 대기업 고객사</p>
          </div>
          <div className="space-y-1">
            <p className="text-3xl font-extrabold text-slate-900">2,400TB+</p>
            <p className="text-xs font-medium text-slate-400">구축 누적 스토리지 가용량</p>
          </div>
          <div className="space-y-1">
            <p className="text-3xl font-extrabold text-slate-900">24/7/365</p>
            <p className="text-xs font-medium text-slate-400">실시간 원격 기술 대응 관제</p>
          </div>
          <div className="space-y-1">
            <p className="text-3xl font-extrabold text-slate-900">100%</p>
            <p className="text-xs font-medium text-slate-400">소프트웨어 원천 기술 보유</p>
          </div>
        </div>

      </div>
    </section>
  );
}
