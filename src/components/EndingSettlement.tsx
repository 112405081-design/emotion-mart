import React from 'react';
import { ENDING_FINAL_QUOTE } from '../data/gameData';
import { TransactionRecord } from '../types/game';
import { sound } from '../utils/sound';
import { ProductPixelIcon } from './PixelArtSprites';

interface EndingSettlementProps {
  records: TransactionRecord[];
  totalRevenue: number;
  onRestart: () => void;
}

export const EndingSettlement: React.FC<EndingSettlementProps> = ({
  records,
  totalRevenue,
  onRestart,
}) => {
  return (
    <div className="w-full h-full bg-[#060B1A] pixel-grid-bg flex flex-col items-center justify-center p-8">
      <div className="pixel-panel w-full max-w-[960px] p-7 bg-[#091128]">
        {/* Header */}
        <div className="flex items-center justify-between border-b-2 border-[#1F3570] pb-4 mb-5">
          <div>
            <div className="font-pixel-en text-xs text-[#00F0FF] tracking-widest">
              EMOTION MART // SHIFT SETTLEMENT REPORT
            </div>
            <h1 className="font-pixel-en text-2xl font-bold text-[#FCD34D] mt-1">
              END OF SHIFT · 2049.12.08
            </h1>
          </div>

          <div className="text-right">
            <div className="font-pixel-en text-xs text-[#8EA8CC]">
              TOTAL DAILY REVENUE
            </div>
            <div className="font-pixel-en text-4xl font-bold text-[#00F0FF] tabular-nums">
              ${totalRevenue}
            </div>
          </div>
        </div>

        {/* Transaction & Harvest Ledger */}
        <div className="grid grid-cols-2 gap-5 mb-6">
          {records.map((rec) => (
            <div
              key={rec.customerId}
              className="bg-[#060C1F] border-2 border-[#233773] p-4 flex items-start gap-4"
            >
              <div className="w-14 h-14 bg-[#0D1838] border-2 border-[#00F0FF] flex items-center justify-center shrink-0">
                <ProductPixelIcon
                  productId={rec.product.id}
                  className="w-10 h-10"
                />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-pixel-en text-sm font-bold text-[#FCD34D]">
                    {rec.customerId}
                  </span>
                  <span className="font-pixel-en text-base font-bold text-[#00F0FF] tabular-nums">
                    +${rec.product.price}
                  </span>
                </div>
                <div className="font-pixel-body text-sm text-[#EAF6FF] mt-1">
                  販售商品：{rec.product.codeName}（{rec.product.zhName}）
                </div>
                <div className="font-pixel-body text-xs text-[#C084FC] mt-1.5">
                  回收資源：{rec.product.harvestedResource} ·{' '}
                  {rec.product.harvestedAmount}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Required Final Quote Banner */}
        <div className="bg-[#070B19] border-4 border-[#FCD34D] p-5 text-center mb-6">
          <p className="font-pixel-body text-2xl font-bold text-[#FFFBEB] leading-relaxed">
            {ENDING_FINAL_QUOTE}
          </p>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between">
          <div className="font-pixel-body text-sm text-[#8EA8CC]">
            服務顧客：{records.length} / 2 · 情緒資源回收率：100%
          </div>

          <button
            type="button"
            onClick={() => {
              sound.playClick();
              onRestart();
            }}
            className="pixel-btn bg-[#00F0FF] text-[#080E21] border-[#E0FBFF] font-pixel-en text-base font-bold px-8 py-3 whitespace-nowrap"
          >
            重新開始 / PLAY AGAIN ↺
          </button>
        </div>
      </div>
    </div>
  );
};
