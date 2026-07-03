import React, { useState, useEffect, useRef } from 'react';
import { 
  Send, 
  Paperclip, 
  Check, 
  MessageSquare, 
  Clock, 
  Circle, 
  User as UserIcon, 
  Search,
  CheckCheck
} from 'lucide-react';
import { Message, Chat, User } from '../types';

interface ChatSystemProps {
  currentUser: User;
  chats: Chat[];
  messages: Message[];
  onSendMessage: (chatId: string, text: string, attachmentName?: string) => void;
  onSelectChat?: (chatId: string) => void;
}

export const ChatSystem: React.FC<ChatSystemProps> = ({
  currentUser,
  chats,
  messages,
  onSendMessage,
  onSelectChat
}) => {
  const [activeChatId, setActiveChatId] = useState<string>(chats[0]?.id || '');
  const [inputText, setInputText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [selectedFile, setSelectedFile] = useState<string | null>(null);

  const messageEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll messages
  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, activeChatId, isTyping]);

  const activeChat = chats.find(c => c.id === activeChatId);
  const activeMessages = messages.filter(m => m.chatId === activeChatId);

  // Trigger automated mock response when message is sent (makes the app feel alive)
  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() && !selectedFile) return;

    onSendMessage(activeChatId, inputText, selectedFile || undefined);
    setInputText('');
    setSelectedFile(null);

    // Mock seller typing indicator and auto-reply
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      const isSeller = currentUser.role === 'seller';
      const replierName = isSeller ? activeChat?.buyerName : activeChat?.sellerName;
      const replierRole = isSeller ? 'buyer' : 'seller';
      
      const mockReply: Message = {
        id: `msg-${Date.now()}-reply`,
        chatId: activeChatId,
        senderId: isSeller ? (activeChat?.buyerId || '') : (activeChat?.sellerId || ''),
        senderName: replierName || 'Partner',
        senderRole: replierRole as any,
        text: `Thanks for the updates! We will review the guidelines shortly and ensure all target anchor keywords match. Our team is fully committed to direct collaboration!`,
        createdAt: new Date().toLocaleTimeString(undefined, {hour: '2-digit', minute:'2-digit'})
      };
      
      messages.push(mockReply);
    }, 3000);
  };

  const handleFileAttach = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0].name);
    }
  };

  const filteredChats = chats.filter(c => {
    const term = searchQuery.toLowerCase();
    return c.buyerName.toLowerCase().includes(term) || c.sellerName.toLowerCase().includes(term) || c.lastMessageText.toLowerCase().includes(term);
  });

  return (
    <div className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden h-[500px] flex font-sans">
      
      {/* Inbox List (Left Column) */}
      <div className="w-1/3 border-r border-slate-100 dark:border-slate-850 flex flex-col h-full bg-slate-50/30 dark:bg-slate-900/10">
        <div className="p-4 border-b border-slate-100 dark:border-slate-850">
          <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-3">
            Active Dialogues
          </h3>
          <div className="relative">
            <input
              type="text"
              placeholder="Search partner..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl py-1.5 pl-8 pr-3 text-xs focus:outline-none focus:border-emerald-500"
            />
            <Search className="h-3.5 w-3.5 text-slate-400 absolute left-2.5 top-2.5" />
          </div>
        </div>

        <div className="flex-grow overflow-y-auto">
          {filteredChats.length === 0 ? (
            <div className="p-6 text-center text-xs text-slate-400">
              No active conversations.
            </div>
          ) : (
            filteredChats.map(c => {
              const isSelected = c.id === activeChatId;
              const isSeller = currentUser.role === 'seller';
              const counterPartyName = isSeller ? c.buyerName : c.sellerName;
              const unread = isSeller ? c.unreadCountSeller : c.unreadCountBuyer;

              return (
                <button
                  key={c.id}
                  onClick={() => {
                    setActiveChatId(c.id);
                    if (onSelectChat) onSelectChat(c.id);
                  }}
                  className={`w-full p-4 text-left flex items-start gap-3 border-b border-slate-50 dark:border-slate-850/50 transition ${
                    isSelected 
                      ? 'bg-emerald-500/5 dark:bg-emerald-500/10 border-l-4 border-l-emerald-500' 
                      : 'hover:bg-slate-50 dark:hover:bg-slate-900'
                  }`}
                >
                  <div className="h-8 w-8 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-600 dark:text-slate-300 relative flex-shrink-0">
                    {counterPartyName.slice(0, 2).toUpperCase()}
                    <Circle className="h-2.5 w-2.5 fill-emerald-500 stroke-white dark:stroke-slate-950 absolute -bottom-0.5 -right-0.5" />
                  </div>
                  
                  <div className="flex-grow min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">
                        {counterPartyName}
                      </span>
                      <span className="text-[9px] text-slate-400">
                        {c.lastMessageTime}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                      {c.lastMessageText}
                    </p>
                  </div>

                  {unread > 0 && (
                    <span className="h-4 min-w-4 rounded-full bg-emerald-500 text-white text-[9px] font-bold flex items-center justify-center px-1">
                      {unread}
                    </span>
                  )}
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Message Screen (Right Column) */}
      <div className="flex-grow flex flex-col h-full bg-white dark:bg-slate-950">
        {activeChat ? (
          <>
            {/* Active chat title */}
            <div className="px-5 py-3 border-b border-slate-100 dark:border-slate-850 flex items-center justify-between bg-slate-50/50 dark:bg-slate-900/10">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 bg-emerald-500 rounded-full animate-pulse"></span>
                <div>
                  <span className="text-xs font-bold text-slate-800 dark:text-white block">
                    {currentUser.role === 'seller' ? activeChat.buyerName : activeChat.sellerName}
                  </span>
                  <span className="text-[10px] text-slate-400">Direct Partner Connection (Verified)</span>
                </div>
              </div>
              <div className="flex items-center gap-1 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 font-bold text-[9px] uppercase tracking-wider py-1 px-2.5 rounded-full">
                Safe Chat active
              </div>
            </div>

            {/* Live Message logs */}
            <div className="flex-grow overflow-y-auto p-5 space-y-4">
              {activeMessages.map(msg => {
                const isMe = msg.senderId === currentUser.id;

                return (
                  <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[70%] rounded-2xl px-4 py-2.5 shadow-xs ${
                      isMe 
                        ? 'bg-slate-900 text-white rounded-br-none' 
                        : 'bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-200 rounded-bl-none'
                    }`}>
                      <div className="flex items-center justify-between gap-4 mb-1">
                        <span className="text-[10px] font-extrabold opacity-75">
                          {isMe ? 'You' : msg.senderName}
                        </span>
                        <span className="text-[9px] opacity-50 font-mono">
                          {msg.createdAt}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed break-words">{msg.text}</p>
                      
                      {msg.attachmentName && (
                        <div className="mt-2 p-1.5 bg-white/10 rounded-lg flex items-center gap-2 text-[10px]">
                          <Paperclip className="h-3 w-3" />
                          <span className="underline font-semibold truncate">{msg.attachmentName}</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-slate-100 dark:bg-slate-900 text-slate-500 rounded-2xl px-4 py-3 rounded-bl-none">
                    <div className="flex items-center gap-1">
                      <span className="h-1.5 w-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                      <span className="h-1.5 w-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                      <span className="h-1.5 w-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                    </div>
                  </div>
                </div>
              )}

              <div ref={messageEndRef} />
            </div>

            {/* Chat inputs footer */}
            <form onSubmit={handleSend} className="p-4 border-t border-slate-100 dark:border-slate-850 bg-slate-50/50 dark:bg-slate-900/10 space-y-2">
              {selectedFile && (
                <div className="flex items-center justify-between bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-lg p-2 text-xs font-semibold">
                  <span className="flex items-center gap-1.5"><Paperclip className="h-3.5 w-3.5" /> Ready: {selectedFile}</span>
                  <button type="button" onClick={() => setSelectedFile(null)} className="hover:text-rose-500 font-extrabold">✕</button>
                </div>
              )}
              
              <div className="flex gap-2">
                <label className="p-2.5 border border-slate-200 dark:border-slate-800 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer text-slate-500 dark:text-slate-400 transition flex-shrink-0">
                  <Paperclip className="h-4.5 w-4.5" />
                  <input type="file" onChange={handleFileAttach} className="hidden" />
                </label>
                
                <input
                  type="text"
                  placeholder="Type secure message..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-emerald-500 rounded-xl px-4 text-xs font-medium text-slate-800 dark:text-slate-200 placeholder-slate-400"
                />
                
                <button
                  type="submit"
                  className="p-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl flex items-center justify-center transition flex-shrink-0 active:scale-95 shadow-sm"
                >
                  <Send className="h-4.5 w-4.5" />
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="flex-grow flex flex-col items-center justify-center text-center p-8">
            <MessageSquare className="h-10 w-10 text-emerald-400 mb-2 animate-bounce" />
            <span className="text-xs font-bold text-slate-700 dark:text-slate-350">Secure Publisher Chat Console</span>
            <p className="text-[11px] text-slate-400 max-w-xs mt-1">Select an active conversation thread from the left list to begin direct communication.</p>
          </div>
        )}
      </div>

    </div>
  );
};
