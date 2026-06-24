/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { UserProfile, Match } from '../types';
import { Users, ShieldCheck, AlertTriangle, DollarSign, Ban, Check, CheckCircle2, Trash2, Plus, RefreshCw, X, Sliders } from 'lucide-react';
import { motion } from 'motion/react';

interface AdminPanelProps {
  users: UserProfile[];
  onToggleBan: (userId: string) => void;
  onToggleVerify: (userId: string) => void;
  onAddUser: (user: UserProfile) => void;
  onClose: () => void;
}

export default function AdminPanel({ users, onToggleBan, onToggleVerify, onAddUser, onClose }: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<'stats' | 'users' | 'reports'>('stats');
  
  // Custom user seed state
  const [showSeedForm, setShowSeedForm] = useState(false);
  const [seedName, setSeedName] = useState('');
  const [seedAge, setSeedAge] = useState(25);
  const [seedGender, setSeedGender] = useState<'male' | 'female' | 'other'>('female');
  const [seedOccupation, setSeedOccupation] = useState('');
  const [seedBio, setSeedBio] = useState('');
  const [seedLocation, setSeedLocation] = useState('San Francisco, CA');
  const [seedInterests, setSeedInterests] = useState('Music, Hiking, Travel');

  // Stats calculations
  const totalUsers = users.length;
  const verifiedUsers = users.filter(u => u.isVerified).length;
  const premiumUsers = users.filter(u => u.isPremium).length;
  const bannedUsers = users.filter(u => u.isBanned).length;
  const activeOnline = users.filter(u => u.isOnline).length;
  const simulatedRevenue = premiumUsers * 12.49 + 49.95; // Premium rate + custom mock transaction

  // Mock report tickets
  const [reports, setReports] = useState([
    { id: 'rep_1', reporter: 'Sarah Chen', reportedUser: 'Tyler Johnson', reason: 'Inappropriate profile message', status: 'Pending', time: '1h ago' },
    { id: 'rep_2', reporter: 'David Kim', reportedUser: 'Elena Rostova', reason: 'Suspicion of bot / duplicate account', status: 'Pending', time: '4h ago' }
  ]);

  const handleCreateSeedUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!seedName.trim()) return;

    // Standard high-quality portraits to random cycle
    const mockPortraits = [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80'
    ];
    const chosenPic = mockPortraits[Math.floor(Math.random() * mockPortraits.length)];

    const newUser: UserProfile = {
      id: `seed_${Date.now()}`,
      name: seedName,
      age: Number(seedAge),
      gender: seedGender,
      lookingFor: seedGender === 'male' ? ['female'] : ['male'],
      location: seedLocation,
      distance: Math.floor(Math.random() * 15) + 2,
      photos: [chosenPic],
      bio: seedBio || `Hey! I'm ${seedName}. I enjoy ${seedInterests.toLowerCase()}. Let's connect!`,
      occupation: seedOccupation || 'Freelancer',
      relationshipGoal: 'Long-term, open to short',
      interests: seedInterests.split(',').map(s => s.trim()).filter(Boolean),
      isVerified: false,
      isPremium: false,
      isOnline: true,
      lastActive: 'Just now'
    };

    onAddUser(newUser);

    // Reset fields
    setSeedName('');
    setSeedAge(25);
    setSeedOccupation('');
    setSeedBio('');
    setSeedInterests('Music, Hiking, Travel');
    setShowSeedForm(false);
  };

  const handleResolveReport = (reportId: string, action: 'dismiss' | 'ban', userId?: string) => {
    setReports(prev => prev.filter(r => r.id !== reportId));
    if (action === 'ban' && userId) {
      const targetUser = users.find(u => u.name === userId || u.id === userId);
      if (targetUser) {
        onToggleBan(targetUser.id);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-50 flex flex-col h-screen text-slate-800 font-sans" id="admin-panel-overlay">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-pink-500/10 flex items-center justify-center text-pink-600 border border-pink-500/10">
            <Sliders className="w-5 h-5" />
          </div>
          <div className="text-left">
            <h1 className="text-lg font-black tracking-tight flex items-center space-x-2">
              <span>Admin Moderation Console</span>
              <span className="text-[10px] bg-emerald-500/10 text-emerald-600 border border-emerald-500/10 px-2 py-0.5 rounded-full font-black uppercase">LIVE</span>
            </h1>
            <p className="text-xs text-slate-500">Control match profiles, subscription tallies, and user reports.</p>
          </div>
        </div>

        <button 
          onClick={onClose}
          className="text-sm font-bold bg-slate-50 hover:bg-slate-100 border border-slate-200 px-4 py-2 rounded-xl transition flex items-center space-x-1 cursor-pointer text-slate-600 hover:text-slate-800"
          id="close-admin-btn"
        >
          <X className="w-4 h-4" />
          <span>Exit Panel</span>
        </button>
      </header>

      {/* Admin Tabs */}
      <div className="bg-white border-b border-slate-200 px-6 flex space-x-4">
        {[
          { id: 'stats', name: 'Overview Stats', icon: Users },
          { id: 'users', name: 'User Directory', icon: ShieldCheck },
          { id: 'reports', name: `Reports & Tickets (${reports.length})`, icon: AlertTriangle }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as 'stats' | 'users' | 'reports')}
              className={`py-3.5 px-2 border-b-2 font-bold text-sm flex items-center space-x-2 transition cursor-pointer ${
                isActive 
                  ? 'border-pink-500 text-pink-600 font-black' 
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.name}</span>
            </button>
          );
        })}
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 max-w-7xl mx-auto w-full">
        {activeTab === 'stats' && (
          <div className="space-y-8 animate-in fade-in duration-200 text-left">
            {/* KPI Cards Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm">
                <div className="flex items-center justify-between text-slate-500">
                  <span className="text-xs font-black uppercase tracking-wider">Total Members</span>
                  <Users className="w-5 h-5 text-pink-500" />
                </div>
                <div className="mt-2 flex items-baseline space-x-2">
                  <span className="text-3xl font-black text-slate-800">{totalUsers}</span>
                  <span className="text-xs text-emerald-600 font-bold">+{activeOnline} online</span>
                </div>
              </div>

              <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm">
                <div className="flex items-center justify-between text-slate-500">
                  <span className="text-xs font-black uppercase tracking-wider">Premium Members</span>
                  <ShieldCheck className="w-5 h-5 text-amber-500" />
                </div>
                <div className="mt-2 flex items-baseline space-x-2">
                  <span className="text-3xl font-black text-slate-800">{premiumUsers}</span>
                  <span className="text-xs text-amber-600 font-bold">
                    {totalUsers > 0 ? Math.round((premiumUsers / totalUsers) * 100) : 0}% ratio
                  </span>
                </div>
              </div>

              <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm">
                <div className="flex items-center justify-between text-slate-500">
                  <span className="text-xs font-black uppercase tracking-wider">Simulated Revenue</span>
                  <DollarSign className="w-5 h-5 text-emerald-500" />
                </div>
                <div className="mt-2 flex items-baseline space-x-1">
                  <span className="text-3xl font-black text-slate-800">${simulatedRevenue.toFixed(2)}</span>
                  <span className="text-[10px] text-slate-400 font-bold">USD</span>
                </div>
              </div>

              <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm">
                <div className="flex items-center justify-between text-slate-500">
                  <span className="text-xs font-black uppercase tracking-wider">Action Items</span>
                  <AlertTriangle className="w-5 h-5 text-rose-500" />
                </div>
                <div className="mt-2 flex items-baseline space-x-2">
                  <span className="text-3xl font-black text-rose-600">{reports.length}</span>
                  <span className="text-xs text-rose-500 font-bold">open reports</span>
                </div>
              </div>
            </div>

            {/* Quick Actions & Seeding Area */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-6 shadow-sm">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-100 pb-5">
                <div>
                  <h3 className="text-lg font-bold text-slate-800 flex items-center space-x-2">
                    <span>Stack Custom Seeding Tool</span>
                    <span className="text-[10px] bg-pink-500/10 text-pink-600 border border-pink-500/10 px-2 py-0.5 rounded-full font-black uppercase">ADVANCED</span>
                  </h3>
                  <p className="text-xs text-slate-500">Inject dynamic new users with specific attributes directly into the live card deck to test algorithms.</p>
                </div>
                {!showSeedForm && (
                  <button
                    onClick={() => setShowSeedForm(true)}
                    className="w-full sm:w-auto font-bold bg-pink-500 text-white hover:bg-pink-600 transition px-5 py-2.5 rounded-xl text-xs flex items-center justify-center space-x-1.5 cursor-pointer shadow-sm"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Create Custom Seed User</span>
                  </button>
                )}
              </div>

              {showSeedForm && (
                <form onSubmit={handleCreateSeedUser} className="space-y-4 max-w-2xl bg-slate-50 p-5 rounded-2xl border border-slate-200">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase tracking-wider text-slate-500">Full Name</label>
                      <input
                        required
                        type="text"
                        placeholder="e.g. Rachel Green"
                        value={seedName}
                        onChange={(e) => setSeedName(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-pink-500"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase tracking-wider text-slate-500">Age</label>
                      <input
                        required
                        type="number"
                        min={18}
                        max={99}
                        value={seedAge}
                        onChange={(e) => setSeedAge(Number(e.target.value))}
                        className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-pink-500 text-center"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase tracking-wider text-slate-500">Gender</label>
                      <select
                        value={seedGender}
                        onChange={(e) => setSeedGender(e.target.value as 'male' | 'female' | 'other')}
                        className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-pink-500"
                      >
                        <option value="female">Female</option>
                        <option value="male">Male</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase tracking-wider text-slate-500">Occupation</label>
                      <input
                        type="text"
                        placeholder="e.g. Product Manager"
                        value={seedOccupation}
                        onChange={(e) => setSeedOccupation(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-pink-500"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase tracking-wider text-slate-500">Location</label>
                      <input
                        type="text"
                        placeholder="e.g. San Francisco, CA"
                        value={seedLocation}
                        onChange={(e) => setSeedLocation(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-pink-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-wider text-slate-500">Interests (Comma-separated)</label>
                    <input
                      type="text"
                      placeholder="e.g. Yoga, Coffee, Writing, Hiking"
                      value={seedInterests}
                      onChange={(e) => setSeedInterests(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-pink-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-wider text-slate-500">Profile Bio</label>
                    <textarea
                      placeholder="Write an attractive biography..."
                      value={seedBio}
                      onChange={(e) => setSeedBio(e.target.value)}
                      rows={2}
                      className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-pink-500 resize-none"
                    />
                  </div>

                  <div className="flex justify-end space-x-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowSeedForm(false)}
                      className="font-bold bg-slate-100 border border-slate-200 text-slate-600 px-4 py-2 rounded-xl text-xs transition hover:bg-slate-200 cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="font-bold bg-gradient-to-r from-pink-500 to-orange-400 text-white px-5 py-2 rounded-xl text-xs transition cursor-pointer shadow-sm hover:opacity-95"
                    >
                      Inject Into Live Swipes
                    </button>
                  </div>
                </form>
              )}

              {/* Analytics Summary */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <h4 className="text-xs font-black uppercase tracking-wider text-slate-500">Platform Safety Compliance</h4>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-slate-800">Profile Verification Ratio</p>
                      <p className="text-slate-500 text-[10px] mt-0.5">Target: &gt;80% for match engagement health</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-black text-emerald-600">
                        {totalUsers > 0 ? Math.round((verifiedUsers / totalUsers) * 100) : 0}%
                      </p>
                      <p className="text-[9px] text-slate-500 font-semibold">Satisfactory</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-xs font-black uppercase tracking-wider text-slate-500">Banning & Moderation Ratio</h4>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-slate-800">Banned Accounts</p>
                      <p className="text-slate-500 text-[10px] mt-0.5">Bad actors currently isolated from system</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-black text-rose-600">{bannedUsers}</p>
                      <p className="text-[9px] text-slate-500 font-semibold">Profiles flagged</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm animate-in fade-in duration-200 text-left">
            <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <h3 className="text-base font-bold text-slate-800">Registered Members Directory</h3>
                <p className="text-xs text-slate-500">Total active profiles and moderators currently in database.</p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-[10px] uppercase text-slate-500 font-black bg-slate-50">
                    <th className="p-4">Profile Info</th>
                    <th className="p-4 text-center">Gender / Age</th>
                    <th className="p-4">Location</th>
                    <th className="p-4 text-center">Status Indicators</th>
                    <th className="p-4 text-right">Moderator Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {users.map((user) => (
                    <tr key={user.id} className={`hover:bg-slate-50/50 transition ${user.isBanned ? 'bg-rose-50/50 opacity-70' : ''}`}>
                      <td className="p-4">
                        <div className="flex items-center space-x-3">
                          <img 
                            src={user.photos[0] || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80'} 
                            alt={user.name} 
                            className="w-10 h-10 rounded-full object-cover border border-slate-200 shrink-0 animate-in fade-in"
                            referrerPolicy="no-referrer"
                          />
                          <div>
                            <span className="font-extrabold text-sm block text-slate-800">{user.name}</span>
                            <span className="text-[10px] text-slate-500 block truncate max-w-xs">{user.occupation || 'No occupation'}</span>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 text-center text-xs font-semibold text-slate-700">
                        <span className="capitalize">{user.gender}</span>, {user.age}
                      </td>
                      <td className="p-4 text-xs text-slate-600">
                        {user.location}
                      </td>
                      <td className="p-4">
                        <div className="flex items-center justify-center space-x-1.5">
                          {user.isVerified && (
                            <span className="text-[9px] font-bold bg-sky-500/10 text-sky-600 border border-sky-500/10 px-2 py-0.5 rounded-full uppercase">Verified</span>
                          )}
                          {user.isPremium && (
                            <span className="text-[9px] font-bold bg-amber-500/10 text-amber-600 border border-amber-500/10 px-2 py-0.5 rounded-full uppercase">Premium</span>
                          )}
                          {user.isBanned && (
                            <span className="text-[9px] font-bold bg-rose-500/10 text-rose-600 border border-rose-500/10 px-2 py-0.5 rounded-full uppercase">Banned</span>
                          )}
                          {!user.isVerified && !user.isPremium && !user.isBanned && (
                            <span className="text-[9px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full uppercase">Standard</span>
                          )}
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center justify-end space-x-2">
                          <button
                            onClick={() => onToggleVerify(user.id)}
                            className={`p-1.5 rounded-lg border transition cursor-pointer ${
                              user.isVerified 
                                ? 'bg-sky-500/10 border-sky-500/10 text-sky-600 hover:bg-sky-500/20' 
                                : 'bg-slate-50 border-slate-200 text-slate-400 hover:text-slate-800'
                            }`}
                            title={user.isVerified ? 'Revoke verification badge' : 'Approve selfie verification'}
                          >
                            <ShieldCheck className="w-4 h-4" />
                          </button>
                          
                          <button
                            onClick={() => onToggleBan(user.id)}
                            className={`p-1.5 rounded-lg border transition cursor-pointer ${
                              user.isBanned 
                                ? 'bg-emerald-500/10 border-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20' 
                                : 'bg-rose-50/50 border-rose-100 text-rose-600 hover:bg-rose-100'
                            }`}
                            title={user.isBanned ? 'Reinstate account' : 'Ban member / Flag profile'}
                          >
                            <Ban className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'reports' && (
          <div className="space-y-4 animate-in fade-in duration-200 text-left">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
              <h3 className="text-base font-bold text-slate-800 mb-2">Member Report & Complaint Queue</h3>
              <p className="text-xs text-slate-500 mb-6">Investigate user complaints, conversation flags, or copyright issues reported by matches.</p>

              {reports.length === 0 ? (
                <div className="text-center py-12 space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
                  <p className="font-bold text-sm text-slate-800">All cleared! No open reports.</p>
                  <p className="text-xs text-slate-500 font-semibold">Compliance score is currently 100%.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {reports.map((report) => (
                    <div key={report.id} className="bg-slate-50 p-5 rounded-2xl border border-slate-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <span className="text-xs font-bold bg-rose-500/10 text-rose-600 border border-rose-500/10 px-2 py-0.5 rounded-full uppercase tracking-wider">Complaint</span>
                          <span className="text-[11px] text-slate-500">{report.time}</span>
                        </div>
                        <p className="text-sm font-bold text-slate-800 pt-1">
                          Reported: <span className="text-rose-600 font-extrabold">{report.reportedUser}</span>
                        </p>
                        <p className="text-xs text-slate-600">
                          Reason: "{report.reason}"
                        </p>
                        <p className="text-[11px] text-slate-500 font-semibold">
                          Filed by: {report.reporter}
                        </p>
                      </div>

                      <div className="flex items-center space-x-2 shrink-0">
                        <button
                          onClick={() => handleResolveReport(report.id, 'dismiss')}
                          className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-white hover:bg-slate-100 border border-slate-200 text-slate-600 transition cursor-pointer"
                        >
                          Dismiss Ticket
                        </button>
                        <button
                          onClick={() => handleResolveReport(report.id, 'ban', report.reportedUser)}
                          className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-rose-500 text-white hover:bg-rose-600 transition flex items-center space-x-1 cursor-pointer"
                        >
                          <Ban className="w-3.5 h-3.5" />
                          <span>Ban reported user</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
