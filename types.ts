
export interface FontSuggestion {
  name: string;
  category: string;
  description: string;
  characteristics: string[];
  cssFamily: string;
}

export interface BrandAnalysis {
  summary: string;
  colorPalette: {
    name: string;
    hex: string;
    reason: string;
  }[];
  justification: string;
}
