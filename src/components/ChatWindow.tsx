/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { UserProfile, Match, Message } from '../types';
import { Send, Image, Smile, Mic, ShieldCheck, X, Phone, Video, AlertCircle } from 'lucide-react';

interface ChatWindowProps {
  match: Match;
  matchUser: UserProfile;
  currentUser: UserProfile;
  messages: Message[];
  onSendMessage: (matchId: string, text: string, imageUrl?: string) => void;
  onClose: () => void;
  onOpenPremium: () => void;
}

export default function ChatWindow({
  match,
  matchUser,
  currentUser,
  messages,
  onSendMessage,
  onClose,
  onOpenPremium
}: ChatWindowProps) {
  const [inputText, setInputText] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Filter messages for this specific match
  const chatMessages = messages.filter(m => m.matchId === match.id);
  const totalSentByMe = chatMessages.filter(m => m.senderId === currentUser.id).length;

  // Premium message limit for non-premium members
  const limitReached = !currentUser.isPremium && totalSentByMe >= 5;

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, isTyping]);

  // Handle Send Text
  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    if (limitReached) {
      onOpenPremium();
      return;
    }

    onSendMessage(match.id, inputText.trim());
    const sentText = inputText.trim();
    setInputText('');

    // Simulate Match typing a response
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      
      // Smart tailored responses based on match profiles
      let reply = "That sounds super interesting! Tell me more about it 😊";
      
      const lower = sentText.toLowerCase();
      if (lower.includes('hello') || lower.includes('hey') || lower.includes('hi')) {
        reply = `Hey there! How is your day going? I was just thinking about grabbing some ${matchUser.interests[0].toLowerCase()}!`;
      } else if (lower.includes('weekend') || lower.includes('doing') || lower.includes('plan')) {
        reply = `For this weekend, I was planning on doing some ${matchUser.interests[0].toLowerCase()} or visiting a new spot. Would you like to join?`;
      } else if (lower.includes('hike') || lower.includes('climb') || lower.includes('outdoor')) {
        reply = "I absolutely love the outdoors! Getting active is the perfect way to spend a Saturday.";
      } else if (lower.includes('eat') || lower.includes('food') || lower.includes('dinner') || lower.includes('coffee')) {
        reply = `I know a fantastic place nearby! Let's definitely coordinate a meetup to get some ${matchUser.interests[0].toLowerCase()} or coffee.`;
      } else if (lower.includes('premium') || lower.includes('subscribe') || lower.includes('pay')) {
        reply = "Haha, matching has been great so far! Glad we connected.";
      } else {
        // Fallback profile interests
        if (matchUser.interests.length > 1) {
          reply = `That makes total sense! Hey, have you ever tried ${matchUser.interests[1].toLowerCase()}? I am practically obsessed!`;
        }
      }

      onSendMessage(match.id, reply);
    }, 2200);
  };

  const handleAttachImage = () => {
    if (limitReached) {
      onOpenPremium();
      return;
    }

    const mockImages = [
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80'
    ];
    const pic = mockImages[Math.floor(Math.random() * mockImages.length)];
    onSendMessage(match.id, "📸 Shared a snapshot!", pic);
  };

  const handleAttachAudio = () => {
    if (limitReached) {
      onOpenPremium();
      return;
    }
    onSendMessage(match.id, "🎵 [Simulated Voice Note - 0:12]");
  };

  const insertEmoji = (emoji: string) => {
    setInputText(prev => prev + emoji);
    setShowEmojiPicker(false);
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 text-slate-800 font-sans" id={`chat-window-${match.id}`}>
      
      {/* Chat Window Header */}
      <div className="px-4 py-3 border-b border-slate-200 bg-white flex items-center justify-between shrink-0">
        <div className="flex items-center space-x-3 text-left">
          <div className="relative">
            <img 
              src={matchUser.photos[0]} 
              alt={matchUser.name} 
              className="w-10 h-10 rounded-full object-cover border border-slate-200 shrink-0"
            />
            {matchUser.isOnline && (
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-white rounded-full" />
            )}
          </div>
          <div>
            <h4 className="font-extrabold text-sm text-slate-800 flex items-center space-x-1">
              <span>{matchUser.name}</span>
              {matchUser.isVerified && <ShieldCheck className="w-3.5 h-3.5 text-sky-500" />}
            </h4>
            <p className="text-[10px] text-slate-500">
              {matchUser.isOnline ? 'Online now' : `Last active: ${matchUser.lastActive}`}
            </p>
          </div>
        </div>

        {/* Action icons */}
        <div className="flex items-center space-x-2">
          <button 
            onClick={() => alert(`Simulated voice call to ${matchUser.name}. This is an offline preview.`)}
            className="p-2 text-slate-500 hover:text-pink-500 hover:bg-slate-100 rounded-xl transition cursor-pointer"
            title="Voice Call"
          >
            <Phone className="w-4 h-4" />
          </button>
          
          <button 
            onClick={() => alert(`Initiating video stream with ${matchUser.name}. Open in external tab to grant camera access.`)}
            className="p-2 text-slate-500 hover:text-pink-500 hover:bg-slate-100 rounded-xl transition cursor-pointer"
            title="Video Call"
          >
            <Video className="w-4 h-4" />
          </button>

          <button 
            onClick={onClose}
            className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition cursor-pointer"
            title="Close Chat"
            id="chat-close-btn"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Messages Tray Grid */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3.5 flex flex-col">
        {chatMessages.length === 0 ? (
          <div className="text-center py-12 space-y-2 my-auto">
            <div className="w-12 h-12 rounded-full bg-pink-50 flex items-center justify-center text-pink-500 mx-auto">
              💝
            </div>
            <h5 className="font-extrabold text-xs text-slate-800">It's a Match!</h5>
            <p className="text-[11px] text-slate-500 max-w-[240px] mx-auto leading-normal">
              You both swiped right on each other. Introduce yourself! What passions do you share?
            </p>
          </div>
        ) : (
          chatMessages.map((msg) => {
            const isMe = msg.senderId === currentUser.id;
            return (
              <div 
                key={msg.id} 
                className={`flex flex-col max-w-[75%] ${isMe ? 'self-end items-end' : 'self-start items-start'}`}
              >
                <div className={`p-3.5 rounded-2xl text-xs leading-relaxed ${
                  isMe 
                    ? 'bg-gradient-to-r from-pink-500 to-orange-400 text-white rounded-br-none shadow-md shadow-pink-500/10' 
                    : 'bg-white border border-slate-200 text-slate-800 rounded-bl-none shadow-sm'
                }`}>
                  {msg.imageUrl && (
                    <img 
                      src={msg.imageUrl} 
                      alt="Attachment" 
                      className="w-full max-h-40 object-cover rounded-lg mb-2 border border-slate-200" 
                      referrerPolicy="no-referrer"
                    />
                  )}
                  <p>{msg.text}</p>
                </div>
                <div className="flex items-center space-x-1 mt-1 text-[9px] text-slate-500 font-semibold px-1">
                  <span>{msg.timestamp}</span>
                  {isMe && (
                    <span className="text-pink-500">
                      • Read
                    </span>
                  )}
                </div>
              </div>
            );
          })
        )}

        {/* Live typing indicator simulation */}
        {isTyping && (
          <div className="self-start flex flex-col items-start max-w-[75%]">
            <div className="bg-white border border-slate-200 px-4 py-3 rounded-2xl rounded-bl-none flex items-center space-x-1.5 shadow-sm">
              <span className="text-[10px] text-slate-500 italic">{matchUser.name.split(' ')[0]} is typing</span>
              <div className="flex space-x-1">
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" />
              </div>
            </div>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Message Limits notification for Non-premium */}
      {limitReached && (
        <div className="mx-4 mb-2 p-3 bg-amber-50 border border-amber-200 rounded-xl flex items-center justify-between shadow-sm">
          <div className="flex items-center space-x-2 text-left">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
            <p className="text-[10px] text-slate-600">
              Standard members are limited to 5 messages. <strong>Upgrade to Premium</strong> for unlimited conversation logs!
            </p>
          </div>
          <button
            onClick={onOpenPremium}
            className="bg-amber-500 text-white text-[10px] font-black px-3 py-1.5 rounded-lg shrink-0 transition hover:bg-amber-600 active:scale-95 cursor-pointer"
            id="chat-limit-upgrade-btn"
          >
            Go Premium
          </button>
        </div>
      )}

      {/* Footer Chat Input Panel */}
      <div className="p-3 bg-white border-t border-slate-200 shrink-0 relative">
        {/* Emoji Selector Picker popover */}
        {showEmojiPicker && (
          <div className="absolute bottom-16 left-4 bg-white border border-slate-200 p-2.5 rounded-xl flex gap-1.5 shadow-2xl z-40">
            {['👋', '😊', '😍', '☕', '💖', '🔥', '😂', '✨', '🐶'].map((emoji) => (
              <button
                key={emoji}
                onClick={() => insertEmoji(emoji)}
                className="text-base hover:scale-125 transition active:scale-95 p-1 cursor-pointer"
              >
                {emoji}
              </button>
            ))}
          </div>
        )}

        <form onSubmit={handleSend} className="flex items-center space-x-2">
          {/* Left accessories buttons */}
          <button
            type="button"
            onClick={() => setShowEmojiPicker(!showEmojiPicker)}
            className="p-2 text-slate-500 hover:text-pink-500 hover:bg-slate-50 rounded-xl transition shrink-0 cursor-pointer"
            title="Insert Emoji"
          >
            <Smile className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={handleAttachImage}
            className="p-2 text-slate-500 hover:text-pink-500 hover:bg-slate-50 rounded-xl transition shrink-0 cursor-pointer"
            title="Attach image"
          >
            <Image className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={handleAttachAudio}
            className="p-2 text-slate-500 hover:text-pink-500 hover:bg-slate-50 rounded-xl transition shrink-0 cursor-pointer"
            title="Attach voice note"
          >
            <Mic className="w-5 h-5" />
          </button>

          {/* Typing input */}
          <input
            required
            type="text"
            placeholder={limitReached ? "Premium membership required..." : "Type your spark message..."}
            disabled={limitReached}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-pink-500 transition"
            id="chat-input"
          />

          {/* Send action */}
          <button
            type="submit"
            disabled={!inputText.trim()}
            className={`p-2 rounded-xl transition shrink-0 ${
              inputText.trim() 
                ? 'bg-pink-500 text-white hover:bg-pink-600 shadow-md shadow-pink-500/10 cursor-pointer' 
                : 'text-slate-400 bg-slate-100 cursor-not-allowed'
            }`}
            id="chat-send-btn"
          >
            <Send className="w-4.5 h-4.5" />
          </button>
        </form>
      </div>

    </div>
  );
}
