
export interface Message {
  role: 'user' | 'model';
  text: string;
  image?: string; // Base64 string của hình ảnh
}

export interface ActivationStep {
  title: string;
  command: string;
  description: string;
}

export interface FixResource {
  id: string;
  title: string;
  url: string;
  note: string;
}

export type AppTab = 'fix-list' | 'activation' | 'printer' | 'scanner' | 'ai-support' | 'optimization' | 'software-install';
