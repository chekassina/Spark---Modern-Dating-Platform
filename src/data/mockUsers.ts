/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { UserProfile } from '../types';

export const mockUsers: UserProfile[] = [
  {
    id: 'user_1',
    name: 'Sarah Chen',
    age: 26,
    gender: 'female',
    lookingFor: ['male', 'female'],
    location: 'San Francisco, CA',
    distance: 4,
    photos: [
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80'
    ],
    bio: 'Foodie, amateur photographer, and tech enthusiast. Looking for someone to explore new coffee shops with and debate whether pineapple belongs on pizza 🍕 (it does!). Let\'s find the best boba in town!',
    occupation: 'UX Designer',
    relationshipGoal: 'Long-term partner',
    interests: ['Coffee', 'Photography', 'Art', 'Travel', 'Boba', 'Design'],
    isVerified: true,
    isPremium: false,
    isOnline: true,
    lastActive: 'Just now'
  },
  {
    id: 'user_2',
    name: 'Marcus Vance',
    age: 28,
    gender: 'male',
    lookingFor: ['female'],
    location: 'Oakland, CA',
    distance: 8,
    photos: [
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80'
    ],
    bio: 'Weekend hiker, rock climber, and puppy dad 🐶. Looking for an active partner who enjoys camping and is down for spontaneous road trips. I make a mean sourdough bread!',
    occupation: 'Software Engineer',
    relationshipGoal: 'Long-term, open to short',
    interests: ['Hiking', 'Rock Climbing', 'Fitness', 'Baking', 'Dogs', 'Outdoors'],
    isVerified: true,
    isPremium: true,
    isOnline: true,
    lastActive: 'Active 5m ago'
  },
  {
    id: 'user_3',
    name: 'Elena Rostova',
    age: 24,
    gender: 'female',
    lookingFor: ['male', 'other'],
    location: 'San Jose, CA',
    distance: 12,
    photos: [
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80'
    ],
    bio: 'Pianist, vinyl collector, and matcha latte lover. I spend my weekends browsing local bookstores and attending indie concerts. Tell me your top 3 favorite albums!',
    occupation: 'Music Instructor',
    relationshipGoal: 'Still figuring it out',
    interests: ['Music', 'Vinyl', 'Books', 'Concerts', 'Matcha', 'Indie'],
    isVerified: false,
    isPremium: false,
    isOnline: false,
    lastActive: 'Active 2h ago'
  },
  {
    id: 'user_4',
    name: 'David Kim',
    age: 31,
    gender: 'male',
    lookingFor: ['female'],
    location: 'San Francisco, CA',
    distance: 2,
    photos: [
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=600&q=80'
    ],
    bio: 'Architect by day, amateur chef by night. I enjoy visiting museums, sketching downtown scenery, and practicing hot yoga. Seeking someone who appreciates good design and deep conversations over wine 🍷.',
    occupation: 'Architect',
    relationshipGoal: 'Long-term partner',
    interests: ['Architecture', 'Cooking', 'Art', 'Museums', 'Yoga', 'Wine'],
    isVerified: true,
    isPremium: false,
    isOnline: true,
    lastActive: 'Just now'
  },
  {
    id: 'user_5',
    name: 'Chloe Patel',
    age: 27,
    gender: 'female',
    lookingFor: ['male'],
    location: 'Berkeley, CA',
    distance: 6,
    photos: [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80'
    ],
    bio: 'PhD candidate studying environmental science. Huge nerd for plant biology and zero-waste living. When I\'m not in the lab, I\'m tending to my 45 houseplants or running half marathons.',
    occupation: 'Researcher',
    relationshipGoal: 'Long-term, open to short',
    interests: ['Gardening', 'Running', 'Science', 'Sustainability', 'Nature', 'Reading'],
    isVerified: true,
    isPremium: true,
    isOnline: false,
    lastActive: 'Active 1d ago'
  },
  {
    id: 'user_6',
    name: 'Tyler Johnson',
    age: 29,
    gender: 'male',
    lookingFor: ['female', 'male'],
    location: 'San Francisco, CA',
    distance: 3,
    photos: [
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80'
    ],
    bio: 'Personal trainer, dog owner, and Marvel enthusiast. I live at the beach and love surfing. Looking for a partner-in-crime who can match my energy and is up for a beach volleyball match!',
    occupation: 'Fitness Coach',
    relationshipGoal: 'Short-term fun',
    interests: ['Fitness', 'Surfing', 'Beach', 'Dogs', 'Marvel', 'Volleyball'],
    isVerified: false,
    isPremium: false,
    isOnline: true,
    lastActive: 'Active 15m ago'
  },
  {
    id: 'user_7',
    name: 'Sofia Al-Farsi',
    age: 25,
    gender: 'female',
    lookingFor: ['male'],
    location: 'Marin County, CA',
    distance: 15,
    photos: [
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80'
    ],
    bio: 'Art gallery coordinator, espresso purist, and cat mom. I appreciate minimalist interior design, French cinema, and quiet mornings with a sketchbook. Let\'s visit a local exhibit together!',
    occupation: 'Gallery Curator',
    relationshipGoal: 'Long-term partner',
    interests: ['Art', 'Museums', 'Espresso', 'Cats', 'Cinema', 'Design'],
    isVerified: true,
    isPremium: false,
    isOnline: false,
    lastActive: 'Active 1h ago'
  },
  {
    id: 'user_8',
    name: 'Alex Rivera',
    age: 27,
    gender: 'other',
    lookingFor: ['male', 'female', 'other'],
    location: 'San Francisco, CA',
    distance: 5,
    photos: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=80'
    ],
    bio: 'Stand-up comedian, movie buff, and board game geek. I believe laughter is the best foundation for any relationship. Let\'s play a round of Catan or visit a comedy club!',
    occupation: 'Copywriter / Comic',
    relationshipGoal: 'New friends',
    interests: ['Comedy', 'Board Games', 'Movies', 'Pop Culture', 'Writing', 'Pizza'],
    isVerified: true,
    isPremium: false,
    isOnline: true,
    lastActive: 'Just now'
  },
  {
    id: 'user_9',
    name: 'Maya Lin',
    age: 23,
    gender: 'female',
    lookingFor: ['male'],
    location: 'San Mateo, CA',
    distance: 18,
    photos: [
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80'
    ],
    bio: 'Wanderlust-stricken traveler ✈️. Visited 18 countries and counting. I love learning new languages, trying local street foods, and dancing salsa. What\'s your dream travel destination?',
    occupation: 'Travel Vlogger',
    relationshipGoal: 'Short-term, open to long',
    interests: ['Travel', 'Salsa Dancing', 'Street Food', 'Languages', 'Vlogging', 'Music'],
    isVerified: false,
    isPremium: false,
    isOnline: true,
    lastActive: 'Active 3h ago'
  },
  {
    id: 'user_10',
    name: 'Ryan Gallagher',
    age: 30,
    gender: 'male',
    lookingFor: ['female'],
    location: 'Sausalito, CA',
    distance: 10,
    photos: [
      'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80'
    ],
    bio: 'Sailor, woodworker, and craft beer connoisseur. I spend most of my free time on the water. Looking for a down-to-earth person to join me for a sunset sail and a pint of local IPA ⛵.',
    occupation: 'Landscape Designer',
    relationshipGoal: 'Long-term partner',
    interests: ['Sailing', 'Woodworking', 'Craft Beer', 'Sunsets', 'Outdoors', 'Dogs'],
    isVerified: true,
    isPremium: false,
    isOnline: false,
    lastActive: 'Active 3d ago'
  }
];

export const mockConversations: { [key: string]: string[] } = {
  user_1: [
    "Hey! I saw you liked UX design, I actually do some development myself! Let's build a clean dating app 😂",
    "Haha, that sounds amazing! A developer and designer are the ultimate match. What framework do you use?",
    "Mostly React and Tailwind. I absolutely love sleek modern layouts."
  ],
  user_2: [
    "Hey there! Ready for a mountain hike this weekend? Sourdough is on me!",
    "Omg yes, I love sourdough! Where are we hiking?",
    "Was thinking Yosemite or local trails in Oakland! Do you climb as well?"
  ],
  user_4: [
    "I was sketching the Golden Gate Bridge today and thought it looked beautiful. What's your favorite spot in SF?",
    "Definitely Crissy Field at sunset. It's so peaceful.",
    "Ah, a fellow sunset admirer. We should grab wine there sometime."
  ]
};
