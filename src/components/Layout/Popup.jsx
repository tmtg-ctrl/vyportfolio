import React, { useState } from "react";

const ProjectPopup = ({ project, onClose }) => {
  const [zoomedImage, setZoomedImage] = useState(null);

  if (!project) return null;

  return (
    <>
      {/* Zoomed image overlay */}
      {zoomedImage && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-[999]"
          onClick={() => setZoomedImage(null)}
        >
          <img
            src={zoomedImage}
            alt="Zoomed"
            className="max-w-[90%] max-h-[90%] rounded-lg shadow-2xl"
          />
        </div>
      )}

      {/* Main popup */}
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
        <div className="relative">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 bg-white text-gray-700 hover:text-red-500 rounded-full w-10 h-10 flex items-center justify-center shadow-lg z-50 transition duration-200"
            aria-label="Close popup"
          >
            &times;
          </button>

          {/* Popup content */}
          <div className="bg-white rounded-xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 relative animate-fade-in">
            {/* Cover image */}
            <img
              src={project.image}
              alt={project.title}
              className="w-full max-h-[400px] object-contain rounded mb-6 cursor-pointer transition hover:scale-105"
              onClick={() => setZoomedImage(project.image)}
            />

            {/* Title */}
            <h3 className="text-2xl font-bold text-gray-800 mb-2">
              {project.title}
            </h3>

            {/* Intro */}
            {project.intro && (
              <p className="text-gray-700 mb-4">
                <span className="font-semibold text-gray-800">
                  Project Introduction:
                </span>{" "}
                {project.intro}
              </p>
            )}

            {/* Description */}
            <p className="text-gray-600 mb-4">{project.description}</p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tags?.map((tag, i) => (
                <span
                  key={i}
                  className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Tasks */}
            {project.tasks && (
              <div className="mt-4">
                <h4 className="text-lg font-semibold text-gray-800 mb-2">
                  Key Responsibilities:
                </h4>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  {project.tasks.map((task, index) => (
                    <li key={index}>{task}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Media gallery */}
            {project.type === "media" && project.gallery && (
              <div className="mt-6">
                <h4 className="text-lg font-semibold text-gray-800 mb-2">
                  Project Media:
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  {project.gallery.map((item, index) => (
                    <div key={index}>
                      {item.type === "video" ? (
                        <div className="aspect-video w-full rounded overflow-hidden shadow mb-2">
                          <iframe
                            src={item.src.replace("youtu.be/", "www.youtube.com/embed/")}
                            title={`Video ${index + 1}`}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="w-full h-full"
                          ></iframe>
                          <p className="text-sm text-gray-600 text-center">
                            {item.caption}
                          </p>
                        </div>
                      ) : (
                        <>
                          <img
                            src={item.src}
                            alt={`Media ${index + 1}`}
                            className="w-full max-h-[250px] object-contain rounded shadow mb-2 cursor-pointer transition hover:scale-105"
                            onClick={() => setZoomedImage(item.src)}
                          />
                          <p className="text-sm text-gray-600 text-center">
                            {item.caption}
                          </p>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Design gallery */}
            {project.type === "design" && project.gallery && (
              <div className="mt-6">
                <h4 className="text-lg font-semibold text-gray-800 mb-2">
                  Design Files:
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  {project.gallery.map((item, index) => (
                    <div key={index}>
                      <img
                        src={item.src}
                        alt={`Design ${index + 1}`}
                        className="w-full max-h-[250px] object-contain rounded shadow mb-2 cursor-pointer transition hover:scale-105"
                        onClick={() => setZoomedImage(item.src)}
                      />
                      <p className="text-sm text-gray-600 text-center">
                        {item.caption}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Development links */}
            {project.type === "development" && (
              <div className="mt-6">
                <h4 className="text-lg font-semibold text-gray-800 mb-2">
                  Project Links:
                </h4>
                <div className="flex flex-col gap-2">
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      🌐 Live Demo
                    </a>
                  )}
                  {project.github?.web && (
                    <a
                      href={project.github.web}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      💻 Web Source Code
                    </a>
                  )}
                  {project.github?.mobile && (
                    <a
                      href={project.github.mobile}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      📱 Mobile Source Code
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default ProjectPopup;
