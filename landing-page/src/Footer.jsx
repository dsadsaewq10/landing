import React from "react";

export default function Footer() {
  return (
    <footer className="bg-[#1A1A2E] text-white py-10 px-6 mt-48 w-screen">
      <div className="max-w-7xl ml-30 my-12 grid grid-cols-1 md:grid-cols-3 gap-10">
      
        <div className="text-left">
          <h2 className="text-5xl font-bold text-[#8168C5] mb-2">Grade Goal</h2>
          <p className="text-m text-gray-300 mt-5 text-justify">
            GradeGoal is a web-based Decision Support System that empowers students to achieve their academic goals through strategic planning, progress tracking, and intelligent guidance.
          </p>
        </div>

      </div>
    </footer>
  );
}
