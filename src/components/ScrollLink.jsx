import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

/**
 * Drop-in replacement for react-router-hash-link compatible with React Router v7
 * and React 19 without legacy peer dependency overrides on Vercel.
 */
const ScrollLink = ({
  to,
  smooth = true,
  children,
  className = "",
  onClick,
  ...props
}) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleClick = (e) => {
    if (onClick) onClick(e);
    if (e.defaultPrevented) return;

    const [pathPart, hashPart] = to.split("#");
    const targetPath = pathPart || "/";

    if (hashPart) {
      e.preventDefault();
      const scrollToTarget = () => {
        const el = document.getElementById(hashPart);
        if (el) {
          el.scrollIntoView({ behavior: smooth ? "smooth" : "auto" });
        }
      };

      if (location.pathname === targetPath) {
        scrollToTarget();
      } else {
        navigate(targetPath);
        setTimeout(scrollToTarget, 80);
      }
    }
  };

  return (
    <a href={to} onClick={handleClick} className={className} {...props}>
      {children}
    </a>
  );
};

export default ScrollLink;
