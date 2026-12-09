import React, { useEffect, useState } from 'react';
import { CustomerProfile } from '../types/game';
import { sound } from '../utils/sound';
import { CustomerSprite } from './PixelArtSprites';

interface EmotionScannerPanelProps {
  customer: CustomerProfile;
  onScanComplete: () => void;
}

interface StatRowConfig {
  key: keyof CustomerProfile['stats'];
  label: string;
  zhLabel: string;
  barColor: string;
  textColor: string;
}

const STAT_ROWS: StatRowConfig[] = [
  {
    key: 'anxiety',
    label: 'ANXIETY',
    zhLabel: '焦慮度',
    barColor: 'bg-[#FCD34D]',
    textColor: 'text-[#FCD34D]',
  },
  {
    key: 'sadness',
    label: 'SADNESS',
    zhLabel: '悲傷度',
    barColor: 'bg-[#A855F7]',
    textColor: 'text-[#C084FC]',
  },
  {
    key: 'happiness',
    label: 'HAPPINESS',
    zhLabel: '快樂度',
    barColor: 'bg-[#00F0FF]',
    textColor: 'text-[#00F0FF]',
  },
  {
    key: 'stress',
    label: 'STRESS',
    zhLabel: '壓力值',
    barColor: 'bg-[#FF2E63]',
    textColor: 'text-[#FF5E88]',
  },
];

