import React, { useState } from "react";
import ProjectPopup from "../../Layout/Popup";

// Import hình ảnh dự án
import PharmacyImg from "../../../Assests/screen/phamacyapp.png";
import ChatappImg from "../../../Assests/screen/chatapp.png";
import SmartparkImg from "../../../Assests/screen/imagesmp.png";
import pp1Img from "../../../Assests/image/logo.png";
import pp11kImg from "../../../Assests/imageproject/p11.png";
import pp12kImg from "../../../Assests/imageproject/p12.png";
import pp13kImg from "../../../Assests/imageproject/p13.png";
import pp20kImg from "../../../Assests/imageproject/p20.png";
import pp21kImg from "../../../Assests/imageproject/p21.png";
import pp30kImg from "../../../Assests/imageproject/p30.png";
import pp40kImg from "../../../Assests/imageproject/p40.png";
import pp41kImg from "../../../Assests/imageproject/p41.png";
import pp42kImg from "../../../Assests/imageproject/p42.png";
import pp50kImg from "../../../Assests/imageproject/p50.png";
import pp51kImg from "../../../Assests/imageproject/p51.png";
import pp52kImg from "../../../Assests/imageproject/p52.png";
import pp53kImg from "../../../Assests/imageproject/p53.png";
import pp54kImg from "../../../Assests/imageproject/p54.png";
import pp55kImg from "../../../Assests/imageproject/p55.png";
import pp56kImg from "../../../Assests/imageproject/p56.png";
import pp57kImg from "../../../Assests/imageproject/p57.png";
const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
const [showImage, setShowImage] = useState(false);
  const appProjects = [
    {
      id: "photography",
      type: "media",
      title: "DONG NAM PROMOTION JSC",
      description:
        "Multi-platform media production and event management at DONG NAM PROMOTION JSC",
      intro:
        "A comprehensive communication initiative at DONG NAM PROMOTION JSC, combining event planning, social media strategy, and digital content creation to elevate institutional branding and engagement.",
      image: pp1Img, // thay PharmacyImg bằng ảnh ICC nếu có
      tags: [
        "Content Creation",
        "Event Planning",
        "TikTok",
        "Design",
        "Media Production",
      ],
      tasks: [
        "Manage and update content across the company’s websites",
        "Plan, execute, and monitor SMS marketing campaigns",
        "Prepare and present comprehensive reports and performance analyses (Show Report)",
        "Draft, develop, and propose business proposals (Proposals)",
        "Collaborate with internal departments to coordinate program preparation",
        "Work with vendors: request quotations, negotiate, and oversee deliverables",
        "Research, segment, and build customer databases tailored to each program",
        "Handle logistics preparation to ensure smooth program execution",
        "Directly coordinate, operate, and supervise program execution",
        "Oversee on-site implementation, ensuring quality and adherence to timelines",
        "Produce recap videos highlighting key moments and outcomes of managed programs",
      ],
      gallery: [
        {
          src: pp11kImg,
        },
        {
          src: pp12kImg,
        },
        {
          src: pp13kImg,
        },
      ],
    },
    ,
    {
      id: "photography",
      type: "media",

      title: "INFORMATION AND COMMUNICATION CENTER",
      description:
        "Multi-platform media production and event management at IUH",
      intro:
        "A comprehensive communication initiative at IUH, combining event planning, social media strategy, and digital content creation to elevate institutional branding and engagement.",
      image: pp20kImg, // thay PharmacyImg bằng ảnh ICC nếu có
      tags: [
        "Content Creation",
        "Event Planning",
        "TikTok",
        "Design",
        "Media Production",
      ],
      tasks: [
        "Planned and executed communication events (workshops, conferences, ceremonies) from ideation to logistics and reporting",
        "Developed and implemented multi-platform content strategies for social media",
        "Created concepts, scripts, and media content for television and digital channels.",
        "Coordinated with internal teams and local partners to ensure smooth execution.",
        "Managed supplier relationships for printing, design, and event production",
        "Produced short-form video content for TikTok, including a viral series reaching 2.2M views and 67k+ followers",
        "Drafted post-event reports and proposed improvements to optimize communication processes",
        " Organized and archived event photography and internal media assets",
      ],
      gallery: [
        {
          src: pp20kImg,
        },
        {
          src: pp21kImg,
        },
      ],
    },
    {
      id: "photography",
      type: "media",
      title: "RITA Company Limited",
      description:
        "Content production, livestream support, and digital marketing execution",
      intro:
        "Worked as a media and marketing assistant at RITA Company Limited, contributing to content creation, livestream setup, and campaign execution across social platforms.",
      image: pp30kImg, // thay bằng ảnh minh họa nếu có
      tags: [
        "Content Production",
        "Livestream",
        "Video Editing",
        "Social Media",
        "Marketing",
      ],
      tasks: [
        " Content production, design, video editing",
        "Support livestream sessions (set up lighting, sound, live corner, shopping cart)",
        "Social network site management (post articles, reel)",
        "Implement marketing plans, strategies, and initiatives recommended by superiors",
        "Report the performance of deployed campaigns. ",
      ],
    },
    {
      id: "photography",
      type: "media",
      image: pp40kImg, // thay
      title: "S.O.C CONSULTING COMPANY LIMITED",
      description:
        "Executed full-stack media campaigns for fashion and education startups, including content creation, social media growth, paid advertising, and livestream production.",
      intro:
        "Led creative media initiatives for emerging fashion and education brands, from ideation and proposal development to content execution and performance tracking. Delivered high-engagement TikTok content, optimized SEO articles, and supported livestreams with scripted video production.",
      tags: [
        "Content Creation",
        "Social Media Management",
        "SEO Writing",
        "PR & Copywriting",
        "TikTok Strategy",
        "Livestream Production",
        "Ad Campaigns",
        "Creative Proposals",
      ],
      tasks: [
        "Collaborated with teams to develop ideas and proposals based on client briefs",
        "Wrote PR articles, SEO content, and social posts for fashion and education start-up brands",
        "Managed and grew brand social media channels",
        "Executed targeted ad campaigns and tracked results",
        "Produced TikTok content (40k+ likes, 5k+ followers)",
        "Supported livestream production and wrote scripts for video and broadcast content",
      ],
      gallery: [
        {
          src: pp41kImg,
        },
        {
          src: pp42kImg,
        },
      ],
    },
    {
      id: "photography",
      type: "media",
      image: pp50kImg, // thay
      title: "Event",
      description:
        "Planned and executed multi-channel media campaigns tailored to specific objectives and audiences, combining strategic scripting, social media planning, and event coordination. Oversaw logistics, budgeting, and cross-functional collaboration to ensure seamless project delivery.",

      intro:
        "Led end-to-end campaign development from scripting and content planning to execution and performance tracking. Maintained consistent brand communication across platforms, coordinated with internal teams and external stakeholders, and managed technical and logistical aspects of events and organizational initiatives.",
      tags: [
        "Planning",
        "Decoration",
        "Product",
        "Charity",
        "Team building",
        "Photography",
        "Ad Campaigns",
        "Creative Proposals",
      ],
      tasks: [
        "Write scripts and detailed plans for multi-task campaigns",
        "Tailor each campaign to specific objectives and target audiences",
        "Ensure successful execution by following well-prepared scripts",
        "Develop social media content plans across various platforms",
        "Maintain consistent and engaging brand communication online",
        "Collaborate with cross-functional teams to develop cost estimates, arrange material procurement, prepare quotations, and ensure smooth project implementation",
        "Survey event venues and liaise with local stakeholders or authorities regarding event arrangements",
        "Plan event timelines, manage logistical arrangements, and estimate required budgets.",
        "Develop internal communication plans for organizational activities",
        "Handle technical and logistical arrangements",
      ],
      gallery: [
        {
          src: pp51kImg,
        },
        {
          src: pp52kImg,
        },
         {
          src: pp53kImg,
        },
         {
          src: pp54kImg,
        },
         {
          src: pp55kImg,
        }, {
          src: pp56kImg,
        },
         {
          src: pp57kImg,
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
            {/* Ảnh thumbnail */}
      <img
        src={project.image}
        alt={project.title}
        className="w-full h-48 object-cover cursor-pointer rounded-lg shadow-md"
        onClick={() => setShowImage(true)}
      />

      {/* Overlay ảnh lớn */}
      {showImage && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
          onClick={() => setShowImage(false)}
        >
          <img
            src={project.image}
            alt="Zoomed"
            className="max-w-[90%] max-h-[90%] rounded-lg shadow-2xl"
          />
        </div>
      )}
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
            Featured Projects
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Selected works in application development, design, and media
            production.
          </p>
          <div className="w-20 h-1 bg-blue-600 mx-auto mt-4"></div>
        </div>

        {/* Project groups */}
        {renderSection("Application Development", appProjects)}

        {/* You can enable this when needed */}
        {/* {renderSection("Media Projects", eventProjects)} */}
      </div>

      {/* Popup for detailed view */}
      <ProjectPopup
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

export default Projects;
