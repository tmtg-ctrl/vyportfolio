import React, { useState } from "react";
import {
  FaFacebookF,
  FaCalendarAlt,
  FaBullhorn,
  FaUserFriends,
  FaVideo,
  FaUsers,
} from "react-icons/fa";
import reactImg from "../../../Assests/image/react.png";
import capcutImg from "../../../Assests/image/Capcut.png";
import nodeImg from "../../../Assests/image/Nodejs.png";
import figmaImg from "../../../Assests/image/figma.png";
import ptsImg from "../../../Assests/image/pts1.png";
import prlImg from "../../../Assests/image/prl.png";
import illustratorImg from "../../../Assests/image/AI.png";
import lightroomImg from "../../../Assests/image/LRC.png";
import flutterImg from "../../../Assests/image/flutter.png";
import cameraImg from "../../../Assests/image/camera.png";
import facebookImg from "../../../Assests/image/facebook.png";
import googlesheetsImg from "../../../Assests/image/google-sheets.png";
import instagramImg from "../../../Assests/image/instagram.png";
import tiktokImg from "../../../Assests/image/tiktok.png";
import canvaImg from "../../../Assests/image/canva.png";
import ggaImg from "../../../Assests/image/gga.png";
const skills = [
  {
    label: "Social Media",
    icon: <FaFacebookF size={24} />,
    color: "bg-pink-500",
    angle: 270,
    description: "Quản lý nội dung và tương tác trên các nền tảng xã hội.",
    imageUrl: "https://cdn-icons-png.flaticon.com/512/733/733547.png",
    details: [
      "Content Writing: Viết nội dung hấp dẫn, phù hợp với từng nền tảng",
      "PR & SEO: Tối ưu hóa nội dung để tăng khả năng hiển thị",
      "Social Media Management: Lên lịch, phản hồi, phân tích hiệu suất"
    ],
    images: [
      tiktokImg,
       facebookImg,
      instagramImg,
    ]
  },
  {
    label: "Event Planning",
    icon: <FaCalendarAlt size={24} />,
    color: "bg-purple-500",
    angle: 342,
    description: "Lập kế hoạch, tổ chức và giám sát các sự kiện từ nhỏ đến lớn.",
    imageUrl: "https://cdn-icons-png.flaticon.com/512/2921/2921822.png",
    details: [
      "Lên ý tưởng và chủ đề sự kiện",
      "Quản lý ngân sách và nhà cung cấp",
      "Điều phối nhân sự và lịch trình"
    ],
    images: [
      googlesheetsImg,ggaImg
    ]
  },
  {
    label: "Marketing",
    icon: <FaBullhorn size={24} />,
    color: "bg-green-500",
    angle: 54,
    description: "Chiến lược quảng bá và phân tích thị trường.",
    imageUrl: "https://cdn-icons-png.flaticon.com/512/4140/4140047.png",
    details: [
      "Xây dựng chiến dịch quảng cáo",
      "Phân tích hành vi khách hàng",
      "Tối ưu hóa hiệu suất truyền thông"
    ],
    images: [
  
    ]
  },
  {
    label: "Soft Skill",
    icon: <FaUserFriends size={24} />,
    color: "bg-yellow-500",
    angle: 126,
    description: "Kỹ năng giao tiếp và làm việc nhóm.",
    imageUrl: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
    details: [
      "Giao tiếp hiệu quả",
      "Giải quyết xung đột",
      "Tư duy phản biện và sáng tạo"
    ],
    images: [
       
    ]
  },
  {
    label: "Edit Video",
    icon: <FaVideo size={24} />,
    color: "bg-blue-500",
    angle: 198,
    description: "Chỉnh sửa video chuyên nghiệp bằng phần mềm hiện đại.",
    imageUrl: "https://cdn-icons-png.flaticon.com/512/2922/2922676.png",
    details: [
      "Adobe Premiere Pro",
      "CapCut",
      
    ],
    images: [
     cameraImg,capcutImg,prlImg
    ]
  }
];

const radius = 180;

const PentagonChart = () => {
  const [selectedSkill, setSelectedSkill] = useState(null);

  return (
    <section className="py-20 bg-white">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-800">My Core Skills</h2>
        <p className="text-gray-600 mt-2">
          Five key areas that define my media and communication expertise
        </p>
      </div>

      <div className="relative w-[500px] h-[500px] mx-auto">
        {/* Center icon */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white w-24 h-24 rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition duration-300 z-10">
          <FaUsers size={32} />
        </div>

        {/* Skill icons */}
        {skills.map((skill, index) => {
          const rad = (skill.angle * Math.PI) / 180;
          const x = radius * Math.cos(rad);
          const y = radius * Math.sin(rad);
          return (
            <div
              key={index}
              className="absolute"
              style={{
                top: `calc(50% + ${y}px)`,
                left: `calc(50% + ${x}px)`,
                transform: "translate(-50%, -50%)",
              }}
              onClick={() => setSelectedSkill(skill)}
            >
              <div
                className={`${skill.color} w-28 h-28 rounded-full shadow-md hover:scale-110 transition duration-300 text-white flex flex-col items-center justify-center text-center cursor-pointer relative group`}
              >
                {skill.icon}
                <p className="text-sm mt-2 font-semibold">{skill.label}</p>
                <span className="absolute bottom-full mb-2 px-2 py-1 text-xs bg-black text-white rounded opacity-0 group-hover:opacity-100 transition duration-300 whitespace-nowrap">
                  Ấn vào để xem chi tiết
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal */}
      {selectedSkill && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl max-w-2xl w-full shadow-xl transform animate-modalOpen relative max-h-[600px] overflow-y-auto">
            <button
              className="absolute top-3 right-3 text-gray-500 hover:text-red-500 text-xl font-bold"
              onClick={() => setSelectedSkill(null)}
              aria-label="Đóng"
            >
              ×
            </button>

            <h3 className="text-2xl font-bold mb-2 text-gray-800">{selectedSkill.label}</h3>
            <p className="text-gray-700 mb-4">{selectedSkill.description}</p>

            {/* Chi tiết kỹ năng */}
            {selectedSkill.details && (
              <div className="mb-4">
                <h4 className="text-lg font-semibold text-gray-800 mb-2">Chi tiết kỹ năng:</h4>
                <ul className="list-disc list-inside text-gray-700 space-y-1 text-sm">
                  {selectedSkill.details.map((detail, idx) => (
                    <li key={idx}>{detail}</li>
                  ))}
                </ul>
              </div>
            )}

       {/* Nhiệm vụ đã thực hiện */}
{selectedSkill.images && selectedSkill.images.length > 0 && (
  <div className="mb-4">
    <h4 className="text-lg font-semibold text-gray-800 mb-2">Nền tảng:</h4>
    <div className="flex flex-wrap gap-4 justify-center">
      {selectedSkill.images.map((imgSrc, idx) => (
        <img
          key={idx}
          src={imgSrc}
          alt={`${selectedSkill.label} ${idx + 1}`}
          className="w-[100px] h-[100px] object-contain rounded shadow"
        />
      ))}
    </div>
  </div>
)}

            {/* Ảnh đại diện */}
            
          </div>
        </div>
      )}
    </section>
  );
};

export default PentagonChart;
