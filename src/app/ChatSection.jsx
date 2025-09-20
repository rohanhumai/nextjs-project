import React from "react";
import { BiSearchAlt2, BiArchiveIn } from "react-icons/bi";
import { BsThreeDotsVertical } from "react-icons/bs";
import { MdGroupAdd } from "react-icons/md";

const chats = [
  {
    id: 1,
    name: "Rohan Sable",
    avatar: "image.png",
    lastMessage: "Valo?",
    timestamp: "18:32",
    unread: 2,
  },
  {
    id: 2,
    name: "Online aa",
    avatar: "image copy 2.png",
    lastMessage: "Aao",
    timestamp: "17:45",
    unread: 0,
  },
];

const ChatItem = ({ chat }) => (
  <div className="flex items-center cursor-pointer px-3 h-[72px] hover:bg-[#111213] relative">
    <img
      src={chat.avatar}
      alt="avatar"
      className="w-[49px] h-[49px] rounded-full mr-4 object-cover"
    />
    <div className="flex-1 h-full flex flex-col justify-center pr-2 border-b border-[#2b2b2b]">
      <div className="flex justify-between items-center">
        <span className="text-[17px] font-bold text-white">{chat.name}</span>
        <span className="text-xs font-semibold text-gray-400">
          {chat.timestamp}
        </span>
      </div>
      <div className="flex items-center mt-0.5">
        <span className="text-sm text-gray-400 flex-1 truncate">
          {chat.lastMessage}
        </span>
        {chat.unread > 0 && (
          <span className="cursor-pointer bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-black text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center ml-2">
            {chat.unread}
          </span>
        )}
      </div>
    </div>
  </div>
);

const ChatSection = () => {
  return (
    <div className="relative w-[55vw] h-[92vh] m-4 rounded-2xl">
      {/* Gradient Border */}
      <div className="absolute inset-0 rounded-2xl p-[1.5px] bg-gradient-to-b from-pink-500 via-purple-500 to-blue-500">
        <div className="w-full h-full rounded-2xl bg-[#171717]" />
      </div>

      {/* Content */}
      <div className="absolute inset-0 flex flex-col z-10">
        {/* Header */}
        <header className="flex items-center justify-between h-[60px] px-4 border-b border-[#2b2b2b]">
          <h1 className="text-lg font-bold text-white">Sable.Chat</h1>
          <div className="flex items-center gap-6 text-gray-300">
            <MdGroupAdd className="text-2xl cursor-pointer" />
            <BsThreeDotsVertical className="text-xl cursor-pointer" />
          </div>
        </header>

        {/* Search */}
        <div className="px-3 py-2">
          <div className="relative flex items-center rounded-full h-[45px] border border-[#2b2b2b] bg-[#1e1e1e]">
            <BiSearchAlt2 className="absolute left-4 text-gray-400 text-lg" />
            <input
              type="text"
              placeholder="Search or start new chat"
              className="bg-transparent pl-12 pr-4 w-full h-full text-white rounded-full outline-none placeholder:text-[#8696a0]"
            />
          </div>
        </div>

        {/* Scrollable Chat List */}
        <div className="flex-1 overflow-y-auto">
          <div className="flex items-center cursor-pointer px-4 h-[55px]">
            <BiArchiveIn className="text-gray-400 text-lg" />
            <span className="ml-7 font-bold text-gray-400">Archived</span>
          </div>

          {chats.map((chat) => (
            <ChatItem key={chat.id} chat={chat} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ChatSection;
