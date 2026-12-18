import React, { useEffect, useState } from 'react';
import { Coffee, ExternalLink, Globe, Heart, QrCode, X } from 'lucide-react';
import { SUPPORT_CONFIG } from '../config/support';

interface SupportModalProps {
  onClose: () => void;
}

export const SupportModal: React.FC<SupportModalProps> = ({ onClose }) => {
  const [tab, setTab] = useState<'domestic' | 'overseas'>('domestic');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const { domestic, overseas } = SUPPORT_CONFIG;
  const hasDomestic = Boolean(domestic.afdianUrl || domestic.qrImageUrl);
  const hasOverseas = Boolean(
    overseas.dodoUrl || overseas.dodoQrImageUrl || overseas.kofiUrl || overseas.bmcUrl
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2C2825]/45 p-3 sm:p-5 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border-2 border-[#EDE8DE] bg-[#FDFBF7] p-6 sm:p-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="关闭支持弹窗"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#F3EFE6] text-[#575049] transition hover:bg-[#E5DEC9]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF2EB] border-2 border-[#F27D42] text-[#F27D42]">
            <Coffee className="h-6 w-6" />
          </span>
          <div>
            <div className="inline-flex items-center gap-1 text-xs font-extrabold text-[#B84B14]">
              <Heart className="h-3.5 w-3.5 fill-[#F27D42] text-[#F27D42]" />
              {SUPPORT_CONFIG.tagline}
            </div>
            <h2 className="font-display text-2xl font-bold text-[#2C2825]">
              请 {SUPPORT_CONFIG.projectName} 喝杯咖啡
            </h2>
          </div>
        </div>

        <p className="mt-4 rounded-2xl bg-white p-4 text-sm font-semibold leading-relaxed text-[#575049] border border-[#EDE8DE]">
          {SUPPORT_CONFIG.projectStory}
        </p>

        {/* Channel Switcher */}
        <div className="mt-4 grid grid-cols-2 gap-2 rounded-2xl bg-[#F3EFE6] p-1">
          <button
            onClick={() => setTab('domestic')}
            className={`rounded-xl py-2 text-xs font-extrabold transition ${
              tab === 'domestic'
                ? 'bg-white text-[#2C2825] shadow-2xs'
                : 'text-[#6B635B] hover:text-[#2C2825]'
            }`}
          >
            💚 微信支付（国内）
          </button>
          <button
            onClick={() => setTab('overseas')}
            className={`rounded-xl py-2 text-xs font-extrabold transition ${
              tab === 'overseas'
                ? 'bg-white text-[#2C2825] shadow-2xs'
                : 'text-[#6B635B] hover:text-[#2C2825]'
            }`}
          >
            🌍 Dodo Payments（海外）
          </button>
        </div>

        {/* Tab content */}
        {tab === 'domestic' ? (
          <div className="mt-4 space-y-3 rounded-2xl border border-[#EDE8DE] bg-white p-4">
            <div className="flex items-center justify-between text-xs font-bold text-[#857C73]">
              <span>微信赞赏码</span>
              <span className="rounded-full bg-[#EBF9F2] px-2.5 py-0.5 text-[#1F7A54]">
                {SUPPORT_CONFIG.coffeeAmountHint}
              </span>
            </div>

            {domestic.afdianUrl && (
              <a
                href={domestic.afdianUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#946CE6] px-4 py-3 text-sm font-extrabold text-white transition hover:brightness-105"
              >
                {domestic.afdianLabel}
                <ExternalLink className="h-4 w-4" />
              </a>
            )}

            {domestic.qrImageUrl && (
              <div className="flex flex-col items-center pt-1">
                <img
                  src={domestic.qrImageUrl}
                  alt="微信支付赞赏二维码"
                  className="max-h-64 w-auto rounded-2xl border border-[#EDE8DE] bg-white object-contain shadow-xs"
                />
                <span className="mt-2 text-xs font-bold text-[#6B635B]">
                  {domestic.qrTip}
                </span>
              </div>
            )}

            {!hasDomestic && (
              <div className="rounded-2xl border border-dashed border-[#E5DEC9] bg-[#FAF8F3] p-4 text-center">
                <QrCode className="mx-auto h-8 w-8 text-[#9E958C]" />
                <div className="mt-2 text-xs font-extrabold text-[#2C2825]">
                  尚未配置收款链接 / 赞赏码
                </div>
                <p className="mt-1 text-[11px] font-semibold leading-relaxed text-[#857C73]">
                  上线前只需打开 <code className="rounded bg-[#EDE8DE] px-1">src/config/support.ts</code>，
                  填入收款链接或二维码图片路径即可生效。
                </p>
              </div>
            )}
          </div>
        ) : (
          <div className="mt-4 space-y-3 rounded-2xl border border-[#EDE8DE] bg-white p-4">
            <div className="flex items-center justify-between text-xs font-bold text-[#857C73]">
              <span className="inline-flex items-center gap-1.5">
                <Globe className="h-3.5 w-3.5" />
                海外支持通道（Dodo Payments）
              </span>
              <span className="rounded-full bg-[#FFF2EB] px-2.5 py-0.5 text-[#B84B14]">
                全球银行卡 / Apple Pay
              </span>
            </div>

            {hasOverseas ? (
              <div className="space-y-3">
                {overseas.dodoUrl && (
                  <a
                    href={overseas.dodoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#2C2825] px-4 py-3 text-sm font-extrabold text-white transition hover:bg-[#3F3A36]"
                  >
                    {overseas.dodoLabel}
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}

                {overseas.dodoQrImageUrl && (
                  <div className="flex flex-col items-center pt-1">
                    <img
                      src={overseas.dodoQrImageUrl}
                      alt="Dodo Payments 支付二维码"
                      className="h-52 w-52 rounded-2xl border border-[#EDE8DE] bg-white p-2 object-contain shadow-xs"
                    />
                    <span className="mt-2 text-xs font-bold text-[#6B635B]">
                      {overseas.dodoQrTip}
                    </span>
                  </div>
                )}

                {overseas.kofiUrl && (
                  <a
                    href={overseas.kofiUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#29ABE0] px-4 py-3 text-sm font-extrabold text-white transition hover:brightness-105"
                  >
                    {overseas.kofiLabel}
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}

                {overseas.bmcUrl && (
                  <a
                    href={overseas.bmcUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#FFDD00] px-4 py-3 text-sm font-extrabold text-[#2C2825] transition hover:brightness-95"
                  >
                    {overseas.bmcLabel}
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-[#E5DEC9] bg-[#FAF8F3] p-4 text-center">
                <Coffee className="mx-auto h-8 w-8 text-[#9E958C]" />
                <div className="mt-2 text-xs font-extrabold text-[#2C2825]">
                  尚未配置海外打赏链接
                </div>
                <p className="mt-1 text-[11px] font-semibold leading-relaxed text-[#857C73]">
                  可在 <code className="rounded bg-[#EDE8DE] px-1">src/config/support.ts</code> 中配置海外支付链接。
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
