import React, { useEffect, useState } from 'react';
import { CustomerProfile, ProductOption } from '../types/game';
import { sound } from '../utils/sound';
import { ProductPixelIcon } from './PixelArtSprites';

interface TransactionOverlayProps {
  customer: CustomerProfile;
  product: ProductOption;
  onComplete: () => void;
}

export const TransactionOverlay: React.FC<TransactionOverlayProps> = ({
  customer,
  product,
  onComplete,
}) => {
  const [step, setStep] = useState<'PROCESSING' | 'DONE'>('PROCESSING');

  useEffect(() => {
    setStep('PROCESSING');
    const t1 = window.setTimeout(() => {
      sound.playCashRegister();
      setStep('DONE');
    }, 1050);

    const t2 = window.setTimeout(() => {
      onComplete();
    }, 2450);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [customer.id, product.id, onComplete]);

  return (
    <div className="pixel-panel-yellow w-full max-w-[640px] mx-auto p-7 bg-[#0A1026] text-center relative">
      <div className="font-pixel-en text-xs text-[#00F0FF] tracking-widest mb-2">
        NEURAL POS TERMINAL // TRANSACTION
      </div>

      <h3 className="font-pixel-en text-2xl font-bold text-[#FCD34D] mb-6">
        {step === 'PROCESSING' ? 'PROCESSING PAYMENT...' : 'TRANSACTION COMPLETE'}
      </h3>

      <div className="flex items-center justify-center gap-8 my-4">
        <div className="w-24 h-24 bg-[#060B1A] border-4 border-[#00F0FF] flex items-center justify-center relative">
          <ProductPixelIcon productId={product.id} className="w-16 h-16" />
          {step === 'PROCESSING' && (
            <div className="absolute left-0 right-0 h-1 bg-[#FCD34D] animate-scan-sweep" />
          )}
        </div>

        <div className="text-left space-y-2">
          <div className="font-pixel-en text-lg text-[#EAF6FF]">
            {product.codeName}
          </div>
          <div className="font-pixel-body text-base text-[#8EA8CC]">
            {product.zhName} · {customer.id}
          </div>
          <div className="font-pixel-en text-3xl font-bold text-[#00F0FF] tabular-nums">
            +${product.price}
          </div>
        </div>
      </div>

      {step === 'DONE' && (
        <div className="pointer-events-none absolute top-6 right-10 font-pixel-en text-2xl font-bold text-[#FCD34D] animate-float-revenue tabular-nums">
          +${product.price} CREDITS
        </div>
      )}

      <div className="mt-6 bg-[#050816] border-2 border-[#1F3570] p-3 font-pixel-body text-sm text-[#00F0FF]">
        {step === 'PROCESSING'
          ? '正在掃描商品條碼並同步情緒緩衝區……'
          : `✓ ${product.transactionLog}`}
      </div>
    </div>
  );
};
