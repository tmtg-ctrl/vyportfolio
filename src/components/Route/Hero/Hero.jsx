import React, { useState, useEffect } from "react";
import avatar from "../../../Assests/avatar.png"; // hoặc dùng ảnh từ public

const Hero = () => {
const fullText = "Social Media Strategy, Event Planning, Creative Design & Video Editing ";

  const [displayedText, setDisplayedText] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < fullText.length) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + fullText.charAt(index));
        setIndex((prev) => prev + 1);
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [index, fullText]);

  return (
    <section
      id="home"
        className="bg-gradient-to-b from-[#C471ED] via-[#F64F59] to-[#12C2E9] text-white min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          {/* Ảnh bên trái */}
          <div className="w-53 h-53 rounded-full bg-white/20 backdrop-blur-sm p-2 shadow-lg">
            <img
              src={avatar}
              alt="Huỳnh Ái Tường Vy"
              className="w-full h-full rounded-full object-cover"
            />
          </div>

          {/* Right Content */}
          <div className="text-center md:text-left max-w-2xl">
            <h1 className="text-4xl md:text-4xl font-bold mb-4 text-white">
              Huỳnh Ái Tường Vy
            </h1>
            <div className="text-lg md:text-2xl text-blue-100 mb-6 font-semibold whitespace-nowrap">
              {displayedText}
              <span className="text-blue-400 animate-blink">|</span>
            </div>
            <p className="text-lg md:text-xl mb-8 text-white/90 leading-relaxed">
              I build impactful media experiences through social media strategy,
              event planning, creative design, and professional video editing.
              With a creative mindset and multidisciplinary skills, I help
              individuals and brands express their identity, connect with their
              audience, and deliver meaningful digital content.
            </p>

            <div className="flex flex-col md:flex-row justify-center md:justify-start gap-4">
              <a
                href="#projects"
                className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold transition duration-300"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3 rounded-lg font-semibold transition duration-300"
              >
                Contact Me
              </a>
              <a
                href="/CV-HuynhAiTuongVy.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-8 py-3 rounded-lg font-semibold transition duration-300 hover:brightness-110 hover:shadow-lg"
              >
                My CV
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
