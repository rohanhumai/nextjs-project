import { BsChatSquareDotsFill } from "react-icons/bs";
import { FaCircleNotch, FaUserCircle } from "react-icons/fa";
import React from "react";

const Sidebar = () => {
  return (
    <div
      className="flex flex-col justify-between items-center
                 w-45 h-[92vh] m-4 rounded-2xl relative
                 bg-[#171717] text-white shadow-lg"
    >
      {/* Gradient Border */}
      <div className="absolute inset-0 rounded-2xl p-[1.5px] bg-gradient-to-b from-pink-500 via-purple-500 to-blue-500">
        <div className="w-full h-full rounded-2xl bg-[#171717]" />
      </div>

      {/* Content inside border */}
      <div className="absolute inset-0 flex flex-col justify-between py-6 z-10">
        <div className="flex flex-col items-center gap-6">
          <SidebarIcon icon={<BsChatSquareDotsFill size={22} />} text="Add" />
          <SidebarIcon icon={<FaCircleNotch size={22} />} text="Story" />
        </div>
        <div className="flex justify-center">
          <SidebarIcon icon={<FaUserCircle size={24} />} text="Profile" />
        </div>
      </div>
    </div>
  );
};

const SidebarIcon = ({ icon, text }) => (
  <div className="relative group flex flex-col items-center">
    <div className="relative flex items-center justify-center w-12 h-12 rounded-full cursor-pointer">
      {/* Gradient Border */}
      <div className="absolute inset-0 rounded-full p-[2px] bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500">
        {/* Solid background */}
        <div className="w-full h-full rounded-full bg-[#171717] flex items-center justify-center group-hover:bg-gray-800 transition">
          {icon}
        </div>
      </div>
    </div>

    {/* Tooltip */}
    <span className="absolute left-14 bg-black text-white text-xs px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg">
      {text}
    </span>
  </div>
);

export default Sidebar;
