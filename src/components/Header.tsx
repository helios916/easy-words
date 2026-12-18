import React from 'react';
import { BookMarked, Coffee, Sparkles } from 'lucide-react';
import { AccentType, UiLang } from '../types/vocab';
import { UI_TEXT } from '../i18n/ui';

interface HeaderProps {
  uiLang: UiLang;
  onToggleUiLang: (lang: UiLang) => void;
  onGoHome: () => void;
  accent: AccentType;
  onToggleAccent: (accent: AccentType) => void;
  mistakeCount: number;
  onOpenReview: () => void;
  onOpenSupport: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  uiLang,
  onToggleUiLang,
  onGoHome,
  accent,
  onToggleAccent,
  mistakeCount,
  onOpenReview,
  onOpenSupport,
}) => {
  const t = UI_TEXT[uiLang];

  return (
    <header className="sticky top-0 z-30 border-b border-[#EDE8DE] bg-[#FDFBF7]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-3 sm:px-6">
        {/* Brand */}
        <button
          onClick={onGoHome}
          className="group flex items-center gap-2.5 rounded-2xl px-1.5 py-1 text-left transition hover:bg-[#F5EFE6]"
          aria-label={t.goHomeAria}
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#FFE7C7] border-2 border-[#2C2825] shadow-[0_2px_0_#2C2825] transition group-hover:-translate-y-0.5">
            <Sparkles className="h-5 w-5 text-[#F27D42]" />
          </span>
          <div className="min-w-0">
            <div className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#2C2825] leading-none">
              EasyWords
            </div>
            <div className="mt-0.5 hidden sm:block text-xs font-semibold text-[#857C73] truncate">
              {t.brandSubtitle}
            </div>
          </div>
        </button>

        {/* Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          {/* Chinese / English UI toggle */}
          <div
            className="flex items-center rounded-full border border-[#E5DEC9] bg-white p-0.5 text-xs font-bold shadow-xs"
            role="group"
            aria-label="Language / 语言切换"
          >
            <button
              onClick={() => onToggleUiLang('zh')}
              className={`rounded-full px-2.5 py-1 transition ${
                uiLang === 'zh'
                  ? 'bg-[#F27D42] text-white'
                  : 'text-[#6B635B] hover:text-[#2C2825]'
              }`}
            >
              中文
            </button>
            <button
              onClick={() => onToggleUiLang('en')}
              className={`rounded-full px-2.5 py-1 transition ${
                uiLang === 'en'
                  ? 'bg-[#F27D42] text-white'
                  : 'text-[#6B635B] hover:text-[#2C2825]'
              }`}
            >
              EN
            </button>
          </div>

          {/* US / UK Accent toggle */}
          <div
            className="flex items-center rounded-full border border-[#E5DEC9] bg-white p-0.5 text-xs font-bold shadow-xs"
            role="group"
            aria-label={t.accentAria}
          >
            <button
              onClick={() => onToggleAccent('en-US')}
              className={`rounded-full px-2.5 py-1 transition ${
                accent === 'en-US'
                  ? 'bg-[#2C2825] text-white'
                  : 'text-[#6B635B] hover:text-[#2C2825]'
              }`}
            >
              {t.accentUS}
            </button>
            <button
              onClick={() => onToggleAccent('en-GB')}
              className={`rounded-full px-2.5 py-1 transition ${
                accent === 'en-GB'
                  ? 'bg-[#2C2825] text-white'
                  : 'text-[#6B635B] hover:text-[#2C2825]'
              }`}
            >
              {t.accentUK}
            </button>
          </div>

          {/* Mistake / Review Notebook */}
          <button
            onClick={onOpenReview}
            className="relative flex items-center gap-1.5 rounded-full border border-[#E5DEC9] bg-white px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm font-bold text-[#2C2825] shadow-xs transition hover:border-[#F27D42] hover:bg-[#FFF8F3]"
          >
            <BookMarked className="h-4 w-4 text-[#F27D42]" />
            <span className="hidden md:inline">{t.reviewNotebook}</span>
            {mistakeCount > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#F27D42] px-1.5 text-[11px] font-extrabold text-white">
                {mistakeCount}
              </span>
            )}
          </button>

          {/* Buy Me a Coffee / Support */}
          <button
            onClick={onOpenSupport}
            className="flex items-center gap-1.5 rounded-full border border-[#F5D6B8] bg-[#FFF4E8] px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm font-bold text-[#9F4A17] transition hover:bg-[#FFE8D1]"
          >
            <Coffee className="h-4 w-4" />
            <span className="hidden md:inline">{t.supportProject}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
