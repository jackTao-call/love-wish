export interface Wish {
  id: string;
  content: string;
  category: 'food' | 'travel' | 'movie' | 'home' | 'other';
  status: 'pending' | 'completed';
  createdBy: 'user1' | 'user2';
  createdAt: Date;
  completedAt?: Date;
}

export interface User {
  id: 'user1' | 'user2';
  name: string;
  avatar?: string;
}