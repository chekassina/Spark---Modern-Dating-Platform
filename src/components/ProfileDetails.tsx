/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { UserProfile } from '../types';
import { X, MapPin, Briefcase, Heart, Award, ShieldAlert, Sparkles, AlertOctagon, Check, UserMinus } from 'lucide-react';

interface ProfileDetailsProps {
  user: UserProfile;
  onClose: () => void;
  onSwipeRight?: (userId: string) => void;
  onSwipeLeft?: (userId: string) => void;
  onBlockUser?: (userId: string) => void;
}

export default function ProfileDetails({
  user,
  onClose,
  onSwipeRight,
  onSwipeLeft,
  onBlockUser
}: ProfileDetailsProps) {
  const [showReportForm, setShowReportForm] = useState(false);
  const [reportReason, setReportReason] = useState('');
  const [reportSuccess, setReportSuccess] = useState(false);

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportReason.trim()) return;

    // Simulate sending report
    setReportSuccess(true);
    setTimeout(() => {
      setShowReportForm(false);
      setReportSuccess(false);
      setReportReason('');
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm overflow-y-auto" id={`profile-details-${user.id}`}>
      <div className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-[32px] overflow-hidden shadow-2xl my-8 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Top Header / Photo Panel */}
        <div className="relative aspect-[16/9] bg-slate-50">
          <img 
            src={user.photos[0]} 
            alt={user.name} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
          
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white/80 hover:bg-white text-slate-800 shadow-md backdrop-blur-sm p-2 rounded-full transition cursor-pointer"
            title="Close profile details"
            id="close-details-btn"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Details Core Content */}
        <div className="p-6 md:p-8 space-y-6 max-h-[60vh] overflow-y-auto text-left">
          
          {/* Headline */}
          <div className="flex flex-wrap justify-between items-start gap-4">
            <div>
              <h3 className="text-2xl md:text-3xl font-black text-slate-800 flex items-center space-x-2">
                <span>{user.name}, {user.age}</span>
                {user.isVerified && (
                  <span className="text-sky-600 text-[10px] bg-sky-500/10 border border-sky-500/10 px-2 py-0.5 rounded-full font-black uppercase tracking-wider flex items-center space-x-1 shrink-0">
                    <span>Verified</span>
                  </span>
                )}
              </h3>
              <p className="text-sm text-pink-600 font-extrabold flex items-center space-x-1.5 mt-1.5">
                <MapPin className="w-4 h-4" />
                <span>{user.location} • {user.distance} miles away</span>
              </p>
            </div>

            {/* Quick Actions (Swipe triggers inside details) */}
            {(onSwipeRight || onSwipeLeft) && (
              <div className="flex items-center space-x-2">
                {onSwipeLeft && (
                  <button
                    onClick={() => {
                      onSwipeLeft(user.id);
                      onClose();
                    }}
                    className="p-3 bg-slate-50 hover:bg-rose-50 hover:text-rose-500 border border-slate-200 hover:border-rose-200 rounded-2xl transition cursor-pointer"
                    title="Pass profile"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
                {onSwipeRight && (
                  <button
                    onClick={() => {
                      onSwipeRight(user.id);
                      onClose();
                    }}
                    className="p-3 bg-gradient-to-r from-pink-500 to-orange-400 text-white rounded-2xl hover:opacity-90 transition shadow-lg shadow-pink-500/10 cursor-pointer"
                    title="Like profile"
                  >
                    <Heart className="w-5 h-5 fill-white/10" />
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Hobbies / Interests */}
          <div className="space-y-2">
            <h4 className="text-xs font-black uppercase text-slate-500 tracking-wider">Passions & Interests</h4>
            <div className="flex flex-wrap gap-1.5">
              {user.interests.map((interest, idx) => (
                <span 
                  key={idx} 
                  className="text-xs font-semibold bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-full text-slate-600"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>

          {/* About Bio Section */}
          <div className="space-y-2 text-left">
            <h4 className="text-xs font-black uppercase text-slate-500 tracking-wider">About Me</h4>
            <div className="bg-slate-50 border border-slate-200 p-4 rounded-2xl">
              <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line italic">
                "{user.bio}"
              </p>
            </div>
          </div>

          {/* Professional / Relationship goals */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-slate-50 border border-slate-200 p-4 rounded-2xl space-y-1">
              <div className="flex items-center space-x-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
                <Briefcase className="w-4 h-4 text-pink-500" />
                <span>Occupation</span>
              </div>
              <p className="text-sm font-semibold text-slate-800">{user.occupation}</p>
            </div>

            <div className="bg-slate-50 border border-slate-200 p-4 rounded-2xl space-y-1">
              <div className="flex items-center space-x-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
                <Award className="w-4 h-4 text-pink-500" />
                <span>Relationship Goal</span>
              </div>
              <p className="text-sm font-extrabold text-slate-800">{user.relationshipGoal}</p>
            </div>
          </div>

          {/* Public Photo Gallery Grid */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase text-slate-500 tracking-wider">Photo Gallery</h4>
            <div className="grid grid-cols-2 gap-3">
              {user.photos.map((pic, idx) => (
                <div key={idx} className="relative aspect-square overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
                  <img 
                    src={pic} 
                    alt={`${user.name} gallery ${idx}`} 
                    className="w-full h-full object-cover hover:scale-105 transition duration-300"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Safety & Moderate Actions */}
          <div className="border-t border-slate-200 pt-6 space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="text-left">
                <h5 className="text-xs font-bold text-slate-800">Dating Safety Controls</h5>
                <p className="text-[10px] text-slate-500">Block inappropriate profiles or report offensive material.</p>
              </div>

              {!showReportForm ? (
                <div className="flex space-x-2 w-full sm:w-auto">
                  {onBlockUser && (
                    <button
                      onClick={() => {
                        if (confirm(`Are you sure you want to block ${user.name}? You will not see their profile anymore.`)) {
                          onBlockUser(user.id);
                          onClose();
                        }
                      }}
                      className="flex-1 sm:flex-initial text-xs font-bold bg-slate-50 hover:bg-rose-50 hover:text-rose-500 border border-slate-200 px-4 py-2 rounded-xl transition flex items-center justify-center space-x-1.5 cursor-pointer"
                    >
                      <UserMinus className="w-3.5 h-3.5" />
                      <span>Block</span>
                    </button>
                  )}
                  <button
                    onClick={() => setShowReportForm(true)}
                    className="flex-1 sm:flex-initial text-xs font-bold bg-rose-50 hover:bg-rose-600 border border-rose-200 text-rose-600 hover:text-white px-4 py-2 rounded-xl transition flex items-center justify-center space-x-1.5 cursor-pointer"
                    id="trigger-report-btn"
                  >
                    <ShieldAlert className="w-3.5 h-3.5" />
                    <span>Report Profile</span>
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowReportForm(false)}
                  className="text-xs text-slate-500 hover:text-slate-800 cursor-pointer"
                >
                  Cancel Report
                </button>
              )}
            </div>

            {/* Simulated Abuse report form */}
            {showReportForm && (
              <form onSubmit={handleReportSubmit} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
                {reportSuccess ? (
                  <div className="text-center py-4 text-emerald-600 font-bold text-xs flex items-center justify-center space-x-1.5">
                    <Check className="w-4 h-4" />
                    <span>Report submitted. Our moderation team will investigate.</span>
                  </div>
                ) : (
                  <>
                    <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block text-left">
                      Describe the Violation
                    </label>
                    <textarea
                      required
                      placeholder="e.g., Catfishing, spam advertising, inappropriate photos or behavior..."
                      value={reportReason}
                      onChange={(e) => setReportReason(e.target.value)}
                      rows={2}
                      className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-800 focus:outline-none focus:border-pink-500 resize-none"
                    />
                    <button
                      type="submit"
                      className="w-full font-bold bg-rose-500 text-white hover:bg-rose-600 px-4 py-2 rounded-xl text-xs transition cursor-pointer"
                      id="submit-report-btn"
                    >
                      Submit Flag
                    </button>
                  </>
                )}
              </form>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
