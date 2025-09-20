import React from "react";

const messages = [
  { id: 1, text: "Valo?", time: "7:45 AM", sender: "other", avatar: "image.png" },
  { id: 2, text: "Im on come fast!", time: "7:46 AM", sender: "me", avatar: "image copy.png" },
  { id: 3, text: "Yo", time: "3:00 PM", sender: "me", avatar: "image copy.png" },
  { id: 4, text: "Bye I gotta gooo", time: "10:47 AM", sender: "other", avatar: "image.png" },
];

const ChatWindow = () => {
  return (
    <div className="relative w-[70vw] h-[92vh] m-4 rounded-2xl">
      {/* Gradient Border */}
      <div className="absolute inset-0 rounded-2xl p-[1.5px] bg-gradient-to-b from-pink-500 via-purple-500 to-blue-500">
        <div className="w-full h-full rounded-2xl bg-[#171717]" />
      </div>

      {/* Content */}
      <div className="absolute inset-0 flex flex-col z-10">

        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-[#2b2b2b]">
          <div className="flex items-center gap-3">
            <img
              src="image.png"
              alt="avatar"
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <p className="text-white font-semibold">Rohan Sable</p>
              <p className="text-xs text-green-400">online</p>
            </div>
          </div>
          <div className="flex gap-3 text-gray-400">
            <span className="cursor-pointer">⚙️</span>
            <span className="cursor-pointer">⋮</span>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-end ${
                msg.sender === "me" ? "justify-end" : "justify-start"
              }`}
            >
              {/* Avatar (left for other, right for me) */}
              {msg.sender === "other" && (
                <img
                  src={msg.avatar}
                  alt="avatar"
                  className="w-8 h-8 rounded-full object-cover mr-2"
                />
              )}

              {/* Message bubble */}
              <div
                className={`px-4 py-2 rounded-xl max-w-xs ${
                  msg.sender === "me"
                    ? "bg-[#2b2b2b] text-white rounded-br-none"
                    : "bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-bl-none"
                }`}
              >
                {msg.text}
                <span className="block text-[10px] text-gray-300 mt-1 text-right">
                  {msg.time}
                </span>
              </div>

              {msg.sender === "me" && (
                <img
                  src={msg.avatar}
                  alt="avatar"
                  className="w-8 h-8 rounded-full object-cover ml-2"
                />
              )}
            </div>
          ))}
        </div>

        {/* Input box */}
        <div className="p-4 border-t border-[#2b2b2b] flex items-center gap-3">
          <input
            type="text"
            placeholder="Type a message"
            className="flex-1 rounded-xl bg-[#2b2b2b] text-white px-4 py-2 outline-none"
          />
          <button className="p-3 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white hover:scale-105 transition-transform">
            ➤
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatWindow;
