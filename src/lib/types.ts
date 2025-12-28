export type Persona = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  personality: string;
  conversationStarters: string[];
  longDescription: string;
  gender: string;
  caste: string;
};

export type Message = {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
};
