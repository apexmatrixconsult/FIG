import React, { useState } from 'react';
import { ArrowRight, MapPin, X } from 'lucide-react';
import { NewsItem } from '../types/church';
import { ModalDialog } from './ModalDialog';
import { ResilientImage } from './ResilientImage';

interface NewsSectionProps {
  newsItems: NewsItem[];
}

const EditorialThemeGraphic: React.FC<{ theme: NewsItem['visualTheme'] }> = ({
  theme,
}) => {
  if (theme === 'worship') {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#1E3A8A] via-[#172E6E] to-[#111827] flex items-center justify-center p-6 text-white">
        <svg viewBox="0 0 240 150" className="w-full max-w-[220px]" fill="none" aria-hidden="true">
          <rect x="14" y="20" width="212" height="110" rx="12" stroke="rgba(255,255,255,0.18)" />
          {[36, 54, 72, 90, 108, 126, 144, 162, 180, 198].map((x, idx) => {
            const heights = [28, 46, 68, 52, 82, 60, 74, 42, 58, 30];
            const h = heights[idx];
            const y = 75 - h / 2;
            return (
              <rect
                key={x}
                x={x}
                y={y}
                width="8"
                height={h}
                rx="4"
                fill={idx === 4 || idx === 6 ? '#DC2626' : 'rgba(250,249,246,0.78)'}
              />
            );
          })}
          <text
            x="120"
            y="142"
            textAnchor="middle"
            fill="rgba(255,255,255,0.65)"
            fontSize="10"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            FIG WORSHIP CULTURE · CAPE TOWN
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-gradient-to-br from-[#FAF9F6] via-[#F3EFE6] to-[#E5DEC9] flex items-center justify-center p-6 text-[#111827]">
      <svg viewBox="0 0 240 150" className="w-full max-w-[220px]" fill="none" aria-hidden="true">
        <circle cx="92" cy="72" r="36" stroke="#1E3A8A" strokeWidth="2.5" />
        <circle cx="148" cy="72" r="36" stroke="#DC2626" strokeWidth="2.5" />
        <path
          d="M120 44V100M105 64H135"
          stroke="#111827"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <text
          x="120"
          y="134"
          textAnchor="middle"
          fill="#4B5563"
          fontSize="10"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          FAMILY INSTITUTION INTENSIVE
        </text>
      </svg>
    </div>
  );
};

export const NewsSection: React.FC<NewsSectionProps> = ({ newsItems }) => {
  const [activeArticle, setActiveArticle] = useState<NewsItem | null>(null);

  return (
    <section id="news" className="below-fold-section py-16 sm:py-20 border-t border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#DC2626] mb-2">
            Latest News &amp; Community Impact
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#111827] tracking-tight text-balance">
            Serving homes and neighbourhoods across Cape Town.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newsItems.map((item) => (
            <article
              key={item.id}
              className="group bg-white border border-[#E5E7EB] rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between transition-[transform,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#1E3A8A]/40 hover:shadow-md"
            >
              <div>
                <div className="aspect-[4/3] overflow-hidden bg-[#FAF9F6]">
                  {item.imageUrl ? (
                    <ResilientImage
                      src={item.imageUrl}
                      alt={item.title}
                      title={item.title}
                      className="w-full h-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                    />
                  ) : (
                    <EditorialThemeGraphic theme={item.visualTheme} />
                  )}
                </div>

                <div className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#4B5563] mb-2">
                    <span className="text-[#1E3A8A] font-semibold">{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.publishedLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.location}</span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#111827] mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#4B5563] leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3 border-t border-[#E5E7EB] flex items-center justify-between gap-3">
                <span className="text-xs font-semibold text-[#DC2626] min-w-0 truncate">
                  {item.impactStat}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveArticle(item)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111827] hover:text-[#1E3A8A] transition-colors duration-200 cursor-pointer shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] rounded"
                >
                  <span>Read More</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Editorial Reader Modal */}
      <ModalDialog
        isOpen={!!activeArticle}
        onClose={() => setActiveArticle(null)}
        labelledBy="news-modal-title"
        maxWidthClass="max-w-2xl"
        panelClassName="p-0"
      >
        {activeArticle && (
          <>
            <div className="aspect-[16/9] overflow-hidden relative bg-[#FAF9F6]">
              {activeArticle.imageUrl ? (
                <ResilientImage
                  src={activeArticle.imageUrl}
                  alt={activeArticle.title}
                  title={activeArticle.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <EditorialThemeGraphic theme={activeArticle.visualTheme} />
              )}
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close news story"
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/95 text-[#111827] flex items-center justify-center shadow hover:bg-white transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#4B5563] mb-2">
                <span className="font-semibold text-[#DC2626]">{activeArticle.category}</span>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.publishedLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#1E3A8A]" />
                  {activeArticle.location}
                </span>
              </div>

              <h3
                id="news-modal-title"
                className="font-display text-2xl sm:text-3xl font-bold text-[#111827] mb-4"
              >
                {activeArticle.title}
              </h3>

              <div className="space-y-4 text-sm sm:text-base text-[#4B5563] leading-relaxed">
                {activeArticle.body.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 pt-5 border-t border-[#E5E7EB] flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-semibold text-[#1E3A8A]">
                  {activeArticle.impactStat}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-[#1E3A8A] hover:bg-[#172E6E] transition-colors duration-200 cursor-pointer"
                >
                  Close Article
                </button>
              </div>
            </div>
          </>
        )}
      </ModalDialog>
    </section>
  );
};
