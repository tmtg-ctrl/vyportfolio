import React, { useState } from "react";
import ProjectPopup from "../../Layout/Popup";

// Import hình ảnh dự án
import PharmacyImg from "../../../Assests/screen/phamacyapp.png";
import ChatappImg from "../../../Assests/screen/chatapp.png";
import SmartparkImg from "../../../Assests/screen/imagesmp.png";
import logoImg from "../../../Assests/image/logo.png";
import product1kImg from "../../../Assests/imageproject/DSC04015.jpg";
import product2kImg from "../../../Assests/imageproject/DSC04019.jpg";
import product3kImg from "../../../Assests/imageproject/fashion.png";
import product4kImg from "../../../Assests/imageproject/thamquan.jpg";
import product5kImg from "../../../Assests/imageproject/daibieu.jpg";
import product6kImg from "../../../Assests/imageproject/chibi.png";
import product7kImg from "../../../Assests/imageproject/KV_Final.png";
import product8kImg from "../../../Assests/imageproject/bg.jpg";
import product9kImg from "../../../Assests/imageproject/edit.jpg";
const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const appProjects = [
  {
  id: "icc",
  type: "socialmedia",
  title: "DONG NAM PROMOTION JSC",
  description: "Multi-platform media production and event management at DONG NAM PROMOTION JSC",
  intro:
    "A comprehensive communication initiative at DONG NAM PROMOTION JSC, combining event planning, social media strategy, and digital content creation to elevate institutional branding and engagement.",
  image: logoImg, // thay PharmacyImg bằng ảnh ICC nếu có
  tags: ["Content Creation", "Event Planning", "TikTok", "Design", "Media Production"],
  tasks: [
    'Manage and update content across the company’s websites',
    'Plan, execute, and monitor SMS marketing campaigns',
    'Prepare and present comprehensive reports and performance analyses (Show Report)',
    'Draft, develop, and propose business proposals (Proposals)',
    'Collaborate with internal departments to coordinate program preparation',
    'Work with vendors: request quotations, negotiate, and oversee deliverables',
    'Research, segment, and build customer databases tailored to each program',
    'Handle logistics preparation to ensure smooth program execution',
    'Directly coordinate, operate, and supervise program execution',
    'Oversee on-site implementation, ensuring quality and adherence to timelines',
    'Produce recap videos highlighting key moments and outcomes of managed programs',

  ],
  
},

    {
  id: "soc-consulting",
  type: "socialmedia",
  title: "S.O.C Consulting Company Limited",
  description: "Content creation, social media management, and digital campaigns for fashion and education startups",
  intro:
    "Worked as a media and content strategist at S.O.C Consulting, supporting startup brands in fashion and education through creative storytelling, digital marketing, and social media growth.",
  image: "SOCImg", // thay bằng ảnh minh họa nếu có
  tags: ["Content Writing", "SEO", "TikTok", "Livestream", "Social Media", "PR"],
  tasks: [
    "Collaborated with internal teams to develop ideas and proposals based on client briefs",
    "Wrote PR articles, SEO-optimized blog posts, and engaging social media content for fashion and education startups",
    "Managed and grew brand social media channels across Facebook, Instagram, and TikTok",
    "Executed targeted ad campaigns and tracked performance metrics to optimize results",
    "Produced TikTok content with over 40,000 likes and 5,000+ followers",
    "Supported livestream production and wrote scripts for video and broadcast content",
  ],
  demo: "https://www.tiktok.com/@tttttvvy", // hoặc link dự án nếu có
  github: null
}
,
   {
  id: "rita-company",
  type: "media",
  title: "RITA Company Limited",
  description: "Content production, livestream support, and digital marketing execution",
  intro:
    "Worked as a media and marketing assistant at RITA Company Limited, contributing to content creation, livestream setup, and campaign execution across social platforms.",
  image: "RitaImg", // thay bằng ảnh minh họa nếu có
  tags: ["Content Production", "Livestream", "Video Editing", "Social Media", "Marketing"],
  tasks: [
    "Produced digital content including graphics, videos, and promotional materials",
    "Edited video content for social media and internal communications",
    "Supported livestream sessions by setting up lighting, sound systems, live corner, and shopping cart integration",
    "Managed social media platforms by posting articles, reels, and updates",
    "Implemented marketing plans and initiatives as directed by supervisors",
    "Tracked and reported performance metrics of deployed campaigns",
  ],
  demo: null, // nếu có link TikTok, livestream hoặc landing page thì thêm vào đây
  github: null
},


  ];

 
  const eventProjects = [
     {
  id: "planning",
  type: "strategy",
  title: "Campaign Planning & Content Strategy",
  description: "Multi-channel campaign planning and social media content development",
  intro:
    "Led the planning and execution of multi-task campaigns, ensuring strategic alignment with brand goals and audience expectations. Developed content frameworks and maintained consistent brand messaging across platforms.",
  image: "PlanningImg", // thay bằng ảnh minh họa nếu có
  tags: ["Campaign Strategy", "Content Planning", "Social Media", "Script Writing", "Brand Communication"],
  tasks: [
    "Wrote scripts and detailed plans for multi-task campaigns across digital and offline channels",
    "Tailored each campaign to meet specific objectives and target audience profiles",
    "Ensured successful execution by following well-prepared and structured scripts",
    "Developed social media content calendars and platform-specific strategies",
    "Maintained consistent and engaging brand communication across all online touchpoints",
  ],
  demo: null,
  github: null
},{
  id: "decor",
  type: "event",
  title: "DECOR Project Coordination",
  description: "Interior styling and event setup with cross-functional collaboration",
  intro:
    "Worked on decor and styling projects, supporting cross-functional teams in planning, budgeting, and execution. Ensured smooth implementation from concept to completion.",
  image: "DecorImg", // thay bằng ảnh minh họa nếu có
  tags: ["Project Coordination", "Decor Setup", "Logistics", "Budgeting", "Procurement"],
  tasks: [
    "Collaborated with cross-functional teams to develop cost estimates and project timelines",
    "Arranged material procurement and coordinated supplier communication",
    "Prepared quotations and ensured alignment with client expectations",
    "Supported decor setup for events, including layout planning and visual styling",
    "Ensured smooth project implementation through detailed planning and on-site coordination",
  ],
  demo: null,
  github: null
},
    {
  id: "videoediting",
  type: "media",
  title: "Quay & Biên Tập Video ",
  description: "Quay phim và biên tập video highlight cho sự kiện",
  intro:
    "Dự án quay và biên tập video tổng hợp các khoảnh khắc nổi bật trong sự kiện, sử dụng hiệu ứng chuyển cảnh, âm thanh và kỹ thuật dựng chuyên nghiệp.",
  image:  product9kImg,
  tags: ["Premiere", "Capcut", "Quay phim", "Dựng video"],
  tasks: [
    "Ghi hình các phân cảnh trong sự kiện, sản phẩm truyền thông ",
    "Chọn lọc và cắt ghép các đoạn video nổi bật",
    "Thêm hiệu ứng, chỉnh sửa video",
    "Xuất video chất lượng cao cho nhiều nền tảng (YouTube, Facebook, trình chiếu)",
    "Tối ưu ánh sáng, màu sắc và bố cục hình ảnh trong quá trình hậu kỳ"
  ],
  gallery: [
    { src: "https://www.youtube.com/embed/gMRdD8M2gR8", caption: "Video sự kiện 1", type: "video" },
    { src: "https://www.youtube.com/embed/plPeTFQFyns", caption: "Video sự kiện 2", type: "video" },
    { src: "https://www.youtube.com/embed/IKnT34TA5KQ", caption: "Video sự kiện 3", type: "video" }
  ]
},{
  id: "charity",
  type: "event",
  title: "Charity Event Planning & Coordination",
  description: "Venue scouting, stakeholder liaison, and logistics management for community-driven charity events",
  intro:
    "Supported the planning and execution of charity events by coordinating with local stakeholders, managing logistics, and ensuring smooth operations from start to finish.",
  image: "CharityImg", // thay bằng ảnh minh họa từ sự kiện nếu có
  tags: ["Event Planning", "Community Engagement", "Logistics", "Budgeting", "Stakeholder Coordination"],
  tasks: [
    "Surveyed and evaluated event venues to ensure suitability and accessibility",
    "Liaised with local stakeholders and authorities to secure permissions and coordinate arrangements",
    "Planned detailed event timelines and schedules to align with campaign goals",
    "Managed logistical arrangements including equipment, transportation, and on-site setup",
    "Estimated and tracked required budgets to ensure cost-effective execution",
  ],
  demo: null,
  github: null
},{
  id: "photography",
  type: "media",
  title: "Photography & Visual Documentation",
  description: "Event photography, brand storytelling, and internal media archiving",
  intro:
    "Captured impactful moments through photography, supporting brand communication, event coverage, and internal media documentation. Delivered high-quality visuals that enhanced storytelling across platforms.",
  image: "PhotographyImg", // thay bằng ảnh minh họa nếu có
  tags: ["Event Photography", "Visual Storytelling", "Media Archiving", "Brand Identity"],
  tasks: [
    "Photographed key events, workshops, and ceremonies for institutional and promotional use",
    "Created visual assets that aligned with brand identity and campaign goals",
    "Captured candid and staged shots to support storytelling across social media and internal channels",
    "Edited and curated photo collections for publication and archival purposes",
    "Collaborated with media teams to ensure consistent visual tone and quality",
    "Maintained organized archives of media assets for future reuse and reference",
  ],
  demo: null, // nếu có album ảnh hoặc Behance link thì thêm vào đây
  github: null
},


    {
      id: "photography",
      type: "media",
      title: "Photography Showcase",
      description: "Hình ảnh sự kiện và các dự án đã tham gia",

      image: product2kImg,
      tags: ["Lightroom", "Canon", "Retouch"],
      tasks: [
        "Lên kế hoạch chụp ảnh theo yêu cầu khách hàng (chân dung, sản phẩm, sự kiện)",
        "Chuẩn bị thiết bị: máy ảnh Canon/Sony, đèn chiếu, phông nền, đạo cụ",
        "Chọn địa điểm và bố trí ánh sáng phù hợp cho từng bối cảnh",
        "Thực hiện chụp ảnh chân dung và sản phẩm theo concept đã thống nhất",
        "Ghi lại khoảnh khắc nổi bật trong sự kiện: phát biểu, tương tác, sân khấu",
        "Chỉnh màu và ánh sáng bằng Lightroom để tạo cảm xúc thị giác",
        "Retouch chi tiết bằng Photoshop: da, sản phẩm, hậu cảnh",
        "Sắp xếp bố cục ảnh và xuất file theo định dạng yêu cầu",
      ],
      gallery: [
        {
          src: product1kImg,
          caption:
            "Kỷ niệm 80 năm thành lập nước Cộng hòa Xã hội Chủ nghĩa Việt Nam 2/9/1945 – Đông Tháp", type: "image"
        },
        {
          src: product2kImg,
          caption:
            "Kỷ niệm 80 năm thành lập nước Cộng hòa Xã hội Chủ nghĩa Việt Nam 2/9/1945 – Đông Tháp", type: "image"
        },
        {
          src: product3kImg,
          caption: "IUH Fashion Show 2023 - ĐHCN TP. Hồ Chí Minh", type: "image"
        },
        {
          src: product4kImg,
          caption:
            "Giới thiệu Đại biểu Đoàn đánh giá Chương trình AUN 2023 - ĐHCN TP. Hồ Chí Minh", type: "image"
        },
        {
          src: product5kImg,
          caption:
            "Đoàn đánh giá Chương trình AUN 2023 tham quan cơ sở vật chất - ĐHCN TP. Hồ Chí Minh", type: "image"
        },
      ],
    },
  ];

  const renderSection = (title, projects) => (
    <div className="mb-16">
      <h3 className="text-2xl font-bold text-gray-800 mb-6">{title}</h3>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-lg overflow-hidden"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h4 className="text-xl font-semibold text-gray-800 mb-2">
                {project.title}
              </h4>
              <p className="text-gray-600 mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <button
                onClick={() => setSelectedProject(project)}
                className="text-blue-600 hover:text-blue-700 font-semibold"
              >
                Xem thêm →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <section id="projects" className="py-20 bg-gray-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Dự Án Đã Tham Gia
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Các dự án tiêu biểu trong lĩnh vực phát triển ứng dụng, thiết kế và
            media
          </p>
          <div className="w-20 h-1 bg-blue-600 mx-auto mt-4"></div>
        </div>

        {/* Các nhóm dự án */}
        {renderSection("Phát triển ứng dụng", appProjects)}
     
        {renderSection("Media", eventProjects)}

        <div className="text-center mt-12">
          <a
            href="#"
            className="inline-flex items-center text-blue-600 hover:text-blue-700 font-semibold"
          >
            Xem tất cả dự án →
          </a>
        </div>
      </div>
      <ProjectPopup
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

export default Projects;
