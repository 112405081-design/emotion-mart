import React, { useEffect, useState } from 'react';
import { sound } from '../utils/sound';

interface DialogueBoxProps {
  speaker: string;
  speakerSub?: string;
  text: string;
  actionLabel?: string;
  onAction: () => void;
  accent?: 'cyan' | 'yellow' | 'purple';
}

export const DialogueBox: React.FC<DialogueBoxProps> = ({
  speaker,
  speakerSub,
  text,
  actionLabel = '繼續',
  onAction,
  accent = 'cyan',
}) => {
  const [visibleCount, setVisibleCount] = useState(0);
  const isComplete = visibleCount >= text.length;

  useEffect(() => {
    setVisibleCount(0);
  }, [text]);

  useEffect(() => {
    if (isComplete) return;
    const timer = window.setInterval(() => {
      setVisibleCount((prev) => {
        const next = prev + 1;
        if (next % 3 === 0) {
          sound.playBlip((next % 5) * 25);
        }
        return next;
      });
    }, 34);

    return () => window.clearInterval(timer);
  }, [isComplete, text]);

  const handleBoxClick = () => {
    if (!isComplete) {
      setVisibleCount(text.length);
    }
  };

  const panelClass =
    accent === 'yellow'
      ? 'pixel-panel-yellow'
      : accent === 'purple'
        ? 'pixel-panel-purple'
        : 'pixel-panel';

  const speakerBg =
    accent === 'yellow'
      ? 'bg-[#FCD34D] text-[#080E21]'
      : accent === 'purple'
        ? 'bg-[#A855F7] text-[#FFFBEB]'
        : 'bg-[#00F0FF] text-[#080E21]';

  const btnStyle =
    accent === 'yellow'
      ? 'bg-[#FCD34D] text-[#080E21] border-[#FFFBEB] hover:bg-[#FEF08A]'
      : accent === 'purple'
        ? 'bg-[#A855F7] text-[#FFFFFF] border-[#E9D5FF] hover:bg-[#C084FC]'
        : 'bg-[#00F0FF] text-[#080E21] border-[#E0FBFF] hover:bg-[#67E8F9]';

  return (
    <div
      onClick={handleBoxClick}
      className={`${panelClass} w-full px-6 py-5 cursor-pointer select-none`}
    >
      <div className="flex items-center justify-between gap-4 mb-3">
        <div className="flex items-center gap-3">
          <span
            className={`${speakerBg} font-pixel-en text-sm font-bold px-3 py-1 tracking-wider whitespace-nowrap shrink-0`}
          >
            {speaker}
          </span>
          {speakerSub && (
            <span className="font-pixel-body text-sm text-[#8EA8CC] whitespace-nowrap">
              {speakerSub}
            </span>
          )}
        </div>
        {!isComplete && (
          <span className="font-pixel-body text-xs text-[#8EA8CC]">
            點擊加速顯示
          </span>
        )}
      </div>

      <div className="min-h-[76px] flex items-start justify-between gap-6">
        <p className="font-pixel-body text-xl leading-relaxed text-[#EAF6FF] tracking-wide">
          {text.slice(0, visibleCount)}
          {!isComplete && (
            <span className="inline-block w-2.5 h-5 bg-[#00F0FF] ml-1 align-middle animate-blink-cursor" />
          )}
        </p>

        <div className="self-end shrink-0">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (!isComplete) {
                setVisibleCount(text.length);
                return;
              }
              sound.playClick();
              onAction();
            }}
            className={`pixel-btn font-pixel-body text-base font-bold px-5 py-2.5 whitespace-nowrap shrink-0 ${btnStyle}`}
          >
            {isComplete ? `${actionLabel} ▶` : '略過打字'}
          </button>
        </div>
      </div>
    </div>
  );
};
