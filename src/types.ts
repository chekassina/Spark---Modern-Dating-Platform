/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type GenderType = 'male' | 'female' | 'other';

export type GoalType = 
  | 'Long-term partner' 
  | 'Long-term, open to short' 
  | 'Short-term, open to long' 
  | 'Short-term fun' 
  | 'New friends' 
  | 'Still figuring it out';

export interface UserProfile {
  id: string;
  name: string;
  age: number;
  gender: GenderType;
  lookingFor: GenderType[];
  location: string;
  distance: number; // in miles/km
  photos: string[]; // Image URLs
  bio: string;
  occupation: string;
  relationshipGoal: GoalType;
  interests: string[];
  isVerified: boolean;
  isPremium: boolean;
  isOnline: boolean;
  lastActive: string;
  compatibility?: number; // percentage match
  isBanned?: boolean;
  isAdmin?: boolean;
}

export interface Match {
  id: string;
  userId: string; // ID of the matched user
  matchedAt: string;
  hasUnreadMessage: boolean;
  lastMessageText?: string;
  lastMessageTime?: string;
}

export interface Message {
  id: string;
  matchId: string;
  senderId: string; // current user ID or matched user ID
  text: string;
  timestamp: string;
  isRead: boolean;
  imageUrl?: string;
}

export interface NotificationItem {
  id: string;
  type: 'match' | 'like' | 'view' | 'message' | 'premium';
  title: string;
  content: string;
  timestamp: string;
  isRead: boolean;
  senderId?: string; // Optional user associated with notification
}

export interface AppState {
  currentUser: UserProfile | null;
  users: UserProfile[];
  matches: Match[];
  messages: Message[];
  notifications: NotificationItem[];
  swipedLeft: string[]; // User IDs swiped left (disliked)
  swipedRight: string[]; // User IDs swiped right (liked)
  likedBy: string[]; // User IDs who have liked current user
  visitors: string[]; // User IDs who visited current user's profile
}
