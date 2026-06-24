/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { UserProfile, Match, Message } from '../types';
import { Sparkles, MessageCircle, Heart, Settings, SlidersHorizontal, Sliders, ShieldCheck, LogOut, Ban, Trash2, ShieldAlert } from 'lucide-react';

interface SidebarProps {
  currentUser: UserProfile;
  users: UserProfile[];
  matches: Match[];
  messages: Message[];
  activeMatchId: string | null;
  onSelectMatch: (matchId: string) => void;
  onDeleteMatch: (matchId: string) => void;
  onLogout: () => void;
  onOpenPremium: () => void;
  onOpenAdmin: () => void;
  onOpenProfileEditor: () => void;
  // Filter states passed down
  genderPreference: string;
  setGenderPreference: (val: string) => void;
  ageRange: [number, number];
  setAgeRange: (val: [number, number]) => void;
  distanceLimit: number;
  setDistanceLimit: (val: number) => void;
  verifiedOnly: boolean;
  setVerifiedOnly: (val: boolean) => void;
  relationshipGoalPreference: string;
  setRelationshipGoalPreference: (val: string) => void;
}

export default function Sidebar({
  currentUser,
  users,
  matches,
  messages,
  activeMatchId,
  onSelectMatch,
  onDeleteMatch,
  onLogout,
  onOpenPremium,
  onOpenAdmin,
  onOpenProfileEditor,
  genderPreference,
  setGenderPreference,
  ageRange,
  setAgeRange,
  distanceLimit,
  setDistanceLimit,
  verifiedOnly,
  setVerifiedOnly,
  relationshipGoalPreference,
  setRelationshipGoalPreference
}: SidebarProps) {
  const [activeTab, setActiveTab] = useState<'matches' | 'messages'>('matches');
  const [showSettings, setShowSettings] = useState(false);

  // Helper: Find user for a match
  const getMatchedUser = (match: Match) => {
    return users.find(u => u.id === match.userId);
  };

  // Helper: Get last message of conversation
  const getLastMessage = (matchId: string) => {
    const chatMsgs = messages.filter(m => m.matchId === matchId);
    if (chatMsgs.length === 0) return null;
    return chatMsgs[chatMsgs.length - 1];
  };

  return (
    <div className="w-full md:w-[375px] shrink-0 bg-white border-r border-slate-200 flex flex-col h-full text-slate-800 font-sans" id="sidebar-container">
      
      {/* Top Header Section */}
      <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-[#F7F9FC]">
        <div 
          onClick={onOpenProfileEditor}
          className="flex items-center space-x-2.5 cursor-pointer group"
          id="sidebar-profile-btn"
        >
          <div className="relative">
            <img 
              src={currentUser.photos[0] || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80'} 
              alt={currentUser.name} 
              className="w-10 h-10 rounded-full object-cover border-2 border-pink-500/50 group-hover:border-pink-500 transition shrink-0"
            />
            {currentUser.isPremium && (
              <span className="absolute -top-1 -right-1 bg-gradient-to-r from-amber-500 to-pink-500 text-[8px] font-black p-0.5 rounded-full border border-white">
                ⭐
              </span>
            )}
          </div>
          <div className="text-left">
            <h3 className="font-extrabold text-sm text-slate-800 group-hover:text-pink-500 transition flex items-center space-x-1">
              <span className="truncate max-w-[130px]">{currentUser.name}</span>
              {currentUser.isVerified && <ShieldCheck className="w-3.5 h-3.5 text-sky-500 fill-sky-500/10" />}
            </h3>
            <p className="text-[10px] text-slate-500">View/Edit Profile</p>
          </div>
        </div>

        {/* Toolbar Controls */}
        <div className="flex items-center space-x-1.5">
          <button 
            onClick={() => setShowSettings(!showSettings)}
            className={`p-2 rounded-xl transition cursor-pointer ${
              showSettings ? 'bg-pink-50 text-pink-500 border border-pink-100' : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
            }`}
            title="Search & Match Filters"
            id="toggle-filters-btn"
          >
            <Sliders className="w-4 h-4" />
          </button>
          
          {currentUser.isAdmin && (
            <button 
              onClick={onOpenAdmin}
              className="p-2 text-slate-500 hover:text-pink-500 hover:bg-slate-50 rounded-xl transition cursor-pointer"
              title="Admin Console"
              id="sidebar-admin-btn"
            >
              <Settings className="w-4 h-4" />
            </button>
          )}

          <button 
            onClick={onLogout}
            className="p-2 text-slate-500 hover:text-pink-500 hover:bg-slate-50 rounded-xl transition cursor-pointer"
            title="Log Out"
            id="sidebar-logout-btn"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Premium Upgrade Advert Banner */}
      {!currentUser.isPremium && (
        <div className="mx-4 mt-4 bg-gradient-to-r from-pink-50 to-orange-50 border border-pink-100 p-3 rounded-2xl flex items-center justify-between">
          <div className="space-y-0.5">
            <h4 className="text-xs font-black text-amber-600 flex items-center space-x-1">
              <Sparkles className="w-3 h-3 fill-amber-500/20" />
              <span>Unlock Premium Features</span>
            </h4>
            <p className="text-[10px] text-slate-500">See who likes you & get priority inbox!</p>
          </div>
          <button
            onClick={onOpenPremium}
            className="bg-gradient-to-r from-pink-500 to-orange-400 text-[10px] font-black text-white px-3 py-1.5 rounded-full hover:opacity-90 active:scale-95 transition cursor-pointer"
            id="sidebar-upgrade-btn"
          >
            Upgrade
          </button>
        </div>
      )}

      {/* Advanced Filters Panel (Collapsible Drawer) */}
      {showSettings && (
        <div className="p-4 mx-4 mt-3 bg-slate-50 border border-slate-200 rounded-2xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2">
            <h4 className="text-xs font-black uppercase text-pink-600 tracking-wider flex items-center space-x-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Search Preferences</span>
            </h4>
            <button 
              onClick={() => setShowSettings(false)}
              className="text-[10px] font-bold text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              Close
            </button>
          </div>

          {/* Gender Filter */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider">Interested In</label>
            <div className="grid grid-cols-3 gap-1">
              {[
                { id: 'female', label: 'Females' },
                { id: 'male', label: 'Males' },
                { id: 'all', label: 'Everyone' }
              ].map((opt) => {
                const isSelected = genderPreference === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => setGenderPreference(opt.id)}
                    className={`py-1.5 rounded-lg text-[10px] font-bold transition border cursor-pointer ${
                      isSelected 
                        ? 'bg-pink-50 border-pink-400 text-pink-500 font-extrabold' 
                        : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Relationship Goal Preference */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider">Relationship Goal</label>
            <select
              value={relationshipGoalPreference}
              onChange={(e) => setRelationshipGoalPreference(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-lg text-[11px] font-medium p-1.5 focus:outline-none focus:border-pink-500 text-slate-700"
            >
              <option value="any">Any Goal / Flexible</option>
              <option value="Long-term partner">Long-term partner</option>
              <option value="Long-term, open to short">Long-term, open to short</option>
              <option value="Short-term, open to long">Short-term, open to long</option>
              <option value="Short-term fun">Short-term fun</option>
              <option value="New friends">New friends</option>
              <option value="Still figuring it out">Still figuring it out</option>
            </select>
          </div>

          {/* Age Range Filter */}
          <div className="space-y-1">
            <div className="flex justify-between items-center text-[10px] font-black text-slate-500 uppercase tracking-wider">
              <span>Age Preference</span>
              <span className="text-pink-500 font-extrabold">{ageRange[0]} - {ageRange[1]} years</span>
            </div>
            <div className="flex items-center space-x-2">
              <input 
                type="range" 
                min={18} 
                max={50} 
                value={ageRange[0]} 
                onChange={(e) => setAgeRange([Number(e.target.value), ageRange[1]])}
                className="w-full accent-pink-500" 
              />
              <input 
                type="range" 
                min={25} 
                max={60} 
                value={ageRange[1]} 
                onChange={(e) => setAgeRange([ageRange[0], Number(e.target.value)])}
                className="w-full accent-pink-500" 
              />
            </div>
          </div>

          {/* Distance Filter */}
          <div className="space-y-1">
            <div className="flex justify-between items-center text-[10px] font-black text-slate-500 uppercase tracking-wider">
              <span>Distance Limit</span>
              <span className="text-pink-500 font-extrabold">Within {distanceLimit} miles</span>
            </div>
            <input 
              type="range" 
              min={1} 
              max={50} 
              value={distanceLimit} 
              onChange={(e) => setDistanceLimit(Number(e.target.value))}
              className="w-full accent-pink-500" 
            />
          </div>

          {/* Toggle Verification Filter */}
          <div className="flex items-center justify-between pt-1">
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-wider">Verified Profiles Only</span>
            <button
              onClick={() => setVerifiedOnly(!verifiedOnly)}
              className={`w-9 h-5 rounded-full p-0.5 transition duration-200 focus:outline-none cursor-pointer ${
                verifiedOnly ? 'bg-sky-500' : 'bg-slate-200'
              }`}
            >
              <div className={`w-4 h-4 rounded-full bg-white transition duration-200 ${
                verifiedOnly ? 'translate-x-4' : 'translate-x-0'
              }`} />
            </button>
          </div>
        </div>
      )}

      {/* Main Tab Controls: Matches vs Messages */}
      <div className="px-4 mt-4 flex border-b border-slate-200 text-sm">
        <button
          onClick={() => setActiveTab('matches')}
          className={`flex-1 py-3 text-center font-extrabold flex items-center justify-center space-x-1.5 border-b-2 transition cursor-pointer ${
            activeTab === 'matches' 
              ? 'border-pink-500 text-pink-500' 
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
          id="tab-matches"
        >
          <Heart className="w-4 h-4 fill-pink-500/20" />
          <span>Matches ({matches.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('messages')}
          className={`flex-1 py-3 text-center font-extrabold flex items-center justify-center space-x-1.5 border-b-2 transition cursor-pointer ${
            activeTab === 'messages' 
              ? 'border-pink-500 text-pink-500' 
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
          id="tab-messages"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Messages</span>
        </button>
      </div>

      {/* Tab Contents */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'matches' ? (
          <div className="p-4">
            {matches.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 border border-slate-200 mx-auto">
                  <Heart className="w-8 h-8 text-slate-400" />
                </div>
                <div className="space-y-1">
                  <p className="font-extrabold text-sm text-slate-800">Start Swiping!</p>
                  <p className="text-[11px] text-slate-500 max-w-[200px] mx-auto leading-normal">
                    When you mutual-like with other users, they will appear here in your match queue.
                  </p>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-3">
                {matches.map((match) => {
                  const mUser = getMatchedUser(match);
                  if (!mUser) return null;
                  const isActive = activeMatchId === match.id;
                  return (
                    <button
                      key={match.id}
                      onClick={() => onSelectMatch(match.id)}
                      className={`relative group flex flex-col items-center p-2 rounded-2xl transition border cursor-pointer ${
                        isActive 
                          ? 'bg-pink-50 border-pink-200 text-pink-600' 
                          : 'bg-slate-50 border-transparent hover:bg-slate-100 hover:border-slate-200'
                      }`}
                    >
                      <div className="relative">
                        <img 
                          src={mUser.photos[0]} 
                          alt={mUser.name} 
                          className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-md shrink-0"
                        />
                        {mUser.isOnline && (
                          <span className="absolute bottom-0.5 right-0.5 w-3.5 h-3.5 bg-emerald-400 border-2 border-white rounded-full" />
                        )}
                        {match.hasUnreadMessage && (
                          <span className="absolute top-0 right-0 w-3 h-3 bg-pink-500 rounded-full animate-bounce" />
                        )}
                      </div>
                      <span className="text-[11px] font-black text-slate-700 mt-1.5 truncate w-full text-center group-hover:text-pink-500">
                        {mUser.name.split(' ')[0]}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          /* Messages List View */
          <div className="divide-y divide-slate-100">
            {matches.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 border border-slate-200 mx-auto">
                  <MessageCircle className="w-8 h-8 text-slate-400" />
                </div>
                <div className="space-y-1">
                  <p className="font-extrabold text-sm text-slate-800">No Conversations Yet</p>
                  <p className="text-[11px] text-slate-500 max-w-[200px] mx-auto leading-normal">
                    Matches will start chatting with you automatically when both of you swipe right!
                  </p>
                </div>
              </div>
            ) : (
              matches.map((match) => {
                const mUser = getMatchedUser(match);
                if (!mUser) return null;
                const lastMsg = getLastMessage(match.id);
                const isActive = activeMatchId === match.id;

                return (
                  <div
                    key={match.id}
                    className={`flex items-center justify-between p-3.5 transition group cursor-pointer border-l-4 ${
                      isActive 
                        ? 'bg-pink-50/70 border-pink-500' 
                        : 'border-transparent bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div 
                      onClick={() => onSelectMatch(match.id)}
                      className="flex items-center space-x-3 flex-1 min-w-0"
                    >
                      <div className="relative shrink-0">
                        <img 
                          src={mUser.photos[0]} 
                          alt={mUser.name} 
                          className="w-11 h-11 rounded-full object-cover border border-slate-200"
                        />
                        {mUser.isOnline && (
                          <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-white rounded-full" />
                        )}
                      </div>

                      <div className="text-left flex-1 min-w-0">
                        <div className="flex justify-between items-baseline">
                          <h4 className="font-extrabold text-xs text-slate-800 group-hover:text-pink-500 transition truncate flex items-center space-x-1">
                            <span>{mUser.name}</span>
                            {mUser.isVerified && <ShieldCheck className="w-3.5 h-3.5 text-sky-500" />}
                          </h4>
                          {lastMsg && (
                            <span className="text-[9px] text-slate-500 shrink-0">{lastMsg.timestamp}</span>
                          )}
                        </div>
                        <p className={`text-[11px] truncate mt-0.5 ${
                          match.hasUnreadMessage ? 'text-pink-500 font-extrabold' : 'text-slate-500'
                        }`}>
                          {lastMsg ? lastMsg.text : 'You matched! Start the chat now.'}
                        </p>
                      </div>
                    </div>

                    {/* Delete conversation option */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (confirm(`Delete conversation with ${mUser.name}? This will unmatch them.`)) {
                          onDeleteMatch(match.id);
                        }
                      }}
                      className="ml-2 p-1.5 text-slate-400 hover:text-pink-500 hover:bg-pink-50 rounded-lg opacity-0 group-hover:opacity-100 transition duration-200 shrink-0 cursor-pointer"
                      title="Unmatch / Delete Chat"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>

    </div>
  );
}
