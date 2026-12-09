import React from 'react';
import { CustomerProfile, ProductOption } from '../types/game';
import { sound } from '../utils/sound';
import { ProductPixelIcon } from './PixelArtSprites';

interface ProductSelectorProps {
  customer: CustomerProfile;
  onSelectProduct: (product: ProductOption) => void;
  onReviewScan: () => void;
}

export const ProductSelector: React.FC<ProductSelectorProps> = ({
  customer,
  onSelectProduct,
  onReviewScan,
}) => {
  return (
    <div className="pixel-panel w-full max-w-[980px] mx-auto p-6 bg-[#091128]">
      <div className="flex items-center justify-between border-b-2 border-[#1F3570] pb-3 mb-5">
        <div>
          <div className="font-pixel-en text-xs text-[#00F0FF] tracking-widest">
            DISPENSER TERMINAL // {customer.id}
          </div>
          <h2 className="font-pixel-body text-xl font-bold text-[#EAF6FF] mt-1">
            請選擇要販售給「{customer.roleLabel}」的情緒商品
          </h2>
        </div>

        <button
          type="button"
          onClick={() => {
            sound.playClick();
            onReviewScan();
          }}
          className="pixel-btn bg-[#13214B] text-[#00F0FF] border-[#00F0FF] font-pixel-body text-sm px-4 py-2 whitespace-nowrap shrink-0"
        >
          ◀ 查看掃描報告
        </button>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {customer.products.map((product) => {
          const isRecommended =
            customer.systemRecommendation.productId === product.id;

          const borderAccent =
            product.accentColor === 'yellow'
              ? 'border-[#FCD34D]'
              : product.accentColor === 'purple'
                ? 'border-[#A855F7]'
                : 'border-[#00F0FF]';

          const btnAccent =
            product.accentColor === 'yellow'
              ? 'bg-[#FCD34D] text-[#080E21] border-[#FFFBEB] hover:bg-[#FEF08A]'
              : product.accentColor === 'purple'
                ? 'bg-[#A855F7] text-[#FFFFFF] border-[#E9D5FF] hover:bg-[#C084FC]'
                : 'bg-[#00F0FF] text-[#080E21] border-[#E0FBFF] hover:bg-[#67E8F9]';

          return (
            <div
              key={product.id}
              className={`bg-[#060C1F] border-4 ${borderAccent} p-5 flex flex-col justify-between gap-4`}
            >
              <div>
                {/* Top row: Icon + Title + Price */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-[#0E1A3B] border-2 border-[#294085] flex items-center justify-center shrink-0">
                      <ProductPixelIcon
                        productId={product.id}
                        className="w-12 h-12"
                      />
                    </div>
                    <div>
                      <div className="font-pixel-en text-lg font-bold text-[#EAF6FF]">
                        {product.codeName}
                      </div>
                      <div className="font-pixel-body text-base font-bold text-[#FCD34D]">
                        {product.zhName}
                      </div>
                    </div>
                  </div>

                  <div className="font-pixel-en text-2xl font-bold text-[#00F0FF] tabular-nums shrink-0">
                    ${product.price}
                  </div>
                </div>

                {/* Metadata line (unboxed, typographic separator) */}
                <div className="mt-4 font-pixel-body text-xs text-[#8EA8CC] flex items-center gap-2">
                  <span>{product.tagLine}</span>
                  {isRecommended && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#FCD34D] font-bold">
                        ★ SYSTEM RECOMMENDED
                      </span>
                    </>
                  )}
                </div>

                <p className="mt-3 font-pixel-body text-base text-[#DCEBFA] leading-relaxed min-h-[52px]">
                  {product.effectSummary}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  onSelectProduct(product);
                }}
                className={`pixel-btn w-full py-3 font-pixel-body text-base font-bold whitespace-nowrap ${btnAccent}`}
              >
                選擇並結帳（${product.price}）▶
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
