export type GameScreen =
  | 'TITLE'
  | 'STORE_INTRO'
  | 'CUSTOMER_ARRIVAL'
  | 'SCANNING'
  | 'PRODUCT_SELECT'
  | 'TRANSACTION_ANIM'
  | 'CUSTOMER_REACTION'
  | 'SYSTEM_ERROR'
  | 'TRUTH_REVEAL'
  | 'ENDING';

export type CustomerId = 'CUSTOMER 001' | 'CUSTOMER 002';

export type ProductId =
  | 'CALM_DOWN'
  | 'BRAVE_EXE'
  | 'MEMORY_CLEANER'
  | 'FEEL_AGAIN';

export interface EmotionStats {
  anxiety: number;
  sadness: number;
  happiness: number;
  stress: number;
}

export interface ProductOption {
  id: ProductId;
  codeName: string;
  zhName: string;
  price: number;
  tagLine: string;
  effectSummary: string;
  accentColor: 'cyan' | 'yellow' | 'purple';
  transactionLog: string;
  reactionDialogue: string;
  postStats: EmotionStats;
  harvestedResource: string;
  harvestedAmount: string;
}

export interface CustomerProfile {
  id: CustomerId;
  roleLabel: string;
  age: number;
  arrivalDialogue: string;
  stats: EmotionStats;
  systemRecommendation: {
    productId: ProductId;
    productLabel: string;
    reason: string;
  };
  products: [ProductOption, ProductOption];
}

export interface TransactionRecord {
  customerId: CustomerId;
  customerRole: string;
  product: ProductOption;
  timestamp: string;
}
