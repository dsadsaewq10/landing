import React from "react";
import Profile from "../assets/react.svg";
import { LineChart, Line, Area, XAxis, YAxis, CartesianGrid,Tooltip,ResponsiveContainer} from "recharts";
import { Search } from "lucide-react";
const data = [
  { week: "Week 1", grade: 3.5 },
  { week: "Week 2", grade: 3.2 },
  { week: "Week 3", grade: 1.8 },
  { week: "Week 4", grade: 3.5 },
];

const Dashboard = () => {
  return (
    <div className="flex flex-col p-6 bg-gray-100 w-full">
    <div className="flex justify-between items-center mb-6">
      <div className="text-4xl font-semibold text-[#1E0E62]">
        Dashboard
        </div>
      
      <div className="flex items-center space-x-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search courses, grades..."
            className="pl-10 pr-4 py-2 rounded-2xl border border-gray-300 text-black w-2xl" 
          />
        </div>

        <div className="rounded-full bg-gray-300 w-10 h-10 overflow-hidden">
          <img
            src={Profile}
            alt="User Avatar"
            className="w-full h-full object-cover"
          />
            </div>
          </div>
      </div>


      <div className="grid grid-cols-5 md:grid-cols-4 gap-8">
      <div className="md:col-span-4 h-100 bg-gradient-to-b from-[#8168C5] to-[#3E325F] p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold text-white mb-4 flex items-center">
            <span className="w-2 h-6 bg-green-400 rounded-full mr-2"></span>
            Grade Trends
          </h2>
          <ResponsiveContainer width="100%" height="90%">
            <LineChart data={data}>
              <defs>
                <linearGradient id="lineShadow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#39FF14" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#39FF14" stopOpacity={0} />
                </linearGradient>
              </defs>

              <CartesianGrid stroke="rgba(255,255,255,0.1)" vertical={false} />
              <XAxis dataKey="week" stroke="#ddd" />
              <YAxis domain={[1, 4]} stroke="#ddd" />
              <Tooltip
                contentStyle={{ backgroundColor: "#2D2A4A", border: "none" }}
                labelStyle={{ color: "#fff" }}
              />

              <Area type="monotone" dataKey="grade" stroke="none" fill="url(#lineShadow)" />

              <Line
                type="monotone"
                dataKey="grade"
                stroke="#39FF14"
                strokeWidth={3}
                dot={{ fill: "#1E90FF", strokeWidth: 2, r: 5 }}
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-1 gap-4">
            <div className="bg-gradient-to-b from-[#6D4FC2] to-[#2E2150] rounded-2xl shadow-lg p-4 relative flex flex-col items-center justify-center">
              <div className="text-white font-semibold text-4xl mb-2">CPA STATUS</div>
              <div className="text-green-400 text-5xl font-bold">3.67</div>
              <div className="text-gray-300 text-lg mt-1">Current Semester</div>
              <div className="absolute bottom-0 left-0 w-full h-3 rounded-b-2xl bg-gradient-to-r from-pink-500 to-purple-500"></div>
            </div>

            <div className="bg-gradient-to-b from-[#6D4FC2] to-[#2E2150] rounded-2xl shadow-lg p-4 relative flex flex-col items-center justify-center">
              <div className="text-white font-semibold text-4xl mb-2">Target GPA</div>
              <div className="text-green-400 text-5xl font-bold">4.00</div>
              <div className="text-gray-300 text-lg mt-1">Current Semester</div>
              <div className="absolute bottom-0 left-0 w-full h-3 rounded-b-2xl bg-gradient-to-r from-blue-500 to-cyan-400"></div>
            </div>
          </div>
          </div>

        <div className="w-full bg-gradient-to-b from-[#8168C5] to-[#3E325F] p-6 rounded-tl-[45px] rounded-tr-[45px] shadow-md mt-15 overflow-x-auto">
          <div className="text-lg font-semibold text-white mb-4 flex items-center">
            <span className="w-2 h-6 bg-green-400 rounded-full mr-2"></span>
            Course Report Breakdown
          </div>
          <table className="min-w-full table-fixed">
            <thead>
              <tr>
                <th className="w-1/3 py-2 px-4 text-left text-sm text-white">Course</th>
                <th className="w-1/6 py-2 px-4 text-center text-sm text-white">Current Grade</th>
                <th className="w-1/6 py-2 px-4 text-center text-sm text-white">Target Grade</th>
                <th className="w-1/6 py-2 px-4 text-center text-sm text-white">Status</th>
              </tr>
            </thead>
            <tbody>
              {[
                {
                  course: "Advanced Networking",
                  grade: "3.52",
                  target: "3.52",
                  status: "EXCELLENT",
                },
                {
                  course: "Intro Programming & Tech",
                  grade: "3.52",
                  target: "3.52",
                  status: "ON TRACK",
                },
                {
                  course: "Multimedia Systems",
                  grade: "3.52",
                  target: "3.52",
                  status: "ON TRACK",
                },
                {
                  course: "Project Management",
                  grade: "3.52",
                  target: "3.52",
                  status: "EXCELLENT",
                },
                {
                  course: "System Integration & Architecture",
                  grade: "3.52",
                  target: "3.52",
                  status: "AT RISK",
                },
              ].map((course, index) => (
                <tr key={index} className="border-t border-gray-200">
                  <td className="w-1/3 py-2 px-4 text-left text-white">{course.course}</td>
                  <td className="w-1/6 py-2 px-4 text-center text-white">{course.grade}</td>
                  <td className="w-1/6 py-2 px-4 text-center text-white">{course.target}</td>
                  <td className="w-1/6 py-2 px-4 text-center">
                    <span
                        className={`min-w-[100px] text-center px-3 py-1 rounded-full text-white text-sm font-medium inline-block ${
                          course.status === "EXCELLENT"
                            ? "bg-green-500"
                            : course.status === "ON TRACK"
                            ? "bg-blue-500"
                            : "bg-red-500"
                        }`}
                      >
                        {course.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
    </div>
  );
};

export default Dashboard;
