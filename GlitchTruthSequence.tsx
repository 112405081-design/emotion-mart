import React, { useEffect, useState } from 'react';
import { TRUTH_REVEAL_STEPS } from '../data/gameData';
import { TransactionRecord } from '../types/game';
import { sound } from '../utils/sound';
import { ExtractionTankSVG } from './PixelArtSprites';

interface SystemErrorScreenProps {
  onProceedToTruth: () => void;
}

export const SystemErrorScreen: React.FC<SystemErrorScreenProps> = ({
  onProceedToTruth,
}) => {
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    sound.playGlitchAlarm();
    const t = window.setTimeout(() => {
      setUnlocked(true);
    }, 1500);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <div className="w-full h-full bg-[#09020F] relative flex flex-col items-center justify-center p-8 overflow-hidden">
      {/* Pixel Glitch Bars */}
      <div className="absolute inset-0 pointer-events-none opacity-45">
        <div className="h-3 w-full bg-[#FF2E63] absolute top-[14%] animate-glitch" />
        <div className="h-2 w-2/3 bg-[#00F0FF] absolute top-[32%] left-12 animate-glitch" />
        <div className="h-4 w-3/4 bg-[#A855F7] absolute bottom-[24%] right-8 animate-glitch" />
        <div className="h-2 w-1/2 bg-[#FCD34D] absolute bottom-[12%] left-20 animate-glitch" />
      </div>

      <div className="pixel-panel-red max-w-[780px] w-full p-10 text-center relative z-10 animate-glitch">
        <div className="font-pixel-en text-sm tracking-[0.25em] text-[#FF5E88] mb-4">
          CRITICAL SYSTEM ANOMALY DETECTED
        </div>

        <h1 className="font-pixel-display text-5xl text-[#FF2E63] tracking-wider mb-5">
          ERROR 404
        </h1>

        <p className="font-pixel-en text-2xl text-[#00F0FF] tracking-widest mb-8">
          EMOTIONAL DATA NOT FOUND
        </p>

        <div className="bg-[#050108] border-2 border-[#FF2E63] p-4 font-pixel-body text-base text-[#FDE8EF] mb-8">
          警告：顧客情緒消融紀錄遺失。偵測到櫃檯下方「神經資源回收槽」正在未經授權存取中……
        </div>

        <button
          type="button"
          disabled={!unlocked}
          onClick={() => {
            sound.playTruthRevealChord();
            onProceedToTruth();
          }}
          className="pixel-btn bg-[#FF2E63] text-[#FFFFFF] border-[#FFE4EC] font-pixel-body text-lg font-bold px-8 py-3 whitespace-nowrap"
        >
          {unlocked ? '強制讀取後台真相紀錄 ▶' : '系統異常診斷中……'}
        </button>
      </div>
    </div>
  );
};

interface TruthRevealScreenProps {
  records: TransactionRecord[];
  onFinishReveal: () => void;
}

export const TruthRevealScreen: React.FC<TruthRevealScreenProps> = ({
  records,
  onFinishReveal,
}) => {
  const [stepIndex, setStepIndex] = useState(0);
  const currentStep = TRUTH_REVEAL_STEPS[stepIndex];
  const isLastStep = stepIndex === TRUTH_REVEAL_STEPS.length - 1;

  useEffect(() => {
    sound.playTruthRevealChord();
  }, [stepIndex]);

  return (
    <div className="w-full h-full bg-[#06091A] pixel-grid-bg flex flex-col items-center justify-center p-10">
      <div className="pixel-panel-purple w-full max-w-[960px] p-8 bg-[#0B0E24]">
        <div className="flex items-center justify-between border-b-2 border-[#4C1D95] pb-3 mb-6">
          <div className="font-pixel-en text-xs text-[#C084FC] tracking-widest">
            EMOTION MART // CLASSIFIED HARVEST ARCHIVE
          </div>
          <div className="font-pixel-en text-xs text-[#FCD34D] tabular-nums">
            LOG {stepIndex + 1} / {TRUTH_REVEAL_STEPS.length}
          </div>
        </div>

        {/* Harvested Containment Tanks Visualization */}
        <div className="grid grid-cols-12 gap-6 items-center">
          <div className="col-span-5 bg-[#050714] border-2 border-[#6B21A8] p-5">
            <div className="font-pixel-en text-xs text-[#00F0FF] text-center mb-4 tracking-wider">
              COLLECTED EMOTION RESERVOIRS
            </div>
            <div className="flex items-end justify-around gap-4">
              {records.map((rec, i) => (
                <ExtractionTankSVG
                  key={rec.customerId}
                  label={rec.customerId}
                  color={i === 0 ? 'yellow' : 'purple'}
                  amount={rec.product.harvestedAmount}
                />
              ))}
            </div>
            <div className="mt-4 pt-3 border-t border-[#1E1B4B] space-y-1.5">
              {records.map((rec) => (
                <div
                  key={rec.customerId}
                  className="font-pixel-body text-xs text-[#CBD5E1] truncate"
                >
                  <span className="text-[#FCD34D]">{rec.customerId}</span>
                  {' · '}
                  <span>{rec.product.harvestedResource}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-7 flex flex-col justify-between gap-6">
            <div>
              <div className="font-pixel-en text-xs text-[#00F0FF] mb-2">
                {currentStep.code}
              </div>
              <h2 className="font-pixel-body text-2xl font-bold text-[#FCD34D] mb-4">
                {currentStep.title}
              </h2>
              <p className="font-pixel-body text-lg leading-relaxed text-[#EAF6FF]">
                {currentStep.body}
              </p>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-[#2E1065]">
              <div className="flex items-center gap-2">
                {TRUTH_REVEAL_STEPS.map((s, idx) => (
                  <div
                    key={s.code}
                    className={`w-6 h-2 ${
                      idx <= stepIndex ? 'bg-[#00F0FF]' : 'bg-[#1E1B4B]'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  if (!isLastStep) {
                    setStepIndex((prev) => prev + 1);
                  } else {
                    sound.playEndingChime();
                    onFinishReveal();
                  }
                }}
                className="pixel-btn bg-[#FCD34D] text-[#080E21] border-[#FFFBEB] font-pixel-body text-base font-bold px-6 py-2.5 whitespace-nowrap"
              >
                {isLastStep ? '進入今日營業結算 ▶' : '下一筆機密紀錄 ▶'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
