// src/components/Sidebar.jsx
import React from 'react';
import { FaTachometerAlt, FaBook, FaBullseye, FaClipboardList, FaCalendarAlt } from 'react-icons/fa';
import profile from '../assets/react.svg'

const Sidebar = () => {
  return (
    <div className="w-60 h-full bg-gradient-to-b from-[#8168C5] to-[#3E325F] text-white flex flex-col justify-between px-2 py-6 z-10 rounded-tr-4xl rounded-br-4xl my-5 overflow-hidden"> {/* Added overflow-hidden */}
      <div className="space-y-6">
        <div className="flex flex-col items-center justify-center text-2xl font-bold mb-6">
          <img src={profile} alt="Logo" className="w-10 h-10 rounded-full" />
          <h2>Grade Goal</h2>
        </div>

        <div className="flex flex-col items-start space-y-6">
          <NavItem icon={<FaTachometerAlt />} label="Dashboard" />
          <NavItem icon={<FaBook />} label="Courses" />
          <NavItem icon={<FaBullseye />} label="Goals" />
          <NavItem icon={<FaClipboardList />} label="Reports" />
          <NavItem icon={<FaCalendarAlt />} label="Calendar" />
        </div>
      </div>

      
    </div>
  );
};

const NavItem = ({ icon, label }) => (
  <div className="flex items-center p-2 rounded-md cursor-pointer space-x-2 group">
    <div className="text-3xl ml-5 text-gray-400 group-hover:text-white">
      {icon}
    </div>
    <span className="text-xl font-medium mx-8 text-gray-400 group-hover:text-white">
      {label}
    </span>
  </div>
);


export default Sidebar;
