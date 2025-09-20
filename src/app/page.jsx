"use client";

import Sidebar from "./Sidebar";
import ChatListBox from "./ChatSection";
import ChatWindow from "./ChatWindow";

export default function Page() {
  return (
    <div
      className="h-screen w-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: "url('/engineering.jpg')", // put wallpaper in /public
      }}
    >
      {/* Main container */}
      <div className="flex w-[95vw] h-[96vh] gap-4">
        {/* Sidebar */}
        <Sidebar />

        {/* Chat list */}
        <ChatListBox />

        {/* Chat window */}
        <ChatWindow />
      </div>
    </div>
  );
}
