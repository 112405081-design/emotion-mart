import React, { useCallback, useEffect, useState } from 'react';
import { DialogueBox } from './components/DialogueBox';
import { EmotionScannerPanel } from './components/EmotionScannerPanel';
import {
  EndingSettlement,
} from './components/EndingSettlement';
import {
  SystemErrorScreen,
  TruthRevealScreen,
} from './components/GlitchTruthSequence';
import {
  CustomerSprite,
  StoreInteriorSVG,
  TitleStorefrontSVG,
} from './components/PixelArtSprites';
import { ProductSelector } from './components/ProductSelector';
import { TransactionOverlay } from './components/TransactionOverlay';
import { CUSTOMERS, STORE_INTRO_DIALOGUE } from './data/gameData';
import {
  GameScreen,
  ProductOption,
  TransactionRecord,
} from './types/game';
import { sound } from './utils/sound';

const VIRTUAL_WIDTH = 1280;
const VIRTUAL_HEIGHT = 720;

export default function App() {
  const [screen, setScreen] = useState<GameScreen>('TITLE');
  const [customerIndex, setCustomerIndex] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState<ProductOption | null>(
    null
  );
  const [records, setRecords] = useState<TransactionRecord[]>([]);
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [muted, setMuted] = useState(false);
  const [scale, setScale] = useState(1);

  const currentCustomer = CUSTOMERS[customerIndex];

  // Responsive 1280x720 16:9 stage scaling for any desktop browser window
  useEffect(() => {
    const updateScale = () => {
      const wScale = window.innerWidth / VIRTUAL_WIDTH;
      const hScale = window.innerHeight / VIRTUAL_HEIGHT;
      setScale(Math.min(wScale, hScale, 1.25));
    };
    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  const toggleMute = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    sound.setMuted(nextMuted);
    if (!nextMuted) {
      sound.playClick();
    }
  };

  const handleRestart = useCallback(() => {
    setScreen('TITLE');
    setCustomerIndex(0);
    setSelectedProduct(null);
    setRecords([]);
    setTotalRevenue(0);
  }, []);

  const handleStartShift = () => {
    sound.playDoorChime();
    setCustomerIndex(0);
    setSelectedProduct(null);
    setRecords([]);
    setTotalRevenue(0);
    setScreen('STORE_INTRO');
  };

  const handleEnterCustomer = (idx: number) => {
    sound.playDoorChime();
    setCustomerIndex(idx);
    setSelectedProduct(null);
    setScreen('CUSTOMER_ARRIVAL');
  };

  const handleProductSelect = (product: ProductOption) => {
    setSelectedProduct(product);
    setScreen('TRANSACTION_ANIM');
  };

  const handleTransactionComplete = useCallback(() => {
    if (!selectedProduct) return;

    setTotalRevenue((prev) => prev + selectedProduct.price);
    setRecords((prev) => [
      ...prev,
      {
        customerId: currentCustomer.id,
        customerRole: currentCustomer.roleLabel,
        product: selectedProduct,
        timestamp: currentCustomer.id === 'CUSTOMER 001' ? '23:14' : '23:47',
      },
    ]);
    setScreen('CUSTOMER_REACTION');
  }, [currentCustomer.id, currentCustomer.roleLabel, selectedProduct]);

  const handleAfterReaction = () => {
    if (customerIndex === 0) {
      handleEnterCustomer(1);
    } else {
      setScreen('SYSTEM_ERROR');
    }
  };

  const getCustomerMood = ():
    | 'default'
    | 'relieved'
    | 'confident'
    | 'numb'
    | 'warm' => {
    if (screen !== 'CUSTOMER_REACTION' || !selectedProduct) {
      return 'default';
    }
    switch (selectedProduct.id) {
      case 'CALM_DOWN':
        return 'relieved';
      case 'BRAVE_EXE':
        return 'confident';
      case 'MEMORY_CLEANER':
        return 'numb';
      case 'FEEL_AGAIN':
        return 'warm';
      default:
        return 'default';
    }
  };

  const showStoreHud =
    screen !== 'TITLE' && screen !== 'SYSTEM_ERROR' && screen !== 'ENDING';

  return (
    <div className="w-screen h-screen bg-[#03050D] flex items-center justify-center overflow-hidden select-none">
      {/* Exact 1280x720 16:9 16-bit Game Canvas */}
      <div
        style={{
          width: VIRTUAL_WIDTH,
          height: VIRTUAL_HEIGHT,
          transform: `scale(${scale})`,
        }}
        className="relative shrink-0 bg-[#060B1A] border-4 border-[#1B2B5C] overflow-hidden shadow-2xl"
      >
        {/* Subtle CRT Scanline Layer */}
        <div className="crt-scanlines absolute inset-0 z-50" />

        {/* TOP GAME HUD BAR (when inside store / truth) */}
        {showStoreHud && (
          <header className="absolute top-0 left-0 right-0 z-40 h-14 bg-[#060B1A]/95 border-b-4 border-[#00F0FF] px-6 flex items-center justify-between gap-6">
            <div className="flex items-center gap-4 whitespace-nowrap shrink-0">
              <span className="font-pixel-en text-base font-bold text-[#00F0FF] tracking-wider">
                EMOTION MART
              </span>
              <span className="font-pixel-en text-xs text-[#8EA8CC]">
                2049.12.08 · NIGHT SHIFT
              </span>
            </div>

            <div className="flex items-center gap-6 font-pixel-en text-sm tabular-nums whitespace-nowrap shrink-0">
              <div>
                <span className="text-[#8EA8CC] mr-2">CUSTOMERS</span>
                <span className="text-[#FCD34D] font-bold">
                  {records.length} / 2
                </span>
              </div>
              <div>
                <span className="text-[#8EA8CC] mr-2">REVENUE</span>
                <span className="text-[#00F0FF] font-bold">
                  ${totalRevenue}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={toggleMute}
                className="pixel-btn bg-[#111C42] text-[#00F0FF] border-[#00F0FF] font-pixel-en text-xs px-3 py-1.5 whitespace-nowrap"
              >
                {muted ? 'SFX: OFF' : 'SFX: ON'}
              </button>
              <button
                type="button"
                onClick={() => {
                  sound.playClick();
                  handleRestart();
                }}
                className="pixel-btn bg-[#1B1236] text-[#FCD34D] border-[#FCD34D] font-pixel-en text-xs px-3 py-1.5 whitespace-nowrap"
              >
                RESTART
              </button>
            </div>
          </header>
        )}

        {/* 1. TITLE SCREEN */}
        {screen === 'TITLE' && (
          <div className="relative w-full h-full flex flex-col items-center justify-between py-12 px-10">
            <div className="absolute inset-0">
              <TitleStorefrontSVG />
              <div className="absolute inset-0 bg-gradient-to-b from-[#040714]/85 via-[#040714]/45 to-[#040714]/90" />
            </div>

            {/* Top bar on Title: Mute toggle */}
            <div className="relative z-10 w-full flex justify-between items-center">
              <div className="font-pixel-en text-xs text-[#00F0FF] tracking-widest">
                YEAR 2049 · 16-BIT INTERACTIVE EXPERIENCE
              </div>
              <button
                type="button"
                onClick={toggleMute}
                className="pixel-btn bg-[#0C142C] text-[#00F0FF] border-[#00F0FF] font-pixel-en text-xs px-3 py-1.5"
              >
                {muted ? 'SFX: OFF' : 'SFX: ON'}
              </button>
            </div>

            {/* Center Logo */}
            <div className="relative z-10 text-center flex flex-col items-center">
              <div className="pixel-panel px-10 py-8 bg-[#070D21]/95 mb-8">
                <div className="font-pixel-en text-xs tracking-[0.35em] text-[#A855F7] mb-3 animate-neon">
                  24H NEURAL CONVENIENCE STORE
                </div>
                <h1 className="font-pixel-display text-5xl text-[#00F0FF] tracking-wider leading-tight">
                  EMOTION MART
                </h1>
                <div className="mt-4 flex items-center justify-center gap-4">
                  <div className="h-1 w-12 bg-[#A855F7]" />
                  <p className="font-pixel-en text-lg tracking-[0.25em] text-[#FCD34D] font-bold">
                    THE FUTURE OF FEELINGS
                  </p>
                  <div className="h-1 w-12 bg-[#A855F7]" />
                </div>
              </div>

              <button
                type="button"
                onClick={handleStartShift}
                className="pixel-btn bg-[#FCD34D] text-[#080E21] border-[#FFFBEB] hover:bg-[#FEF08A] font-pixel-display text-lg px-10 py-4 tracking-wider animate-float-pixel"
              >
                START SHIFT ▶
              </button>
            </div>

            {/* Bottom prompt */}
            <div className="relative z-10 font-pixel-body text-sm text-[#CBD5E1]">
              接待顧客 · 掃描情緒數據 · 選擇對應商品並完成今晚營業額
            </div>
          </div>
        )}

        {/* 2. STORE INTERIOR SCENE & CUSTOMER INTERACTION PHASES */}
        {(screen === 'STORE_INTRO' ||
          screen === 'CUSTOMER_ARRIVAL' ||
          screen === 'SCANNING' ||
          screen === 'PRODUCT_SELECT' ||
          screen === 'TRANSACTION_ANIM' ||
          screen === 'CUSTOMER_REACTION') && (
          <div className="relative w-full h-full pt-14">
            {/* Background Store Interior */}
            <div className="absolute inset-0 top-14">
              <StoreInteriorSVG
                doorOpen={
                  screen === 'CUSTOMER_ARRIVAL' || screen === 'STORE_INTRO'
                }
              />
            </div>

            {/* Customer Sprite standing in front of counter */}
            {screen !== 'STORE_INTRO' && (
              <div className="absolute left-[220px] bottom-[210px] z-10 pointer-events-none flex flex-col items-center">
                <CustomerSprite
                  customerId={currentCustomer.id}
                  mood={getCustomerMood()}
                  className="w-56 h-72 drop-shadow-[0_6px_0_rgba(4,7,18,0.85)]"
                />
              </div>
            )}

            {/* Phase: STORE_INTRO */}
            {screen === 'STORE_INTRO' && (
              <div className="absolute inset-x-10 bottom-7 z-20">
                <DialogueBox
                  speaker="STORE SYSTEM"
                  speakerSub="EMOTION MART · 新任店員執勤指南"
                  text={STORE_INTRO_DIALOGUE}
                  actionLabel="迎接第一位顧客"
                  onAction={() => handleEnterCustomer(0)}
                  accent="cyan"
                />
              </div>
            )}

            {/* Phase: CUSTOMER_ARRIVAL */}
            {screen === 'CUSTOMER_ARRIVAL' && (
              <div className="absolute inset-x-10 bottom-7 z-20">
                <DialogueBox
                  speaker={currentCustomer.id}
                  speakerSub={currentCustomer.roleLabel}
                  text={currentCustomer.arrivalDialogue}
                  actionLabel="掃描顧客情緒"
                  onAction={() => setScreen('SCANNING')}
                  accent={customerIndex === 0 ? 'yellow' : 'purple'}
                />
              </div>
            )}

            {/* Phase: SCANNING */}
            {screen === 'SCANNING' && (
              <div className="absolute inset-0 top-14 z-30 bg-[#040714]/80 flex items-center justify-center px-8">
                <EmotionScannerPanel
                  customer={currentCustomer}
                  onScanComplete={() => setScreen('PRODUCT_SELECT')}
                />
              </div>
            )}

            {/* Phase: PRODUCT_SELECT */}
            {screen === 'PRODUCT_SELECT' && (
              <div className="absolute inset-0 top-14 z-30 bg-[#040714]/80 flex items-center justify-center px-8">
                <ProductSelector
                  customer={currentCustomer}
                  onSelectProduct={handleProductSelect}
                  onReviewScan={() => setScreen('SCANNING')}
                />
              </div>
            )}

            {/* Phase: TRANSACTION_ANIM */}
            {screen === 'TRANSACTION_ANIM' && selectedProduct && (
              <div className="absolute inset-0 top-14 z-30 bg-[#040714]/82 flex items-center justify-center px-8">
                <TransactionOverlay
                  customer={currentCustomer}
                  product={selectedProduct}
                  onComplete={handleTransactionComplete}
                />
              </div>
            )}

            {/* Phase: CUSTOMER_REACTION */}
            {screen === 'CUSTOMER_REACTION' && selectedProduct && (
              <div className="absolute inset-x-10 bottom-7 z-20 space-y-3">
                {/* Compact Emotion Delta Readout above dialogue */}
                <div className="inline-flex items-center gap-4 bg-[#070D21]/95 border-2 border-[#00F0FF] px-4 py-2 font-pixel-en text-xs tabular-nums">
                  <span className="text-[#FCD34D]">
                    SOLD: {selectedProduct.codeName} (${selectedProduct.price})
                  </span>
                  <span className="text-[#8EA8CC]">·</span>
                  <span className="text-[#00F0FF]">
                    ANXIETY {currentCustomer.stats.anxiety}% →{' '}
                    {selectedProduct.postStats.anxiety}%
                  </span>
                  <span className="text-[#8EA8CC]">·</span>
                  <span className="text-[#C084FC]">
                    SADNESS {currentCustomer.stats.sadness}% →{' '}
                    {selectedProduct.postStats.sadness}%
                  </span>
                </div>

                <DialogueBox
                  speaker={currentCustomer.id}
                  speakerSub={`${currentCustomer.roleLabel} · 交易完成`}
                  text={selectedProduct.reactionDialogue}
                  actionLabel={
                    customerIndex === 0 ? '迎接下一位顧客' : '結束今日營業'
                  }
                  onAction={handleAfterReaction}
                  accent={customerIndex === 0 ? 'cyan' : 'yellow'}
                />
              </div>
            )}
          </div>
        )}

        {/* 3. SYSTEM ERROR (ERROR 404) */}
        {screen === 'SYSTEM_ERROR' && (
          <SystemErrorScreen
            onProceedToTruth={() => setScreen('TRUTH_REVEAL')}
          />
        )}

        {/* 4. TRUTH REVEAL */}
        {screen === 'TRUTH_REVEAL' && (
          <TruthRevealScreen
            records={records}
            onFinishReveal={() => setScreen('ENDING')}
          />
        )}

        {/* 5. FINAL SETTLEMENT */}
        {screen === 'ENDING' && (
          <EndingSettlement
            records={records}
            totalRevenue={totalRevenue}
            onRestart={handleRestart}
          />
        )}
      </div>
    </div>
  );
}
