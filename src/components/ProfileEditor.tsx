/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { UserProfile, GoalType, GenderType } from '../types';
import { X, ShieldCheck, Star, Save, Camera, Plus, Trash2, Check } from 'lucide-react';

interface ProfileEditorProps {
  currentUser: UserProfile;
  onSave: (updated: UserProfile) => void;
  onClose: () => void;
}

export default function ProfileEditor({ currentUser, onSave, onClose }: ProfileEditorProps) {
  const [name, setName] = useState(currentUser.name);
  const [age, setAge] = useState(currentUser.age);
  const [bio, setBio] = useState(currentUser.bio);
  const [occupation, setOccupation] = useState(currentUser.occupation);
  const [location, setLocation] = useState(currentUser.location);
  const [relationshipGoal, setRelationshipGoal] = useState<GoalType>(currentUser.relationshipGoal);
  const [gender, setGender] = useState<GenderType>(currentUser.gender);
  const [photos, setPhotos] = useState<string[]>(currentUser.photos);
  const [isVerified, setIsVerified] = useState(currentUser.isVerified);
  const [isPremium, setIsPremium] = useState(currentUser.isPremium);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    const updatedUser: UserProfile = {
      ...currentUser,
      name,
      age: Number(age),
      bio,
      occupation,
      location,
      relationshipGoal,
      gender,
      photos,
      isVerified,
      isPremium
    };

    onSave(updatedUser);
    onClose();
  };

  const handleAddPhoto = () => {
    const randomPortraits = [
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80'
    ];
    const newPic = randomPortraits[Math.floor(Math.random() * randomPortraits.length)];
    if (!photos.includes(newPic)) {
      setPhotos([...photos, newPic]);
    }
  };

  const handleDeletePhoto = (idxToRemove: number) => {
    if (photos.length <= 1) {
      alert("You must keep at least one profile photo.");
      return;
    }
    setPhotos(prev => prev.filter((_, i) => i !== idxToRemove));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm overflow-y-auto" id="profile-editor-overlay">
      
      <div className="relative w-full max-w-lg bg-white border border-slate-100 rounded-[32px] overflow-hidden shadow-2xl p-6 md:p-8 space-y-6 text-slate-800">
        
        {/* Close */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1.5 bg-slate-50 hover:bg-slate-100 rounded-full transition cursor-pointer"
          id="close-profile-editor-btn"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-left border-b border-slate-100 pb-4">
          <h3 className="text-xl font-black text-slate-800 flex items-center space-x-1.5">
            <span>Customize Dating Profile</span>
            {isVerified && <ShieldCheck className="w-5 h-5 text-sky-500" />}
          </h3>
          <p className="text-xs text-slate-500 mt-1">Fine-tune how you are presented in local match queues.</p>
        </div>

        <form onSubmit={handleSave} className="space-y-4 text-left max-h-[60vh] overflow-y-auto pr-1">
          
          {/* Photo collection */}
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-wider text-slate-500">Photos Gallery</label>
            <div className="grid grid-cols-4 gap-2">
              {photos.map((photo, idx) => (
                <div key={idx} className="relative aspect-square overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                  <img src={photo} alt={`User profile pic ${idx}`} className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => handleDeletePhoto(idx)}
                    className="absolute top-1 right-1 p-1 bg-pink-500 hover:bg-pink-600 text-white rounded-md transition cursor-pointer"
                    title="Delete image"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={handleAddPhoto}
                className="aspect-square bg-slate-50 border border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center text-slate-500 hover:border-pink-500/50 hover:text-pink-500 transition cursor-pointer"
              >
                <Plus className="w-5 h-5" />
                <span className="text-[9px] mt-1 font-bold">Add Photo</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase tracking-wider text-slate-500">Full Name</label>
              <input
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-pink-500 focus:bg-white"
              />
            </div>
            
            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase tracking-wider text-slate-500">Age</label>
              <input
                required
                type="number"
                min={18}
                max={99}
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-pink-500 focus:bg-white text-center font-bold"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase tracking-wider text-slate-500">Occupation</label>
              <input
                required
                type="text"
                value={occupation}
                onChange={(e) => setOccupation(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-pink-500 focus:bg-white"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase tracking-wider text-slate-500">Location</label>
              <input
                required
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-pink-500 focus:bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase tracking-wider text-slate-500">Gender</label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value as GenderType)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-pink-500 focus:bg-white"
              >
                <option value="female">Female</option>
                <option value="male">Male</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase tracking-wider text-slate-500">Relationship Goal</label>
              <select
                value={relationshipGoal}
                onChange={(e) => setRelationshipGoal(e.target.value as GoalType)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-pink-500 focus:bg-white"
              >
                <option value="Long-term partner">Long-term partner</option>
                <option value="Long-term, open to short">Long-term, open to short</option>
                <option value="Short-term, open to long">Short-term, open to long</option>
                <option value="Short-term fun">Short-term fun</option>
                <option value="New friends">New friends</option>
                <option value="Still figuring it out">Still figuring it out</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black uppercase tracking-wider text-slate-500">Profile Biography</label>
            <textarea
              required
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={3}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-pink-500 focus:bg-white resize-none"
            />
          </div>

          {/* Quick Sandbox Status Toggles */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3.5">
            <h4 className="text-[10px] font-black uppercase tracking-wider text-slate-500">Sandbox Developer Status</h4>
            
            <div className="flex items-center justify-between">
              <div className="text-left">
                <span className="text-xs font-bold text-slate-800 block">Verified Checkmark</span>
                <span className="text-[10px] text-slate-500 block">Apply a mock selfie-verified blue check</span>
              </div>
              <button
                type="button"
                onClick={() => setIsVerified(!isVerified)}
                className={`w-9 h-5 rounded-full p-0.5 transition duration-200 focus:outline-none cursor-pointer ${
                  isVerified ? 'bg-sky-500' : 'bg-slate-200'
                }`}
              >
                <div className={`w-4 h-4 rounded-full bg-white transition duration-200 ${
                  isVerified ? 'translate-x-4' : 'translate-x-0'
                }`} />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div className="text-left">
                <span className="text-xs font-bold text-slate-800 block">Premium Badge</span>
                <span className="text-[10px] text-slate-500 block">Bypass message limits and enable golden star</span>
              </div>
              <button
                type="button"
                onClick={() => setIsPremium(!isPremium)}
                className={`w-9 h-5 rounded-full p-0.5 transition duration-200 focus:outline-none cursor-pointer ${
                  isPremium ? 'bg-amber-500' : 'bg-slate-200'
                }`}
              >
                <div className={`w-4 h-4 rounded-full bg-white transition duration-200 ${
                  isPremium ? 'translate-x-4' : 'translate-x-0'
                }`} />
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-pink-500 to-orange-400 text-white font-extrabold text-xs py-3.5 rounded-full shadow-lg shadow-pink-500/20 transition uppercase tracking-wider flex items-center justify-center space-x-1.5 cursor-pointer"
            id="save-profile-editor-btn"
          >
            <Save className="w-4 h-4" />
            <span>Save Profile Changes</span>
          </button>
        </form>

      </div>
    </div>
  );
}