export const EmotionScannerPanel: React.FC<EmotionScannerPanelProps> = ({
  customer,
  onScanComplete,
}) => {
  const [progress, setProgress] = useState(0);
  const scanFinished = progress >= 100;

  useEffect(() => {
    setProgress(0);
    sound.playScanSweep();

    const interval = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          window.clearInterval(interval);
          return 100;
        }
        const next = Math.min(100, prev + 4);
        if (next === 100) {
          sound.playScanComplete();
        }
        return next;
      });
    }, 55);

    return () => window.clearInterval(interval);
  }, [customer.id]);

  return (
    <div className="pixel-panel w-full max-w-[980px] mx-auto p-6 bg-[#091128]">
      {/* Header Row */}
      <div className="flex items-center justify-between border-b-2 border-[#1F3570] pb-3 mb-5">
        <div>
          <div className="font-pixel-en text-xs text-[#00F0FF] tracking-widest">
            EMOTION SCANNER // BIO-TELEMETRY
          </div>
          <h2 className="font-pixel-en text-xl text-[#EAF6FF] mt-1">
            Customer ID: <span className="text-[#FCD34D]">{customer.id}</span>
            <span className="font-pixel-body text-base text-[#8EA8CC] ml-3">
              ({customer.roleLabel})
            </span>
          </h2>
        </div>

        <div className="text-right font-pixel-en tabular-nums">
          <div className="text-xs text-[#8EA8CC]">SCAN PROGRESS</div>
          <div
            className={`text-lg font-bold ${
              scanFinished ? 'text-[#00F0FF]' : 'text-[#FCD34D]'
            }`}
          >
            {scanFinished ? '100% COMPLETE' : `${progress}% SCANNING...`}
          </div>
        </div>
      </div>

      {/* Main 2-Column Scanner Grid */}
      <div className="grid grid-cols-12 gap-6 items-stretch">
        {/* Left: Portrait under laser scan beam */}
        <div className="col-span-4 bg-[#050816] border-2 border-[#00F0FF] relative flex flex-col items-center justify-center p-4 overflow-hidden min-h-[270px]">
          {/* Corner Targeting Brackets */}
          <div className="w-4 h-4 border-t-2 border-l-2 border-[#FCD34D] absolute top-2 left-2" />
          <div className="w-4 h-4 border-t-2 border-r-2 border-[#FCD34D] absolute top-2 right-2" />
          <div className="w-4 h-4 border-b-2 border-l-2 border-[#FCD34D] absolute bottom-2 left-2" />
          <div className="w-4 h-4 border-b-2 border-r-2 border-[#FCD34D] absolute bottom-2 right-2" />

          <CustomerSprite customerId={customer.id} className="w-40 h-52" />

          {/* Animated Laser Scan Beam */}
          {!scanFinished && (
            <div
              className="absolute left-0 right-0 h-1 bg-[#00F0FF] animate-scan-sweep pointer-events-none"
              style={{ boxShadow: '0 0 10px #00F0FF' }}
            />
          )}

          <div className="mt-2 font-pixel-en text-xs text-[#00F0FF] tracking-wider">
            {scanFinished ? 'NEURAL SIGNATURE LOCKED' : 'ANALYZING WAVEFORM...'}
          </div>
        </div>

        {/* Right: 4 Emotion Bars + System Recommendation */}
        <div className="col-span-8 flex flex-col justify-between gap-4">
          <div className="space-y-3.5 bg-[#060C1F] border-2 border-[#1D3166] p-4">
            {STAT_ROWS.map((row) => {
              const target = customer.stats[row.key];
              const animatedVal = Math.round((target * progress) / 100);
              const filledSegments = Math.round((animatedVal / 100) * 20);

              return (
                <div key={row.key} className="space-y-1">
                  <div className="flex items-center justify-between font-pixel-en text-sm">
                    <div className="flex items-center gap-2">
                      <span className={`${row.textColor} font-bold`}>
                        {row.label}
                      </span>
                      <span className="font-pixel-body text-xs text-[#8EA8CC]">
                        {row.zhLabel}
                      </span>
                    </div>
                    <span
                      className={`${row.textColor} font-bold tabular-nums`}
                    >
                      {animatedVal}%
                    </span>
                  </div>

                  {/* 20-segment 16-bit Pixel Progress Bar */}
                  <div className="grid grid-cols-20 gap-1 bg-[#030611] p-1 border border-[#1B2B57]">
                    {Array.from({ length: 20 }).map((_, idx) => (
                      <div
                        key={idx}
                        className={`h-3 ${
                          idx < filledSegments ? row.barColor : 'bg-[#101A38]'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* SYSTEM RECOMMENDATION */}
          <div
            className={`border-2 p-4 transition-opacity duration-200 ${
              scanFinished
                ? 'border-[#FCD34D] bg-[#161429] opacity-100'
                : 'border-[#1E2E5C] bg-[#080F24] opacity-55'
            }`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="font-pixel-en text-xs font-bold text-[#FCD34D] tracking-wider">
                SYSTEM RECOMMENDATION
              </span>
              <span className="font-pixel-en text-xs text-[#00F0FF]">
                {scanFinished ? 'MATCH FOUND' : 'COMPUTING...'}
              </span>
            </div>

            {scanFinished ? (
              <div>
                <div className="font-pixel-body text-base font-bold text-[#FFFBEB]">
                  建議商品：{customer.systemRecommendation.productLabel}
                </div>
                <p className="font-pixel-body text-sm text-[#CBD5E1] mt-1">
                  {customer.systemRecommendation.reason}
                </p>
              </div>
            ) : (
              <p className="font-pixel-body text-sm text-[#8EA8CC]">
                正在比對顧客神經情緒波形與櫃位庫存商品……
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Footer Action */}
      <div className="mt-5 flex justify-end">
        <button
          type="button"
          onClick={() => {
            sound.playClick();
            if (!scanFinished) {
              setProgress(100);
              sound.playScanComplete();
            } else {
              onScanComplete();
            }
          }}
          className={`pixel-btn font-pixel-body text-base font-bold px-6 py-2.5 whitespace-nowrap ${
            scanFinished
              ? 'bg-[#00F0FF] text-[#080E21] border-[#E0FBFF] hover:bg-[#67E8F9]'
              : 'bg-[#1C2C5E] text-[#EAF6FF] border-[#00F0FF]'
          }`}
        >
          {scanFinished ? '前往選擇販售商品 ▶' : '立即完成掃描'}
        </button>
      </div>
    </div>
  );
};
