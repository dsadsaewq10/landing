import React from 'react';

const courses = [
  { id: 1, code: 'CTADNETL', name: 'Advance Networking', grade: 3.2, progress: 50 },
  { id: 2, code: 'CTIPT', name: 'Integ Programming & Tech', grade: 3.5, progress: 75 },
  { id: 3, code: 'CTMSYS', name: 'Multimedia Systems', grade: 2.9, progress: 78 },
  { id: 4, code: 'CTPMGT', name: 'Project Management', grade: 3.7, progress: 67 },
  { id: 5, code: 'CTARCH', name: 'System Integr and Architecture', grade: 3.0, progress: 55 },
];

const CourseList = () => {
  return (
    <div className="h-full flex flex-col p-4 bg-gradient-to-b from-[#8168C5] to-[#3E325F] text-white">
      <div className="flex flex-row items-center my-4 justify-center">
        <span className="w-2 h-8 bg-[#D1F310] rounded-full mr-2"></span>
        <h2 className="text-4xl font-semibold leading-none">Course List</h2>
      </div>
<div className="w-[80%] h-[1px] bg-gray-300 my-5 mx-auto"></div>
      <div className="flex-1 overflow-y-auto space-y-4">
        {courses.map((course) => (
          <div
            key={course.id}
            className="bg-white text-black p-4 rounded-xl shadow-lg relative"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-gray-600">{course.code}</span>
              <span className="bg-gradient-to-r from-pink-500 to-purple-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                {course.grade}
              </span>
            </div>

            <h3 className="text-lg font-medium mb-2">{course.name}</h3>

            <div className="flex items-center">
              <span className="text-sm text-gray-500 mr-2">
                Progress:
                </span>
              <div className="flex-1 bg-gray-200 rounded-full h-2.5 mr-2">
                <div
                  className="bg-gradient-to-r from-indigo-700 to-purple-600 h-2.5 rounded-full"
                  style={{ width: `${course.progress}%` }}
                ></div>
              </div>
              <span className="text-sm font-medium text-gray-700">
                {course.progress}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CourseList;
