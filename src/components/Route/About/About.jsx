import React from "react";
import about from "../../../Assests/about.png"; // hoặc dùng ảnh từ public

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-16 fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left Image */}
            <div className="w-53 h-53 rounded-full bg-white/20 backdrop-blur-sm p-2 shadow-lg">
            <img
              src={about}
              alt="Huỳnh Ái Tường Vy"
              className="w-full h-full rounded-full object-cover"
            />
          </div>

      
          {/* Right Text */}
          <div className="flex flex-col justify-center md:max-w-xl h-full">
  <h3 className="text-2xl font-semibold text-gray-800 mb-4">
    Welcome to my portfolio!
  </h3>

  <p className="text-gray-700 mb-6 leading-relaxed">
    I'm <strong>Huỳnh Ái Tường Vy</strong> – a passionate and driven media professional with solid experience in <strong>content creation</strong>, <strong>event planning</strong>, and <strong>digital marketing</strong>. I thrive in fast-paced environments, excel in planning and organization, and transform ideas into impactful outcomes with precision and energy.
  </p>

  <p className="text-gray-700 mb-6 leading-relaxed">
    From planning multi-channel campaigns to producing vivid video content and managing large-scale events, I embrace challenges and always deliver results. I believe in clear communication, smooth collaboration, and strong team efforts to create meaningful marketing experiences.
  </p>

  <p className="text-gray-700 mb-8 leading-relaxed">
    Let's make something <strong>bold</strong>, <strong>engaging</strong> and <strong>unforgettable</strong> — together.
  </p>

  {/* Skills List */}
  <div className="grid grid-cols-2 gap-4">
    {[
      "Content Creation",
      "Event Planning",
      "Video Production & Editing",
      "Social Media Strategy",
      "Creative Direction",
      "Teamwork & Communication",
    ].map((skill, index) => (
      <div key={index} className="flex items-center">
        <div className="w-4 h-4 bg-blue-500 rounded-full mr-3"></div>
        <span className="text-gray-700">{skill}</span>
      </div>
    ))}
  </div>
</div>

        </div>
      </div>
    </section>
  );
};

export default About;
