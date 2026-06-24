/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { UserProfile } from '../types';
import { X, Heart, Star, RotateCcw, Zap, ShieldCheck, ChevronRight, ChevronLeft, Info, MapPin, Briefcase, Award } from 'lucide-react';
import { motion, useMotionValue, useTransform, useAnimation } from 'motion/react';

interface SwipeCardProps {
  user: UserProfile;
  onSwipeLeft: (userId: string) => void;
  onSwipeRight: (userId: string) => void;
  onSuperLike: (userId: string) => void;
  onRewind: () => void;
  onOpenBoost: () => void;
  canRewind: boolean;
  onOpenDetails: (user: UserProfile) => void;
}

export default function SwipeCard({
  user,
  onSwipeLeft,
  onSwipeRight,
  onSuperLike,
  onRewind,
  onOpenBoost,
  canRewind,
  onOpenDetails
}: SwipeCardProps) {
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);

  // Motion values for swipe gesture
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const controls = useAnimation();

  // Calculate rotation and opacity overlays based on drag x offset
  const rotate = useTransform(x, [-200, 200], [-15, 15]);
  const opacity = useTransform(x, [-150, 0, 150], [0.5, 1, 0.5]);
  
  // Custom badges during drag
  const likeOpacity = useTransform(x, [0, 100], [0, 1]);
  const nopeOpacity = useTransform(x, [-100, 0], [1, 0]);

  const handleDragEnd = async (event: any, info: any) => {
    const threshold = 140;
    if (info.offset.x > threshold) {
      // Swipe Right (Like)
      await controls.start({ x: 500, opacity: 0, transition: { duration: 0.2 } });
      onSwipeRight(user.id);
      resetCard();
    } else if (info.offset.x < -threshold) {
      // Swipe Left (Nope)
      await controls.start({ x: -500, opacity: 0, transition: { duration: 0.2 } });
      onSwipeLeft(user.id);
      resetCard();
    } else if (info.offset.y < -threshold) {
      // Swipe Up (Super Like)
      await controls.start({ y: -500, opacity: 0, transition: { duration: 0.2 } });
      onSuperLike(user.id);
      resetCard();
    } else {
      // Return to center
      controls.start({ x: 0, y: 0, transition: { type: 'spring', stiffness: 300, damping: 20 } });
    }
  };

  const resetCard = () => {
    x.set(0);
    y.set(0);
    setActivePhotoIdx(0);
    controls.set({ x: 0, y: 0, opacity: 1 });
  };

  const triggerButtonSwipe = async (direction: 'left' | 'right' | 'super') => {
    if (direction === 'left') {
      await controls.start({ x: -500, rotate: -20, opacity: 0, transition: { duration: 0.25 } });
      onSwipeLeft(user.id);
    } else if (direction === 'right') {
      await controls.start({ x: 500, rotate: 20, opacity: 0, transition: { duration: 0.25 } });
      onSwipeRight(user.id);
    } else {
      await controls.start({ y: -500, opacity: 0, transition: { duration: 0.25 } });
      onSuperLike(user.id);
    }
    resetCard();
  };

  const handlePhotoNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIdx < user.photos.length - 1) {
      setActivePhotoIdx(prev => prev + 1);
    }
  };

  const handlePhotoPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIdx > 0) {
      setActivePhotoIdx(prev => prev - 1);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-sm mx-auto select-none px-4" id={`swipe-deck-${user.id}`}>
      
      {/* Swipeable Card Deck Wrapper */}
      <div className="relative w-full aspect-[2/3] max-h-[520px] bg-slate-900 rounded-[32px] overflow-hidden shadow-2xl border border-white/5 cursor-grab active:cursor-grabbing">
        
        <motion.div
          drag
          dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
          style={{ x, y, rotate, opacity }}
          animate={controls}
          onDragEnd={handleDragEnd}
          className="w-full h-full relative z-10"
        >
          {/* Card Images Carousel */}
          <div className="absolute inset-0 bg-slate-950">
            <img 
              src={user.photos[activePhotoIdx]} 
              alt={user.name} 
              className="w-full h-full object-cover pointer-events-none"
              referrerPolicy="no-referrer"
            />
            
            {/* Dark Gradient Overlay for optimal legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
          </div>

          {/* Swipe UI Indicators (Like/Nope badges appearing on drag) */}
          <motion.div 
            style={{ opacity: likeOpacity }} 
            className="absolute top-8 left-8 -rotate-12 border-4 border-emerald-400 text-emerald-400 text-2xl font-black px-4 py-1.5 rounded-xl uppercase tracking-widest z-20 pointer-events-none"
          >
            LIKE
          </motion.div>
          <motion.div 
            style={{ opacity: nopeOpacity }} 
            className="absolute top-8 right-8 rotate-12 border-4 border-rose-500 text-rose-500 text-2xl font-black px-4 py-1.5 rounded-xl uppercase tracking-widest z-20 pointer-events-none"
          >
            NOPE
          </motion.div>

          {/* Image Navigation Area Buttons */}
          <div className="absolute top-3 left-0 right-0 px-3 flex space-x-1.5 z-20">
            {user.photos.map((_, i) => (
              <div 
                key={i} 
                className={`h-1 flex-1 rounded-full transition-all ${
                  i === activePhotoIdx ? 'bg-white' : 'bg-white/40'
                }`}
              />
            ))}
          </div>

          <div className="absolute inset-x-0 top-1/3 bottom-1/4 flex justify-between px-2 z-10 items-center">
            <button
              onClick={handlePhotoPrev}
              disabled={activePhotoIdx === 0}
              className={`p-1.5 rounded-full bg-slate-950/40 text-white backdrop-blur-sm transition ${
                activePhotoIdx === 0 ? 'opacity-0 pointer-events-none' : 'hover:bg-slate-950/60'
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handlePhotoNext}
              disabled={activePhotoIdx === user.photos.length - 1}
              className={`p-1.5 rounded-full bg-slate-950/40 text-white backdrop-blur-sm transition ${
                activePhotoIdx === user.photos.length - 1 ? 'opacity-0 pointer-events-none' : 'hover:bg-slate-950/60'
              }`}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Content Overlays details info */}
          <div className="absolute bottom-0 inset-x-0 p-6 flex flex-col justify-end text-left space-y-3 z-20 pointer-events-auto">
            <div className="flex items-center space-x-2">
              <h2 className="text-2xl md:text-3xl font-black text-white leading-none">
                {user.name}, {user.age}
              </h2>
              {user.isVerified && (
                <ShieldCheck className="w-6 h-6 text-sky-400 fill-sky-400/10 shrink-0" title="Selfie Verified User" />
              )}
            </div>

            {/* Quick stats tags */}
            <div className="flex flex-wrap gap-2 text-slate-300">
              <span className="inline-flex items-center space-x-1 text-xs bg-slate-950/60 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/5 font-semibold">
                <MapPin className="w-3 h-3 text-rose-500" />
                <span>{user.distance} miles away</span>
              </span>
              <span className="inline-flex items-center space-x-1 text-xs bg-slate-950/60 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/5 font-semibold">
                <Briefcase className="w-3 h-3 text-rose-500" />
                <span className="truncate max-w-[110px]">{user.occupation}</span>
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed line-clamp-2 italic">
              "{user.bio}"
            </p>

            {/* Expand / Details Toggle Button */}
            <button
              onClick={() => onOpenDetails(user)}
              className="mt-2 text-xs font-black text-pink-400 hover:text-pink-300 flex items-center space-x-1 transition self-start p-1 -ml-1 bg-white/10 rounded-lg px-2.5 cursor-pointer"
              id="expand-profile-btn"
            >
              <Info className="w-3.5 h-3.5" />
              <span>View Full Bio & Goals</span>
            </button>
          </div>
        </motion.div>

      </div>

      {/* Tinder Floating Circular Action Controllers */}
      <div className="flex items-center justify-center space-x-4 mt-6 z-30">
        
        {/* Rewind Button */}
        <button
          onClick={onRewind}
          disabled={!canRewind}
          className={`w-11 h-11 rounded-full flex items-center justify-center border transition shadow-lg cursor-pointer ${
            canRewind 
              ? 'bg-white border-amber-200 text-amber-500 hover:scale-105 active:scale-95' 
              : 'bg-slate-50 border-slate-100 text-slate-300 cursor-not-allowed shadow-none'
          }`}
          title="Rewind previous swipe"
          id="btn-rewind"
        >
          <RotateCcw className="w-5 h-5" />
        </button>

        {/* Dislike / Nope Button */}
        <button
          onClick={() => triggerButtonSwipe('left')}
          className="w-14 h-14 rounded-full bg-white border border-slate-200 text-rose-500 hover:border-rose-200 hover:scale-105 active:scale-95 flex items-center justify-center shadow-xl hover:shadow-rose-500/5 transition duration-200 cursor-pointer"
          title="Nope / Pass"
          id="btn-nope"
        >
          <X className="w-7 h-7 stroke-[2.5]" />
        </button>

        {/* Super Like Button */}
        <button
          onClick={() => triggerButtonSwipe('super')}
          className="w-11 h-11 rounded-full bg-white border border-slate-200 text-sky-500 hover:border-sky-200 hover:scale-105 active:scale-95 flex items-center justify-center shadow-lg hover:shadow-sky-400/5 transition duration-200 cursor-pointer"
          title="Super Like profile!"
          id="btn-superlike"
        >
          <Star className="w-5 h-5 fill-sky-500/10" />
        </button>

        {/* Like Button */}
        <button
          onClick={() => triggerButtonSwipe('right')}
          className="w-14 h-14 rounded-full bg-white border border-slate-200 text-emerald-500 hover:border-emerald-200 hover:scale-105 active:scale-95 flex items-center justify-center shadow-xl hover:shadow-emerald-500/5 transition duration-200 cursor-pointer"
          title="Like / Swipe Right"
          id="btn-like"
        >
          <Heart className="w-7 h-7 fill-emerald-500/5 stroke-[2.5]" />
        </button>

        {/* Boost Button */}
        <button
          onClick={onOpenBoost}
          className="w-11 h-11 rounded-full bg-white border border-slate-200 text-purple-500 hover:border-purple-200 hover:scale-105 active:scale-95 flex items-center justify-center shadow-lg hover:shadow-purple-500/5 transition duration-200 cursor-pointer"
          title="Boost matching visibility!"
          id="btn-boost"
        >
          <Zap className="w-5 h-5 fill-purple-500/10" />
        </button>

      </div>

    </div>
  );
}
