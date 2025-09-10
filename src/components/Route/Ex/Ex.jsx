import React, { useState, useEffect } from "react";
import avatar from "../../../Assests/avatar.png"; // hoặc dùng ảnh từ public
import {
  FaFacebookF,
  FaCalendarAlt,
  FaBullhorn,
  FaUserFriends,
  FaVideo,
  FaUsers,
} from "react-icons/fa";

// Dữ liệu kinh nghiệm làm việc
const experiences = [
  {
    company: "DONG NAM PROMOTION JSC",
    role: "Marketing Department - Marketing & Event Specialist ",
    time: "02/2025 – now",
    
  },
  {
    company: "INFORMATION AND COMMUNICATION CENTER",
    role: "Media Department – Communications & Event Officer",
    time: "12/2022 – 01/2025",
   
  },
  {
    company: "RITA COMPANY LIMITED",
    role: "Marketing Department – Media Staff ",
    time: "05/2022 – 10/2022",
    
  },
  {
    company: "S.O.C JOIN STOCK COMPANY",
    role: "Marketing Department – Media Staff",
    time: "05/2022 – 10/2022",
    
  },
];

const Ex = () => {
  const texts = [
    "Media Strategist",
    "Frontend Developer",
    "Content Creator",
    "Video Editor",
  ];
  const [displayedText, setDisplayedText] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setDisplayedText(texts[index]);
      setIndex((prev) => (prev + 1) % texts.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [index]);

  return (
    <>
     
      {/* Section Kinh Nghiệm Làm Việc */}
      <section className="bg-white text-gray-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-10 text-center">Work Experience</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="bg-gradient-to-r from-blue-100 to-purple-100 p-6 rounded-xl shadow-md hover:shadow-lg transition duration-300"
              >
                <h3 className="text-xl font-semibold text-blue-700">{exp.company}</h3>
                <p className="text-sm text-gray-600 italic mb-2">{exp.time}</p>
                <p className="text-md font-medium text-gray-800">{exp.role}</p>
              
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Ex;
