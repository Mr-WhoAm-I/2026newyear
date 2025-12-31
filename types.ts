
export interface ComicSticker {
  id: number;
  text: string;
  x: number;
  y: number;
  rotation: number;
  color: string;
  scale: number;
}

export interface Wish {
  text: string;
  isGenerating: boolean;
}
