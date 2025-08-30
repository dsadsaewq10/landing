import React from "react";
import bgGrid from "./assets/bg.png";

export default function FeaturesSection() {
  const features = [
    {
      title: "USER ACCOUNT MANAGEMENT",
      desc: "Secure registration and login via Firebase. Profile updates with customized characteristics and password change capabilities.",
      buttons: ["Firebase Auth","Profile Card", "Secure"],
      icon: "",
    },
    {
      title: "COURSE MANAGEMENT",
      desc: "Add, edit, and delete courses with percentage/letter grading structures. Gather all your enrolled courses in one place.",
      buttons: [ "Grading Structure","Flexible","CRUD Operations"],
      icon: "",
    },
    {
      title: "GRADE INPUT & TRACKING",
      desc: "Add customized assessments per assignment/exam. Receive real-time updates by category weights, quizzes, and project grades.",
      buttons: ["Unlimited Entries", "Editable","Real-Time"],
      icon: "",
    },
    {
      title: "NOTIFICATIONS & ALERTS",
      desc: "Smart email and in-app alerts for updated assessments, feedback, and academic progress. Helps you stay on track.",
      buttons: ["Email Alerts","Firebase FCM", "Push Notification"],
      icon: "",
    },
    {
      title: "ANALYTICS DASHBOARD",
      desc: "Secure registration and login via Firebase. Profile updates with customized characteristics and password change capabilities.",
      buttons: ["Charts & Reports", "Progress Bar", "Export Reports"],
      icon: "",
    },
    {
      title: "AI/ML PREDICTIVE ANALYTICS",
      desc: "Advanced machine learning predictions for future grades, personalized study plans, and recommendations for better outcomes.",
      buttons: ["ML Predictions", "Study Tips", "Risk Analysis"],
      icon: "",
    },
  ];

  return (
<section className="w-10 bg-white">
  <div className="w-screen h-screen mx-auto px-7">
   <section className="bg-white ">
    <div className="flex items-end justify-between">
      <div className="flex items-center">
        <div className="w-23 h-23 bg-purple-600 rounded-2xl flex items-center justify-center text-white text-2xl mx-20"> 
        </div>
      <div>
        <h2 className="text-4xl font-bold text-purple-900 flex items-center gap-2 m-10">
           Powerful Features
        </h2>
        <p className="text-gray-600 mt-1 max-w-md my-5 mx-11 text-1xl">
          Everything you need to track, analyze and improve your academic
          performance in one comprehensive platform.
        </p>
      </div>
    </div>
    <div className="bg-[#6E52BC] pl-6 pr-20 py-5 rounded-tl-3xl rounded-tr-none rounded-bl-none rounded-br-none shadow-md self-end">
      <h2 className="text-white italic text-5xl">Features</h2>
    </div>
  </div>
</section>

<div className="relative grid md:grid-cols-4 px-16 py-10 inset-0 -z-100 bg-[#6E52BC] overflow-hidden">
  <div 
    className="absolute inset-0 bg-cover bg-center mx-8 my-13 -z-10 bg-black" 
    style={{ backgroundImage: `url(${bgGrid})` }}></div>
  <div className="md:col-span-3 grid md:grid-cols-3 gap-6 p-10 place-items-center">
    {features.map((f, idx) => (
      <div
        key={idx}
        className="w-full max-w-sm rounded-3xl p-5 bg-[#D8CFE5] shadow-lg hover:scale-105 transition"
      >
        <div className="rounded-2xl shadow-md bg-white p-6 text-center flex flex-col items-center justify-center h-full min-h-[350px]">
          <div className="text-4xl mb-4">{f.icon}</div>
          <h3 className="font-semibold text-xl text-black">{f.title}</h3>
          <p className="text-gray-600 text-sm mt-2">{f.desc}</p>

          <div className="flex flex-wrap justify-center gap-5 mt-10">
            {f.buttons.map((b, i) => (
              <span
                key={i}
                className="px-4 py-1 rounded-full bg-gradient-to-br from-[#6A3EAF] to-[#2C1A49] text-white text-sm cursor-default"
              >
                {b}
              </span>
            ))}
          </div>
        </div>
      </div>
    ))}
  </div>

  <div className="md:col-span-1 flex flex-col items-center justify-center">
    <div className="w-full max-w-sm rounded-3xl p-5 bg-[#D8CFE5] shadow-lg hover:scale-105 transition">
      <div className="rounded-2xl shadow-md bg-white p-6 text-center flex flex-col items-center justify-center h-full min-h-[350px]">
        <div className="text-4xl mb-4"></div>
        <h3 className="font-semibold text-xl text-black">GOAL SETTING</h3>
        <p className="text-gray-600 text-sm mt-2">
          Define target grades or GPA for each course. System continuously
          evaluates progress to meet your academic goals.
        </p>

        <div className="flex flex-wrap justify-center gap-2 mt-4">
          <span className="px-4 py-1 rounded-full bg-gradient-to-br from-[#6A3EAF] to-[#2C1A49] text-white text-sm">
            Target Setting
          </span>
          <span className="px-4 py-1 rounded-full bg-gradient-to-br from-[#6A3EAF] to-[#2C1A49] text-white text-sm">
            Add Conditions
          </span>
          <span className="px-4 py-1 rounded-full bg-gradient-to-br from-[#6A3EAF] to-[#2C1A49] text-white text-sm">
            Auto Calculate
          </span>
        </div>
      </div>
    </div>
  </div>
</div>






      </div>
    </section>


  );
}
