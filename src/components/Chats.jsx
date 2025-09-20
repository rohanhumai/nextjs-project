import React, { useState, useRef, useEffect } from "react";

const Chats = () => {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hey! How are you?", sender: "other" },
    { id: 2, text: "I’m good, thanks!", sender: "me" },
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  // Scroll to bottom when a new message is added
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (input.trim() === "") return;
    setMessages([...messages, { id: Date.now(), text: input, sender: "me" }]);
    setInput("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSend();
  };

  return (
    <div className="flex-1 flex flex-col bg-gray-900 text-white">
      {/* Chat Header */}
      <div className="flex items-center justify-between bg-gray-800 p-4 border-b border-gray-700">
        <h2 className="text-lg font-bold">Chat with John</h2>
        <span className="text-sm text-gray-400">Online</span>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === "me" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`p-2 rounded-lg max-w-xs ${
                msg.sender === "me" ? "bg-blue-600" : "bg-gray-700"
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Chat Input */}
      <div className="flex p-4 border-t border-gray-700">
        <input
          type="text"
          placeholder="Type a message..."
          className="flex-1 bg-gray-800 p-2 rounded-l-lg outline-none text-white"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button
          className="bg-blue-600 p-2 rounded-r-lg hover:bg-blue-700 transition-colors"
          onClick={handleSend}
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default Chats;
