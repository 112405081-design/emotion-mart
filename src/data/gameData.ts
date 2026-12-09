import { CustomerProfile } from '../types/game';

export const STORE_INTRO_DIALOGUE =
  '2049 年，人類的每一種情緒都能被量化、編碼與標價。你是「EMOTION MART」的新任夜班店員。感應門已經解鎖——請準備接待今晚的第一位顧客。';

export const CUSTOMERS: CustomerProfile[] = [
  {
    id: 'CUSTOMER 001',
    roleLabel: '24 歲 上班族',
    age: 24,
    arrivalDialogue:
      '「我明天有一場很重要的面試。我已經準備很久了，但我還是很害怕失敗……可以讓我不要再緊張了嗎？」',
    stats: {
      anxiety: 92,
      sadness: 28,
      happiness: 14,
      stress: 88,
    },
    systemRecommendation: {
      productId: 'CALM_DOWN',
      productLabel: 'CALM DOWN（焦慮暫停飲）',
      reason:
        '偵測到極高濃度的面試前焦慮波動，建議販售速效鎮定劑以獲得最純淨的壓力情緒樣本。',
    },
    products: [
      {
        id: 'CALM_DOWN',
        codeName: 'CALM DOWN',
        zhName: '焦慮暫停飲',
        price: 120,
        tagLine: '抑制神經焦慮訊號 · 效期 12 小時',
        effectSummary: '瞬間凍結交感神經過度反應，讓大腦進入靜音模式。',
        accentColor: 'cyan',
        transactionLog: '已抽取過載焦慮波動 · 鎮定劑成分注入完成',
        reactionDialogue:
          '「呼……心跳真的突然慢下來了！腦袋一片平靜，好像什麼壓力都不存在一樣。謝謝你，這樣明天應該就能順利上場了！」',
        postStats: {
          anxiety: 8,
          sadness: 22,
          happiness: 38,
          stress: 12,
        },
        harvestedResource: 'RAW ANXIETY CONCENTRATE（高純度焦慮原液）',
        harvestedAmount: '92.4 mL',
      },
      {
        id: 'BRAVE_EXE',
        codeName: 'BRAVE.exe',
        zhName: '勇氣安裝包',
        price: 180,
        tagLine: '覆寫自我懷疑迴路 · 強制注入自信',
        effectSummary: '植入高階自信演算法，將恐懼轉化為行動推進力。',
        accentColor: 'yellow',
        transactionLog: '神經勇氣模組掛載成功 · 恐懼區塊已隔離',
        reactionDialogue:
          '「哇……胸口突然熱起來了！我還是知道明天會很難，但現在我反而覺得自己一定做得到！這感覺太神奇了！」',
        postStats: {
          anxiety: 24,
          sadness: 10,
          happiness: 74,
          stress: 31,
        },
        harvestedResource: 'ISOLATED FEAR PACKET（隔離恐懼封包）',
        harvestedAmount: '148.0 MB',
      },
    ],
  },
  {
    id: 'CUSTOMER 002',
    roleLabel: '22 歲 大學生',
    age: 22,
    arrivalDialogue:
      '「我最近失去了一個很重要的人。我不想再想起這件事了。你們有沒有什麼商品，可以讓我完全忘記悲傷？」',
    stats: {
      anxiety: 45,
      sadness: 96,
      happiness: 5,
      stress: 79,
    },
    systemRecommendation: {
      productId: 'MEMORY_CLEANER',
      productLabel: 'MEMORY CLEANER（記憶清除劑）',
      reason:
        '深層悲傷指數達 96%，適合進行完整記憶情緒剝離，可回收最高市場價值之純粹悲慟數據。',
    },
    products: [
      {
        id: 'MEMORY_CLEANER',
        codeName: 'MEMORY CLEANER',
        zhName: '記憶清除劑',
        price: 250,
        tagLine: '抹除指定悲傷節點 · 零痛感遺忘',
        effectSummary: '徹底切斷海馬迴痛苦連結，將該段回憶連同悲傷一併抽離。',
        accentColor: 'purple',
        transactionLog: '記憶索引 #2049-B 已抹除 · 悲傷樣本全數回收',
        reactionDialogue:
          '「……奇怪，我剛剛原本想說什麼來著？心裡好像空了一塊，但確實一點都不痛了。謝謝……我想我可以正常去上課了。」',
        postStats: {
          anxiety: 18,
          sadness: 4,
          happiness: 42,
          stress: 15,
        },
        harvestedResource: 'PURE GRIEF CRYSTAL（高濃度悲慟結晶）',
        harvestedAmount: '96.8 mL',
      },
      {
        id: 'FEEL_AGAIN',
        codeName: 'FEEL AGAIN',
        zhName: '情緒修復液',
        price: 200,
        tagLine: '溫和修補心靈創口 · 保留重要記憶',
        effectSummary: '不刪除過去，而是將刺痛的悲傷轉化為能夠承載思念的溫度。',
        accentColor: 'yellow',
        transactionLog: '情感緩衝層重建完成 · 溢出悲傷波動已擷取',
        reactionDialogue:
          '「眼淚還是停不下來……但不知為何，這次想起他的時候，胸口沒有那麼窒息了。謝謝你沒有讓我忘記他。」',
        postStats: {
          anxiety: 28,
          sadness: 48,
          happiness: 52,
          stress: 34,
        },
        harvestedResource: 'DISTILLED SORROW SERUM（蒸餾思念悲傷素）',
        harvestedAmount: '64.2 mL',
      },
    ],
  },
];

export const TRUTH_REVEAL_STEPS = [
  {
    code: 'INTERNAL LOG // 01',
    title: '情緒並未消失，只是被轉移了',
    body: 'EMOTION MART 從未真正「消除」過任何人的焦慮、恐懼或悲傷。每一次結帳掃描，櫃檯下方的神經虹吸管都會將顧客排斥的負面情緒完整抽取。',
  },
  {
    code: 'INTERNAL LOG // 02',
    title: '你的顧客，就是下一批原料供應者',
    body: '剛剛被你收進系統裡的壓力與淚水，已被自動壓縮、分裝並重新貼上標籤——明天它們將化為「專注強化飲」、「感性體驗包」與「深度共鳴劑」，賣給下一位需要感受的客人。',
  },
  {
    code: 'INTERNAL LOG // 03',
    title: '情感的循環經濟已全面閉環',
    body: '有人花錢買走遺忘，有人花錢買回心跳。在 2049 年的便利商店裡，沒有任何一滴眼淚會被浪費。',
  },
];

export const ENDING_FINAL_QUOTE =
  '「恭喜你完成今日營業額。感謝你，讓每一份情緒都有了價格。」';
