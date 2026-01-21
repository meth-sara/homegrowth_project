
export interface Plant {
  id: string;
  name: string;
  type: string;
  health: 'Excellent' | 'Good' | 'Fair' | 'Poor';
  lastWatered: string;
  harvestDays: number;
  imageUrl: string;
}

export interface GardenItem {
  id: string;
  type: 'Tomato' | 'Chili' | 'Brinjal';
  position: [number, number, number];
}

export interface MarketItem {
  id: string;
  title: string;
  price?: string;
  seller: string;
  type: 'Swap' | 'Buy' | 'Donate';
  location: string;
  imageUrl: string;
  isVerified: boolean;
}

export interface DiagnosisResult {
  diagnosis: string;
  cure: string;
  confidence: number;
  symptoms: string[];
}
