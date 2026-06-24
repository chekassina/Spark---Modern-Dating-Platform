/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { UserProfile, GenderType, GoalType } from '../types';
import { X, Flame, ShieldCheck, Mail, Lock, Phone, Check, ChevronRight, ChevronLeft, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface RegisterModalProps {
  mode: 'login' | 'signup';
  onClose: () => void;
  onSuccess: (user: UserProfile) => void;
}

export default function RegisterModal({ mode: initialMode, onClose, onSuccess }: RegisterModalProps) {
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  const [step, setStep] = useState(1);

  // Sign-in states
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [logoClickCount, setLogoClickCount] = useState(0);

  // Sign-up states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [age, setAge] = useState<number>(25);
  const [gender, setGender] = useState<GenderType>('female');
  const [relationshipGoal, setRelationshipGoal] = useState<GoalType>('Long-term partner');
  const [bio, setBio] = useState('');
  const [location, setLocation] = useState('San Francisco, CA');
  const [selectedInterests, setSelectedInterests] = useState<string[]>(['Coffee', 'Travel']);
  const [isVerified, setIsVerified] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState('https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80');

  const interestsList = [
    'Coffee', 'Travel', 'Art', 'Fitness', 'Music', 'Photography', 'Books', 
    'Cooking', 'Dogs', 'Cats', 'Yoga', 'Marvel', 'Hiking', 'Rock Climbing', 
    'Baking', 'Vinyl', 'Boba', 'Design', 'Wine', 'Gardening'
  ];

  const handleInterestToggle = (interest: string) => {
    setSelectedInterests(prev => 
      prev.includes(interest)
        ? prev.filter(item => item !== interest)
        : [...prev, interest]
    );
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail.trim() || !loginPass.trim()) return;

    const isAdminUser = loginEmail.toLowerCase().includes('admin') || loginEmail.toLowerCase() === 'admin@spark.com';

    // Construct a logged-in user with their profile info
    const simulatedUser: UserProfile = {
      id: 'current_user',
      name: isAdminUser ? 'Admin' : loginEmail.split('@')[0],
      age: isAdminUser ? 32 : 27,
      gender: 'female',
      lookingFor: ['male', 'female'],
      location: 'San Francisco, CA',
      distance: 0,
      photos: isAdminUser 
        ? ['https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80']
        : ['https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80'],
      bio: isAdminUser 
        ? 'System Administrator. Access level: All Moderation Privileges.'
        : 'Digital nomad, writer, and tea lover. Excited to meet some real people!',
      occupation: isAdminUser ? 'Platform Administrator' : 'Creative Writer',
      relationshipGoal: 'Still figuring it out',
      interests: isAdminUser ? ['Design', 'Science', 'Wine'] : ['Books', 'Tea', 'Travel', 'Art'],
      isVerified: true,
      isPremium: isAdminUser ? true : false,
      isAdmin: isAdminUser,
      isOnline: true,
      lastActive: 'Just now'
    };

    onSuccess(simulatedUser);
  };

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const isAdminUser = email.toLowerCase().includes('admin') || email.toLowerCase() === 'admin@spark.com';

    const newUser: UserProfile = {
      id: 'current_user',
      name: fullName || 'New Spark User',
      age: Number(age) || 24,
      gender: gender,
      lookingFor: gender === 'male' ? ['female'] : ['male'],
      location: location || 'San Francisco, CA',
      distance: 0,
      photos: [avatarUrl],
      bio: bio || "Hey there! I just joined Spark to meet genuine people. Let's chat and explore some passions together!",
      occupation: 'Independent Professional',
      relationshipGoal: relationshipGoal,
      interests: selectedInterests.length > 0 ? selectedInterests : ['Coffee', 'Travel'],
      isVerified: isVerified,
      isPremium: isAdminUser ? true : false,
      isAdmin: isAdminUser,
      isOnline: true,
      lastActive: 'Just now'
    };

    onSuccess(newUser);
  };

  const avatarsMock = [
    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80'
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm overflow-y-auto" id="register-modal-overlay">
      
      <div className="relative w-full max-w-md bg-white border border-slate-100 rounded-[32px] overflow-hidden shadow-2xl p-6 md:p-8 space-y-6 text-slate-800">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1.5 bg-slate-50 hover:bg-slate-100 rounded-full transition cursor-pointer"
          id="close-auth-btn"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Brand Banner */}
        <div className="flex flex-col items-center justify-center space-y-1.5 pt-2">
          <div 
            onClick={() => setLogoClickCount(prev => prev + 1)}
            className="w-12 h-12 rounded-2xl bg-pink-50 flex items-center justify-center text-pink-500 border border-pink-100 shadow-lg shadow-pink-500/5 cursor-pointer select-none active:scale-95 transition"
          >
            <Flame className="w-7 h-7 fill-pink-500" />
          </div>
          <h3 className="text-xl font-black text-slate-800 tracking-tight">
            {mode === 'login' ? 'Welcome Back to Spark' : 'Create Your Spark'}
          </h3>
          <p className="text-xs text-slate-500">
            {mode === 'login' ? 'Meet verified singles around you.' : `Step ${step} of 4: Setup your profile`}
          </p>
        </div>

        {/* LOGIN VIEW */}
        {mode === 'login' && (
          <form onSubmit={handleLoginSubmit} className="space-y-4 text-left">
            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase tracking-wider text-slate-500">Email Address</label>
              <div className="relative">
                <Mail className="w-4.5 h-4.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  required
                  type="email"
                  placeholder="name@domain.com"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-3.5 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-pink-500 focus:bg-white transition"
                  id="login-email"
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <label className="text-[10px] font-black uppercase tracking-wider text-slate-500">Password</label>
                <a href="#" className="text-[10px] text-pink-500 hover:underline">Forgot password?</a>
              </div>
              <div className="relative">
                <Lock className="w-4.5 h-4.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  required
                  type="password"
                  placeholder="••••••••"
                  value={loginPass}
                  onChange={(e) => setLoginPass(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-3.5 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-pink-500 focus:bg-white transition"
                  id="login-password"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-pink-500 to-orange-400 text-white font-extrabold text-xs py-3.5 rounded-full transition shadow-lg shadow-pink-500/20 uppercase tracking-wider cursor-pointer"
              id="submit-login-btn"
            >
              Sign In to Account
            </button>

            {logoClickCount >= 5 && (
              <>
                <div className="relative flex py-1 items-center">
                  <div className="flex-grow border-t border-slate-100"></div>
                  <span className="flex-shrink mx-3 text-[9px] text-slate-400 uppercase tracking-wider font-extrabold">Testing Admin Role?</span>
                  <div className="flex-grow border-t border-slate-100"></div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setLoginEmail('admin@spark.com');
                    setLoginPass('admin123');
                    const adminUser: UserProfile = {
                      id: 'current_user_admin',
                      name: 'Admin Moderator',
                      age: 32,
                      gender: 'female',
                      lookingFor: ['male', 'female'],
                      location: 'San Francisco, CA',
                      distance: 0,
                      photos: ['https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80'],
                      bio: 'System Administrator. Access level: All Moderation Privileges.',
                      occupation: 'Platform Administrator',
                      relationshipGoal: 'Still figuring it out',
                      interests: ['Design', 'Science', 'Wine'],
                      isVerified: true,
                      isPremium: true,
                      isAdmin: true,
                      isOnline: true,
                      lastActive: 'Just now'
                    };
                    onSuccess(adminUser);
                  }}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs py-3 rounded-full transition flex items-center justify-center space-x-1.5 uppercase tracking-wider cursor-pointer border border-slate-800 shadow-md"
                  id="admin-quick-login-btn"
                >
                  <Award className="w-4 h-4 text-amber-400 fill-amber-400/20" />
                  <span>Log in as Administrator</span>
                </button>
              </>
            )}

            {/* Social credentials */}
            <div className="space-y-3.5 pt-4 border-t border-slate-100">
              <p className="text-[10px] text-center uppercase tracking-wider text-slate-400 font-bold">Or log in with</p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setLoginEmail('alex@gmail.com');
                    setLoginPass('password123');
                    alert('Simulated Google Authentication completed successfully!');
                  }}
                  className="bg-slate-50 border border-slate-200 rounded-xl py-2.5 hover:bg-slate-100 transition text-xs font-bold flex items-center justify-center space-x-1.5 text-slate-700 cursor-pointer"
                >
                  <span>Google</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLoginEmail('sarah@facebook.com');
                    setLoginPass('password123');
                    alert('Simulated Facebook Authentication completed successfully!');
                  }}
                  className="bg-slate-50 border border-slate-200 rounded-xl py-2.5 hover:bg-slate-100 transition text-xs font-bold flex items-center justify-center space-x-1.5 text-slate-700 cursor-pointer"
                >
                  <span>Facebook</span>
                </button>
              </div>
            </div>

            <p className="text-center text-[11px] text-slate-500">
              New to Spark?{' '}
              <button
                type="button"
                onClick={() => {
                  setMode('signup');
                  setStep(1);
                }}
                className="font-bold text-pink-500 hover:underline cursor-pointer"
              >
                Create Account
              </button>
            </p>
          </form>
        )}

        {/* SIGNUP VIEW */}
        {mode === 'signup' && (
          <div className="space-y-4 text-left">
            
            {/* STEP 1: AUTH & EMAIL */}
            {step === 1 && (
              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-500">Email Address</label>
                  <input
                    required
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-pink-500 focus:bg-white transition"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-500">Password</label>
                  <input
                    required
                    type="password"
                    placeholder="Create secure password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-pink-500 focus:bg-white transition"
                  />
                </div>

                <button
                  onClick={() => step < 4 && setStep(2)}
                  disabled={!email || !password}
                  className="w-full bg-gradient-to-r from-pink-500 to-orange-400 text-white font-bold text-xs py-3 rounded-full transition flex items-center justify-center space-x-1 uppercase tracking-wider disabled:opacity-40 cursor-pointer"
                  id="signup-step1-next"
                >
                  <span>Next Step</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* STEP 2: PROFILE DETAILS */}
            {step === 2 && (
              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-500">Full Name</label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. Jane Doe"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-pink-500 focus:bg-white transition"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-wider text-slate-500">Age</label>
                    <input
                      required
                      type="number"
                      min={18}
                      max={99}
                      value={age}
                      onChange={(e) => setAge(Number(e.target.value))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-pink-500 focus:bg-white transition text-center font-bold"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-wider text-slate-500">Gender</label>
                    <select
                      value={gender}
                      onChange={(e) => setGender(e.target.value as GenderType)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-pink-500 focus:bg-white transition"
                    >
                      <option value="female">Female</option>
                      <option value="male">Male</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-500">Location (City, State)</label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. San Francisco, CA"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-pink-500 focus:bg-white transition"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-500">Relationship Goal</label>
                  <select
                    value={relationshipGoal}
                    onChange={(e) => setRelationshipGoal(e.target.value as GoalType)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-pink-500 focus:bg-white transition"
                  >
                    <option value="Long-term partner">Long-term partner</option>
                    <option value="Long-term, open to short">Long-term, open to short</option>
                    <option value="Short-term, open to long">Short-term, open to long</option>
                    <option value="Short-term fun">Short-term fun</option>
                    <option value="New friends">New friends</option>
                    <option value="Still figuring it out">Still figuring it out</option>
                  </select>
                </div>

                <div className="flex space-x-2 pt-2">
                  <button
                    onClick={() => setStep(1)}
                    className="font-bold bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-full text-xs text-slate-600 transition hover:bg-slate-100 flex items-center space-x-1 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                  <button
                    onClick={() => setStep(3)}
                    disabled={!fullName || !location}
                    className="flex-1 bg-gradient-to-r from-pink-500 to-orange-400 text-white font-bold text-xs py-2.5 rounded-full transition flex items-center justify-center space-x-1 uppercase tracking-wider disabled:opacity-40 cursor-pointer"
                  >
                    <span>Next Step</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: BIO & PASSIONS */}
            {step === 3 && (
              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-500">Biography / About You</label>
                  <textarea
                    required
                    placeholder="Describe your perfect day or hobbies so matches know you..."
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    rows={3}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-800 focus:outline-none focus:border-pink-500 focus:bg-white transition resize-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-500">Choose Passions (Multi-select)</label>
                  <div className="flex flex-wrap gap-1 max-h-[120px] overflow-y-auto p-1 bg-slate-50 border border-slate-200 rounded-xl">
                    {interestsList.map((interest) => {
                      const isSelected = selectedInterests.includes(interest);
                      return (
                        <button
                          key={interest}
                          type="button"
                          onClick={() => handleInterestToggle(interest)}
                          className={`px-2.5 py-1 rounded-full text-[10px] font-bold transition border cursor-pointer ${
                            isSelected 
                              ? 'bg-pink-50 border-pink-400 text-pink-600 font-extrabold' 
                              : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                          }`}
                        >
                          {interest}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex space-x-2 pt-2">
                  <button
                    onClick={() => setStep(2)}
                    className="font-bold bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-full text-xs text-slate-600 transition hover:bg-slate-100 flex items-center space-x-1 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                  <button
                    onClick={() => setStep(4)}
                    disabled={!bio || selectedInterests.length === 0}
                    className="flex-1 bg-gradient-to-r from-pink-500 to-orange-400 text-white font-bold text-xs py-2.5 rounded-full transition flex items-center justify-center space-x-1 uppercase tracking-wider disabled:opacity-40 cursor-pointer"
                  >
                    <span>Final Step</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4: PICTURES & VERIFICATION */}
            {step === 4 && (
              <div className="space-y-4">
                {/* Photo Select Mock */}
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-500">Choose Profile Picture</label>
                  <div className="grid grid-cols-5 gap-2">
                    {avatarsMock.map((pic, idx) => {
                      const isSelected = avatarUrl === pic;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setAvatarUrl(pic)}
                          className={`relative aspect-square overflow-hidden rounded-xl border-2 transition cursor-pointer ${
                            isSelected ? 'border-pink-500 scale-105' : 'border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <img 
                            src={pic} 
                            alt={`Preset avatar ${idx}`} 
                            className="w-full h-full object-cover" 
                          />
                          {isSelected && (
                            <span className="absolute bottom-1 right-1 w-4 h-4 bg-pink-500 rounded-full flex items-center justify-center text-[8px] font-black text-white">
                              ✓
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Selfie Verification check */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3 text-center">
                  <div className="inline-flex items-center space-x-1.5 bg-sky-50 border border-sky-100 px-3 py-1 rounded-full text-xs font-bold text-sky-600 uppercase tracking-wider">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Get Selfie Verified</span>
                  </div>
                  <p className="text-[11px] text-slate-500 leading-normal">
                    Turn on photo verification. Our AI will guide you to complete a brief facial pose scan to earn the coveted <strong>blue verified checkmark</strong>.
                  </p>
                  
                  <button
                    type="button"
                    onClick={() => {
                      setIsVerified(true);
                      alert('Selfie verification photo approved! Enjoy your blue verify badge.');
                    }}
                    className={`w-full font-bold py-2.5 rounded-xl text-xs transition border flex items-center justify-center space-x-1.5 cursor-pointer ${
                      isVerified 
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-600' 
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {isVerified ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Selfie Approved & Verified!</span>
                      </>
                    ) : (
                      <span>Start Instant Scan</span>
                    )}
                  </button>
                </div>

                <div className="flex space-x-2 pt-2">
                  <button
                    onClick={() => setStep(3)}
                    className="font-bold bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-full text-xs text-slate-600 transition hover:bg-slate-100 flex items-center space-x-1 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                  <button
                    onClick={handleSignupSubmit}
                    className="flex-1 bg-gradient-to-r from-pink-500 to-orange-400 text-white font-extrabold text-xs py-2.5 rounded-full transition shadow-lg shadow-pink-500/20 uppercase tracking-wider cursor-pointer"
                    id="submit-signup-btn"
                  >
                    Complete Profile
                  </button>
                </div>
              </div>
            )}

            <p className="text-center text-[11px] text-slate-500 pt-3">
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => setMode('login')}
                className="font-bold text-pink-500 hover:underline cursor-pointer"
              >
                Sign In
              </button>
            </p>
          </div>
        )}

      </div>
    </div>
  );
}
