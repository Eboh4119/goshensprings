'use client';

import React, { useState } from 'react';
import Image from 'next/image';

export default function WhatsAppChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');

  // Change this to your merchant's number
  const phoneNumber = '+2347086613541'; // ←←← Put your number here

  const openChat = () => setIsOpen(true);
  const closeChat = () => setIsOpen(false);

  const sendMessage = () => {
    if (!message.trim()) return;

    const encodedMessage = encodeURIComponent(message.trim());
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    window.open(whatsappURL, '_blank');
    setMessage(''); // Clear input
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  };

  return (
    <>
      {/* WhatsApp Button */}
      <button
        onClick={openChat}
        className="fixed bottom-6 right-6 text-white px-6 py-4 rounded-full flex items-center gap-3 shadow-xl transition-all duration-300 hover:scale-110 z-50"
      >
        <Image 
        src={'/WhatsApp.svg.webp'}
        alt='WhatsApp'
        width={50}
        height={50}
        /> 
      </button>

      {/* Chat Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[100]">
          <div className="bg-white w-full max-w-[380px] h-[520px] rounded-2xl shadow-2xl flex flex-col overflow-hidden">
            
            {/* Header */}
            <div className="bg-[#128C7E] text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                  <Image 
                  src={'/logo.jpg'}
                  alt='Logo'
                  width={50}
                  height={50}
                  className='rounded-full'
                  />

                </div>
                <div>
                  <p className="font-semibold">GoshenSprings</p>
                  <p className="text-xs opacity-90">Online • Replies instantly</p>
                </div>
              </div>
              <button
                onClick={closeChat}
                className="text-white hover:bg-white/20 p-2 rounded-full transition"
              >
                ✕
              </button>
            </div>

            {/* Chat Body */}
            <div className="flex-1 bg-[#E5DDD5] p-4 overflow-y-auto">
              <div className="bg-white rounded-2xl p-4 max-w-[80%] shadow-sm text-black">
                Hello! 👋<br />
                How can we help you today?
              </div>
            </div>

            {/* Input Area */}
            <div className="bg-white p-4 border-t">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  className="flex-1 bg-gray-100 rounded-full text-black font-semibold px-5 py-3 focus:outline-none focus:ring-2 focus:ring-[#25D366]"
                />
                <button
                  onClick={sendMessage}
                  className="bg-[#25D366] hover:bg-[#20ba5a] text-white w-12 h-12 rounded-full flex items-center justify-center transition"
                >
                  ➤
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}