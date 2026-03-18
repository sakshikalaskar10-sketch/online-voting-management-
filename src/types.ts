export interface User {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string;
  role: 'admin' | 'voter';
}

export interface Option {
  id: string;
  text: string;
  votes: number;
}

export interface Poll {
  id: string;
  title: string;
  description: string;
  options: Option[];
  createdAt: number;
  createdBy: string;
  active: boolean;
  totalVotes: number;
}

export interface Vote {
  id: string; // pollId_userId
  pollId: string;
  userId: string;
  optionId: string;
  timestamp: number;
}
