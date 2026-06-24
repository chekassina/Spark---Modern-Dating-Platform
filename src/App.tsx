/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { UserProfile, Match, Message, NotificationItem } from './types';
import { mockUsers, mockConversations } from './data/mockUsers';

// Components
import LandingPage from './components/LandingPage';
import RegisterModal from './components/RegisterModal';
import Sidebar from './components/Sidebar';
import SwipeCard from './components/SwipeCard';
import ProfileDetails from './components/ProfileDetails';
import ChatWindow from './components/ChatWindow';
import PremiumModal from './components/PremiumModal';
import AdminPanel from './components/AdminPanel';
import ProfileEditor from './components/ProfileEditor';

// Icons for App Dashboard
import { Flame, Star, MessageCircle, Heart, ShieldCheck, Zap, X, Menu, Sliders, Settings } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  // --- AUTH & VIEW STATES ---
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('spark_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [authModal, setAuthModal] = useState<'login' | 'signup' | null>(null);
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [showProfileEditor, setShowProfileEditor] = useState(false);
  
  // Mobile active tab toggle ('discover' vs 'chats')
  const [mobileView, setMobileView] = useState<'discover' | 'chats'>('discover');

  // --- CORE SYSTEM DATA STATES ---
  const [users, setUsers] = useState<UserProfile[]>(() => {
    const saved = localStorage.getItem('spark_users');
    return saved ? JSON.parse(saved) : mockUsers;
  });

  const [matches, setMatches] = useState<Match[]>(() => {
    const saved = localStorage.getItem('spark_matches');
    return saved ? JSON.parse(saved) : [];
  });

  const [messages, setMessages] = useState<Message[]>(() => {
    const saved = localStorage.getItem('spark_messages');
    return saved ? JSON.parse(saved) : [];
  });

  // Tracking swiped user history
  const [swipedLeft, setSwipedLeft] = useState<string[]>(() => {
    const saved = localStorage.getItem('spark_swiped_left');
    return saved ? JSON.parse(saved) : [];
  });

  const [swipedRight, setSwipedRight] = useState<string[]>(() => {
    const saved = localStorage.getItem('spark_swiped_right');
    return saved ? JSON.parse(saved) : [];
  });

  // Swiped history stack to support "Rewind"
  const [swipeHistory, setSwipeHistory] = useState<Array<{ id: string; action: 'left' | 'right' }>>([]);

  // Active chat session pointer
  const [activeMatchId, setActiveMatchId] = useState<string | null>(null);
  
  // Profile inspector modal
  const [inspectUser, setInspectUser] = useState<UserProfile | null>(null);

  // Match celebration screen trigger
  const [celebrateMatch, setCelebrateMatch] = useState<{ match: Match; user: UserProfile } | null>(null);
  const [celebrateInputText, setCelebrateInputText] = useState('');

  // Profile Visibility Boost Alert
  const [boostActive, setBoostActive] = useState(false);
  const [boostTimeLeft, setBoostTimeLeft] = useState(0);

  // --- SEARCH FILTERS STATES ---
  const [genderPreference, setGenderPreference] = useState<string>('female');
  const [ageRange, setAgeRange] = useState<[number, number]>([18, 35]);
  const [distanceLimit, setDistanceLimit] = useState<number>(15);
  const [verifiedOnly, setVerifiedOnly] = useState<boolean>(false);
  const [relationshipGoalPreference, setRelationshipGoalPreference] = useState<string>('any');

  // Sync to local storage on adjustments
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('spark_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('spark_current_user');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('spark_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('spark_matches', JSON.stringify(matches));
  }, [matches]);

  useEffect(() => {
    localStorage.setItem('spark_messages', JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    localStorage.setItem('spark_swiped_left', JSON.stringify(swipedLeft));
  }, [swipedLeft]);

  useEffect(() => {
    localStorage.setItem('spark_swiped_right', JSON.stringify(swipedRight));
  }, [swipedRight]);

  // Adjust gender preference initially based on user's lookingFor parameters
  useEffect(() => {
    if (currentUser) {
      if (currentUser.lookingFor.includes('male') && currentUser.lookingFor.includes('female')) {
        setGenderPreference('all');
      } else if (currentUser.lookingFor.includes('male')) {
        setGenderPreference('male');
      } else {
        setGenderPreference('female');
      }
    }
  }, [currentUser]);

  // Timer logic for simulated Profile Boost visibility
  useEffect(() => {
    let timer: any;
    if (boostActive && boostTimeLeft > 0) {
      timer = setInterval(() => {
        setBoostTimeLeft(prev => {
          if (prev <= 1) {
            setBoostActive(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [boostActive, boostTimeLeft]);

  // --- ACTIONS ---

  const handleAuthSuccess = (user: UserProfile) => {
    setCurrentUser(user);
    setAuthModal(null);
    setMobileView('discover');
    setActiveMatchId(null);

    // Seed some simulated conversation history if new signup
    if (!localStorage.getItem('spark_has_seeded_chats')) {
      // Pick first 2 mock users to match with automatically to give a full experience
      const userMatches: Match[] = [
        { id: 'match_sarah', userId: 'user_1', matchedAt: 'Just now', hasUnreadMessage: true },
        { id: 'match_marus', userId: 'user_2', matchedAt: 'Just now', hasUnreadMessage: false }
      ];

      const initialMsgs: Message[] = [
        { id: 'm_1', matchId: 'match_sarah', senderId: 'user_1', text: mockConversations.user_1[0], timestamp: '3h ago', isRead: false },
        { id: 'm_2', matchId: 'match_sarah', senderId: 'current_user', text: mockConversations.user_1[1], timestamp: '2h ago', isRead: true },
        { id: 'm_3', matchId: 'match_sarah', senderId: 'user_1', text: mockConversations.user_1[2], timestamp: '1h ago', isRead: false },

        { id: 'm_4', matchId: 'match_marus', senderId: 'user_2', text: mockConversations.user_2[0], timestamp: '1d ago', isRead: true },
        { id: 'm_5', matchId: 'match_marus', senderId: 'current_user', text: mockConversations.user_2[1], timestamp: '18h ago', isRead: true },
        { id: 'm_6', matchId: 'match_marus', senderId: 'user_2', text: mockConversations.user_2[2], timestamp: '12h ago', isRead: true }
      ];

      setMatches(userMatches);
      setMessages(initialMsgs);
      localStorage.setItem('spark_has_seeded_chats', 'true');
    }
  };

  const handleLogout = () => {
    if (confirm("Are you sure you want to log out?")) {
      setCurrentUser(null);
      // Optional: Clear active cached state
      localStorage.removeItem('spark_current_user');
      localStorage.removeItem('spark_has_seeded_chats');
      setMatches([]);
      setMessages([]);
      setSwipedLeft([]);
      setSwipedRight([]);
      setSwipeHistory([]);
    }
  };

  // Profile boost logic
  const handleTriggerBoost = () => {
    setBoostActive(true);
    setBoostTimeLeft(30 * 60); // 30 minutes simulated countdown
    alert("⚡ Profile Boost Activated! Your profile is shown 3x more in local stacks for 30 minutes!");
  };

  const handleUpgradeSuccess = () => {
    if (currentUser) {
      setCurrentUser({
        ...currentUser,
        isPremium: true
      });
    }
    setShowPremiumModal(false);
  };

  // --- MATCHMAKING POOL FILTERS ---
  const filteredUsers = users.filter((u) => {
    // 1. Exclude current user
    if (currentUser && u.id === currentUser.id) return false;
    // 2. Exclude banned profiles
    if (u.isBanned) return false;
    // 3. Exclude already swiped profiles
    if (swipedLeft.includes(u.id) || swipedRight.includes(u.id)) return false;

    // 4. Gender filter preferences
    if (genderPreference !== 'all' && u.gender !== genderPreference) return false;

    // 5. Age range filter
    if (u.age < ageRange[0] || u.age > ageRange[1]) return false;

    // 6. Distance filter
    if (u.distance > distanceLimit) return false;

    // 7. Verified only filter
    if (verifiedOnly && !u.isVerified) return false;

    // 8. Relationship goal preference
    if (relationshipGoalPreference !== 'any' && u.relationshipGoal !== relationshipGoalPreference) return false;

    return true;
  }).map(u => {
    // Dynamic compatibility index calculation
    let sharedInterestsCount = 0;
    if (currentUser) {
      sharedInterestsCount = u.interests.filter(i => currentUser.interests.includes(i)).length;
    }
    const score = Math.min(60 + sharedInterestsCount * 12 + (u.isVerified ? 10 : 0), 100);
    return {
      ...u,
      compatibility: score
    };
  });

  // Top swipe deck card
  const activeDeckUser = filteredUsers[0] || null;

  // --- GESTURE SWIPE RESPONDERS ---

  const handleSwipeLeft = (userId: string) => {
    setSwipedLeft(prev => [...prev, userId]);
    setSwipeHistory(prev => [...prev, { id: userId, action: 'left' }]);
  };

  const handleSwipeRight = (userId: string) => {
    setSwipedRight(prev => [...prev, userId]);
    setSwipeHistory(prev => [...prev, { id: userId, action: 'right' }]);

    // Trigger Match simulation with high probability to make sandbox extremely interactive (75% match rate)
    const matchedUser = users.find(u => u.id === userId);
    if (matchedUser && Math.random() < 0.75) {
      const matchId = `match_${Date.now()}`;
      const newMatch: Match = {
        id: matchId,
        userId: userId,
        matchedAt: 'Just now',
        hasUnreadMessage: true
      };

      // Add match instantly
      setMatches(prev => [newMatch, ...prev]);

      // Pop up Match Celebration overlay
      setCelebrateMatch({
        match: newMatch,
        user: matchedUser
      });
    }
  };

  const handleSuperLike = (userId: string) => {
    // Super like guarantees a match instantly!
    setSwipedRight(prev => [...prev, userId]);
    setSwipeHistory(prev => [...prev, { id: userId, action: 'right' }]);

    const matchedUser = users.find(u => u.id === userId);
    if (matchedUser) {
      const matchId = `match_${Date.now()}`;
      const newMatch: Match = {
        id: matchId,
        userId: userId,
        matchedAt: 'Just now',
        hasUnreadMessage: true
      };

      setMatches(prev => [newMatch, ...prev]);

      setCelebrateMatch({
        match: newMatch,
        user: matchedUser
      });
    }
  };

  const handleRewind = () => {
    if (swipeHistory.length === 0) return;
    
    const lastSwipe = swipeHistory[swipeHistory.length - 1];
    if (lastSwipe.action === 'left') {
      setSwipedLeft(prev => prev.filter(id => id !== lastSwipe.id));
    } else {
      setSwipedRight(prev => prev.filter(id => id !== lastSwipe.id));
    }
    setSwipeHistory(prev => prev.slice(0, -1));
  };

  // --- MESSAGING ---

  const handleSendMessage = (matchId: string, text: string, imageUrl?: string) => {
    const newMsg: Message = {
      id: `msg_${Date.now()}`,
      matchId,
      senderId: currentUser ? currentUser.id : 'current_user',
      text,
      timestamp: 'Just now',
      isRead: false,
      imageUrl
    };

    setMessages(prev => [...prev, newMsg]);

    // Update matches last message text context
    setMatches(prev => 
      prev.map(m => 
        m.id === matchId 
          ? { ...m, lastMessageText: text, lastMessageTime: 'Just now', hasUnreadMessage: false } 
          : m
      )
    );
  };

  // Match celebration initial greeting sender
  const handleSendCelebrateMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!celebrateMatch || !celebrateInputText.trim()) return;

    handleSendMessage(celebrateMatch.match.id, celebrateInputText.trim());
    setCelebrateInputText('');
    
    // Auto shift to active conversation
    const matchId = celebrateMatch.match.id;
    setCelebrateMatch(null);
    setActiveMatchId(matchId);
    setMobileView('discover');
  };

  // Delete chat / Unmatch
  const handleDeleteMatch = (matchId: string) => {
    setMatches(prev => prev.filter(m => m.id !== matchId));
    setMessages(prev => prev.filter(msg => msg.matchId !== matchId));
    if (activeMatchId === matchId) {
      setActiveMatchId(null);
    }
  };

  // Block user profile entirely
  const handleBlockUser = (userId: string) => {
    setSwipedLeft(prev => [...prev, userId]);
    // Also remove match if exists
    const matchToRemove = matches.find(m => m.userId === userId);
    if (matchToRemove) {
      handleDeleteMatch(matchToRemove.id);
    }
    alert("Profile Blocked successfully. They will no longer appear in your feeds.");
  };

  // --- ADMIN PANEL HANDLERS ---
  const handleToggleVerify = (userId: string) => {
    setUsers(prev => 
      prev.map(u => u.id === userId ? { ...u, isVerified: !u.isVerified } : u)
    );
  };

  const handleToggleBan = (userId: string) => {
    setUsers(prev => 
      prev.map(u => u.id === userId ? { ...u, isBanned: !u.isBanned } : u)
    );
  };

  const handleAddSeedUser = (newUser: UserProfile) => {
    setUsers(prev => [newUser, ...prev]);
    alert(`Success! Injected ${newUser.name} into matchmaking seed stacks!`);
  };

  return (
    <div className="min-h-screen bg-[#F7F9FC] text-slate-800 flex flex-col font-sans selection:bg-pink-500 selection:text-white relative overflow-hidden" id="app-root-container">
      
      {/* 1. LANDING VIEW (UNAUTHENTICATED) */}
      {!currentUser ? (
        <div className="w-full h-full min-h-screen relative">
          <LandingPage 
            onStartSignUp={() => setAuthModal('signup')} 
            onStartLogin={() => setAuthModal('login')} 
          />
          
          <AnimatePresence>
            {authModal && (
              <RegisterModal 
                mode={authModal} 
                onClose={() => setAuthModal(null)} 
                onSuccess={handleAuthSuccess} 
              />
            )}
          </AnimatePresence>
        </div>
      ) : (
        /* 2. MAIN CONTEXT DASHBOARD (LOGGED IN) */
        <div className="flex flex-col md:flex-row h-screen overflow-hidden w-full relative">
          
          {/* LEFT SIDEBAR (Desktop: Docked, Mobile: responsive toggle view) */}
          <div className={`${mobileView === 'chats' ? 'flex' : 'hidden'} md:flex h-full w-full md:w-auto shrink-0 z-20`}>
            <Sidebar
              currentUser={currentUser}
              users={users}
              matches={matches}
              messages={messages}
              activeMatchId={activeMatchId}
              onSelectMatch={(id) => {
                setActiveMatchId(id);
                setMobileView('discover'); // shift on mobile to chat stage
              }}
              onDeleteMatch={handleDeleteMatch}
              onLogout={handleLogout}
              onOpenPremium={() => setShowPremiumModal(true)}
              onOpenAdmin={() => setShowAdminPanel(true)}
              onOpenProfileEditor={() => setShowProfileEditor(false) || setShowProfileEditor(true)}
              // Filters passed down
              genderPreference={genderPreference}
              setGenderPreference={setGenderPreference}
              ageRange={ageRange}
              setAgeRange={setAgeRange}
              distanceLimit={distanceLimit}
              setDistanceLimit={setDistanceLimit}
              verifiedOnly={verifiedOnly}
              setVerifiedOnly={setVerifiedOnly}
              relationshipGoalPreference={relationshipGoalPreference}
              setRelationshipGoalPreference={setRelationshipGoalPreference}
            />
          </div>

          {/* MAIN STAGE (Center card swiping stack or Chat window) */}
          <div className={`${mobileView === 'discover' ? 'flex' : 'hidden'} md:flex flex-1 flex-col h-full bg-[#F7F9FC] relative border-l border-slate-200/60`}>
            
            {/* Top Toolbar Navigation (Mainly useful on Mobile layout) */}
            <header className="px-4 py-3 bg-white border-b border-slate-200 flex md:hidden items-center justify-between shrink-0">
              <div className="flex items-center space-x-2">
                <Flame className="w-6 h-6 text-pink-500 fill-pink-500" />
                <span className="font-black text-base text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-orange-400">spark</span>
              </div>
              
              <div className="flex space-x-2">
                {boostActive && (
                  <div className="bg-purple-50 border border-purple-100 px-2.5 py-1 rounded-full text-[10px] font-black text-purple-600 uppercase flex items-center space-x-1 animate-pulse">
                    <Zap className="w-3 h-3 fill-purple-500" />
                    <span>BOOST: {Math.floor(boostTimeLeft / 60)}m</span>
                  </div>
                )}
                <button
                  onClick={() => setMobileView('chats')}
                  className="p-1.5 bg-slate-100 border border-slate-200 rounded-xl text-slate-600 font-bold text-xs flex items-center space-x-1"
                >
                  <MessageCircle className="w-4 h-4 text-pink-500" />
                  <span>Chats ({matches.length})</span>
                </button>
              </div>
            </header>

            {/* Desktop ambient indicator header */}
            <div className="hidden md:flex px-6 py-4 border-b border-slate-200 bg-white items-center justify-between shrink-0 shadow-sm z-10">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">Matched sandbox environment active</span>
              </div>
              
              <div className="flex items-center space-x-3 text-xs font-semibold">
                {boostActive ? (
                  <div className="bg-purple-50 border border-purple-100 px-3.5 py-1.5 rounded-full text-purple-600 font-black uppercase flex items-center space-x-1.5 animate-pulse">
                    <Zap className="w-3.5 h-3.5 fill-purple-600" />
                    <span>Profile Boost Active ({Math.floor(boostTimeLeft / 60)}m left)</span>
                  </div>
                ) : (
                  <button 
                    onClick={handleTriggerBoost}
                    className="bg-purple-50 hover:bg-purple-600 text-purple-600 hover:text-white border border-purple-200 px-3.5 py-1.5 rounded-full transition flex items-center space-x-1.5 font-bold cursor-pointer"
                  >
                    <Zap className="w-3.5 h-3.5" />
                    <span>Boost Visibility</span>
                  </button>
                )}

                <span className="text-slate-300">|</span>
                <span className="text-pink-600 font-black bg-pink-50 border border-pink-100 px-2.5 py-1 rounded-full">
                  {filteredUsers.length} profiles available
                </span>
              </div>
            </div>

            {/* Content Router: Chat Session vs Swiping deck */}
            <div className="flex-1 overflow-y-auto flex items-center justify-center p-4">
              {activeMatchId ? (
                /* CHAT MODE */
                <div className="w-full h-full max-w-4xl bg-white border border-slate-200 rounded-[32px] overflow-hidden shadow-2xl text-slate-800">
                  {(() => {
                    const activeMatch = matches.find(m => m.id === activeMatchId);
                    if (!activeMatch) return null;
                    const matchedUser = users.find(u => u.id === activeMatch.userId);
                    if (!matchedUser) return null;
                    return (
                      <ChatWindow
                        match={activeMatch}
                        matchUser={matchedUser}
                        currentUser={currentUser}
                        messages={messages}
                        onSendMessage={handleSendMessage}
                        onClose={() => setActiveMatchId(null)}
                        onOpenPremium={() => setShowPremiumModal(true)}
                      />
                    );
                  })()}
                </div>
              ) : (
                /* SWIPING MODE CARD DECK */
                <div className="w-full max-w-md">
                  {activeDeckUser ? (
                    <AnimatePresence mode="popLayout">
                      <motion.div
                        key={activeDeckUser.id}
                        initial={{ scale: 0.95, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.95, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <SwipeCard
                          user={activeDeckUser}
                          onSwipeLeft={handleSwipeLeft}
                          onSwipeRight={handleSwipeRight}
                          onSuperLike={handleSuperLike}
                          onRewind={handleRewind}
                          onOpenBoost={handleTriggerBoost}
                          canRewind={swipeHistory.length > 0}
                          onOpenDetails={(u) => setInspectUser(u)}
                        />
                      </motion.div>
                    </AnimatePresence>
                  ) : (
                    /* EMPTY SWIPE DECK state */
                    <div className="text-center p-8 bg-white border border-slate-200 rounded-[40px] space-y-6 max-w-sm mx-auto shadow-2xl">
                      <div className="relative">
                        <div className="absolute inset-0 bg-pink-500/10 blur-2xl rounded-full scale-125" />
                        <div className="w-20 h-20 rounded-full bg-[#F7F9FC] flex items-center justify-center text-pink-500 text-3xl border border-slate-200 mx-auto relative z-10 animate-bounce">
                          📍
                        </div>
                      </div>

                      <div className="space-y-2">
                        <h3 className="text-xl font-black text-slate-800">No One Around You</h3>
                        <p className="text-xs text-slate-500 leading-normal">
                          You've swiped on all available profiles matching your criteria. Try expanding your search distance or age range to find more spark matches!
                        </p>
                      </div>

                      <div className="space-y-2 pt-2">
                        <button
                          onClick={() => {
                            setAgeRange([18, 60]);
                            setDistanceLimit(50);
                            setGenderPreference('all');
                            setRelationshipGoalPreference('any');
                            setVerifiedOnly(false);
                            alert("Filters expanded to Everyone, 18-60 years, 50 miles!");
                          }}
                          className="w-full py-3 bg-gradient-to-r from-pink-500 to-orange-400 text-white font-extrabold text-xs rounded-full shadow-lg shadow-pink-500/20 uppercase tracking-wider cursor-pointer"
                          id="reset-filters-empty-btn"
                        >
                          Expand Filters Search
                        </button>

                        <button
                          onClick={() => {
                            setSwipedLeft([]);
                            setSwipedRight([]);
                            setSwipeHistory([]);
                            alert("Swiped history cleared! You can now swipe on everyone again.");
                          }}
                          className="w-full py-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-bold text-slate-600 rounded-full transition cursor-pointer"
                          id="clear-swipes-btn"
                        >
                          Clear Swiping History
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Mobile Bottom Tab Navigator (discover vs chats) */}
            <div className="sticky bottom-0 left-0 right-0 z-30 bg-white border-t border-slate-200 grid grid-cols-2 py-2 md:hidden">
              <button
                onClick={() => setMobileView('discover')}
                className={`flex flex-col items-center justify-center ${
                  mobileView === 'discover' ? 'text-pink-500' : 'text-slate-400'
                }`}
              >
                <Flame className="w-5.5 h-5.5" />
                <span className="text-[10px] font-bold mt-1">Discover</span>
              </button>
              <button
                onClick={() => setMobileView('chats')}
                className={`flex flex-col items-center justify-center ${
                  mobileView === 'chats' ? 'text-pink-500' : 'text-slate-400'
                }`}
              >
                <div className="relative">
                  <MessageCircle className="w-5.5 h-5.5" />
                  {matches.some(m => m.hasUnreadMessage) && (
                    <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-pink-500 rounded-full" />
                  )}
                </div>
                <span className="text-[10px] font-bold mt-1">Inbox ({matches.length})</span>
              </button>
            </div>

          </div>

          {/* 3. PROFILE DETAILS INSPECTOR MODAL */}
          <AnimatePresence>
            {inspectUser && (
              <ProfileDetails
                user={inspectUser}
                onClose={() => setInspectUser(null)}
                onSwipeLeft={handleSwipeLeft}
                onSwipeRight={handleSwipeRight}
                onBlockUser={handleBlockUser}
              />
            )}
          </AnimatePresence>

          {/* 4. PREMIUM PAYMENT MODAL */}
          <AnimatePresence>
            {showPremiumModal && (
              <PremiumModal
                onClose={() => setShowPremiumModal(false)}
                onUpgradeSuccess={handleUpgradeSuccess}
              />
            )}
          </AnimatePresence>

          {/* 5. ADMIN moderations CONSOLE MODAL */}
          <AnimatePresence>
            {showAdminPanel && currentUser?.isAdmin && (
              <AdminPanel
                users={users}
                onToggleBan={handleToggleBan}
                onToggleVerify={handleToggleVerify}
                onAddUser={handleAddSeedUser}
                onClose={() => setShowAdminPanel(false)}
              />
            )}
          </AnimatePresence>

          {/* 6. PROFILE CUSTOMIZER EDITOR OVERLAY */}
          <AnimatePresence>
            {showProfileEditor && (
              <ProfileEditor
                currentUser={currentUser}
                onSave={(updated) => {
                  setCurrentUser(updated);
                  alert("Profile customized successfully!");
                }}
                onClose={() => setShowProfileEditor(false)}
              />
            )}
          </AnimatePresence>

          {/* 7. CELEBRATE INSTANT MATCH OVERLAY */}
          <AnimatePresence>
            {celebrateMatch && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/95 backdrop-blur-md" id="match-celebration-overlay">
                <div className="text-center space-y-8 max-w-sm w-full">
                  <div className="space-y-2">
                    <div className="inline-flex items-center space-x-1.5 bg-pink-500/10 border border-pink-500/20 px-3.5 py-1.5 rounded-full text-xs font-black text-pink-400 uppercase tracking-wider animate-pulse">
                      ❤️ It's a Spark Match!
                    </div>
                    <h2 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-orange-400 to-amber-500 leading-tight">
                      You & {celebrateMatch.user.name.split(' ')[0]} Liked Each Other!
                    </h2>
                  </div>

                  {/* Matching portraits bubbles overlapping */}
                  <div className="flex items-center justify-center -space-x-6">
                    <div className="relative">
                      <div className="absolute inset-0 bg-pink-500/20 blur-xl rounded-full scale-110" />
                      <img 
                        src={currentUser.photos[0]} 
                        alt="My profile pic" 
                        className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-2xl relative z-10" 
                      />
                    </div>
                    <div className="relative">
                      <div className="absolute inset-0 bg-orange-500/20 blur-xl rounded-full scale-110" />
                      <img 
                        src={celebrateMatch.user.photos[0]} 
                        alt="Match profile pic" 
                        className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-2xl relative z-20" 
                      />
                    </div>
                  </div>

                  {/* Quick Greet Message Input */}
                  <form onSubmit={handleSendCelebrateMessage} className="space-y-3">
                    <input
                      required
                      type="text"
                      placeholder={`Say something sweet to ${celebrateMatch.user.name.split(' ')[0]}...`}
                      value={celebrateInputText}
                      onChange={(e) => setCelebrateInputText(e.target.value)}
                      className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-sm text-center text-white placeholder-slate-400 focus:outline-none focus:border-pink-500"
                      id="celebrate-input"
                    />
                    
                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-pink-500 to-orange-400 text-white font-extrabold text-xs py-3.5 rounded-full shadow-xl shadow-pink-500/25 uppercase tracking-wider cursor-pointer"
                      id="celebrate-send-btn"
                    >
                      Send Message & Open Chat
                    </button>
                  </form>

                  <button
                    onClick={() => setCelebrateMatch(null)}
                    className="text-slate-300 hover:text-white text-xs font-bold transition cursor-pointer"
                    id="celebrate-close-btn"
                  >
                    Keep Swiping
                  </button>
                </div>
              </div>
            )}
          </AnimatePresence>

        </div>
      )}

    </div>
  );
}
