import React, { useRef, useState } from "react";
import ScrollLink from "./ScrollLink";
import menuBlack from "../assets/images/menu-black.png";
import arrowIcon from "../assets/images/arrow-icon.png";
import arrowIconDark from "../assets/images/arrow-icon-dark.png";
import headerBgColor from "../assets/images/header-bg-color.png";

const Navbar = () => {
  const [isHovered, setIsHovered] = useState(false);
  const mobileMenuRef = useRef(null);

  const closeMobileMenu = () => {
    if (mobileMenuRef.current) {
      mobileMenuRef.current.open = false;
    }
  };

  const navLinks = (onSelect) => (
    <>
      <li>
        <ScrollLink smooth to="/#home" onClick={onSelect} className="hover:text-[#7081C8] transition">
          Home
        </ScrollLink>
      </li>
      <li>
        <ScrollLink smooth to="/#about" onClick={onSelect} className="hover:text-[#7081C8] transition">
          About Me
        </ScrollLink>
      </li>
      <li>
        <ScrollLink smooth to="/#projects" onClick={onSelect} className="hover:text-[#7081C8] transition">
          Projects
        </ScrollLink>
      </li>
      <li>
        <ScrollLink smooth to="/#education" onClick={onSelect} className="hover:text-[#7081C8] transition">
          Education
        </ScrollLink>
      </li>
      <li>
        <ScrollLink smooth to="/#contact" onClick={onSelect} className="hover:text-[#7081C8] transition">
          Contact Me
        </ScrollLink>
      </li>
    </>
  );

  return (
    <>
      <div className="fixed top-0 right-0 w-11/12 -z-10 translate-y-[-80%] pointer-events-none">
        <img src={headerBgColor} alt="Header background" className="w-full" />
      </div>

      <nav className="w-full fixed top-0 left-0 px-5 lg:px-8 xl:px-[8%] 2xl:px-[15.5%] flex items-center justify-between py-3.5 z-40 bg-white/85 backdrop-blur-md border-b border-gray-100/80">
        <div className="w-full max-w-[1600px] mx-auto flex items-center justify-between">
          <ScrollLink smooth to="/#home" className="flex items-center">
            <h2 className="text-2xl lg:text-3xl font-bold">
              Ridoy<span className="text-3xl text-green-500">.</span>
            </h2>
          </ScrollLink>

          <ul className="hidden lg:flex items-center gap-6 lg:gap-8 rounded-full px-10 py-2.5 bg-white/70 border border-gray-200/70 shadow-sm list-none">
            {navLinks(undefined)}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="/Mohin_Ridoy_Full_Stack_Developer_Resume.pdf"
              download="Mohin_Ridoy_Full_Stack_Developer_Resume.pdf"
              className="hidden lg:flex items-center gap-3 text-sm rounded-full border border-gray-500 ml-4 hover:bg-[#7081C8] hover:border-[#7081C8] hover:text-white px-7 py-2.5 transition"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              Resume{" "}
              <img
                src={isHovered ? arrowIconDark : arrowIcon}
                className="w-3"
                alt="Arrow icon"
              />
            </a>

            <div className="lg:hidden">
              <details ref={mobileMenuRef} className="relative">
                <summary className="list-none cursor-pointer">
                  <div className="p-2 rounded-lg hover:bg-gray-100 transition">
                    <img src={menuBlack} alt="Menu" className="w-6" />
                  </div>
                </summary>

                <div className="absolute right-0 mt-4 w-[82vw] max-w-sm bg-white rounded-2xl shadow-xl border border-gray-100 p-6">
                  <ul className="flex flex-col gap-5 text-lg font-medium text-gray-700 list-none">
                    {navLinks(closeMobileMenu)}
                    <li className="pt-2 border-t border-gray-100">
                      <a
                        href="/Mohin_Ridoy_Full_Stack_Developer_Resume.pdf"
                        download="Mohin_Ridoy_Full_Stack_Developer_Resume.pdf"
                        onClick={closeMobileMenu}
                        className="inline-flex items-center gap-2 text-base font-semibold text-[#7081C8]"
                      >
                        Download Resume
                      </a>
                    </li>
                  </ul>
                </div>
              </details>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
