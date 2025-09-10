import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { BiMenuAltLeft } from "react-icons/bi";
import { navItems } from "../../static/data";
import styles from "../../styles/styles";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeHeading, setActiveHeading] = useState(null);

  // Detect scroll to apply shadow
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 70);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll to section and set active
  const handleNavClick = (e, item, index) => {
    e.preventDefault();
    setActiveHeading(index);
    setMobileMenuOpen(false);

    if (item.url === "#hero") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const target = document.querySelector(item.url);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <>
      {/* Desktop Header */}
      <div
        className={`${
          isScrolled ? "shadow-sm fixed top-0 left-0 z-10" : ""
        } transition hidden 800px:flex justify-around items-center w-full bg-[#f0f9ff] h-[100px]`}
      >
        <div className="text-3xl font-bold text-blue-600">Portfolio</div>
        <div className={`${styles.noramlFlex}`}>
          <ul className="flex space-x-8 text-gray-700 font-medium">
            {navItems.map((item, index) => (
              <li key={index}>
                <Link
                  to={item.url}
                  onClick={(e) => handleNavClick(e, item, index)}
                  className={`hover:text-blue-500 transition ${
                    activeHeading === index ? "text-blue-600 font-semibold" : ""
                  }`}
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Mobile Header */}
      <div className="flex 800px:hidden items-center justify-between w-full h-[70px] px-4 bg-[#f0f9ff] shadow-sm fixed top-0 left-0 z-10">
        <div className="text-2xl font-bold text-blue-600">Portfolio</div>
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          <BiMenuAltLeft size={30} />
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="800px:hidden fixed top-[70px] left-0 w-full bg-white shadow-md z-20">
          <ul className="flex flex-col items-start px-4 py-2 space-y-2 text-gray-700 font-medium">
            {navItems.map((item, index) => (
              <li key={index}>
                <Link
                  to={item.url}
                  onClick={(e) => handleNavClick(e, item, index)}
                  className={`py-2 px-2 block ${
                    activeHeading === index ? "text-blue-500 font-semibold" : "text-black"
                  }`}
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
};

export default Header;
