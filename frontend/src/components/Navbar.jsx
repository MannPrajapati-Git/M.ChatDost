// import React from "react";
// import { NavLink } from "react-router-dom";
// import "./Navbar.css";

// export default function Navbar() {
//   return (
//     <nav className="navbar">
//       <NavLink to="/home" className="logo">
//         M.ChatDost
//       </NavLink>

//       <div className="nav-links">
//         <NavLink to="/home" className="nav-link">
//           Home
//         </NavLink>
//         <NavLink to="/about" className="nav-link">
//           About
//         </NavLink>
//       </div>
//     </nav>
//   );
// }



import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
const [open, setOpen] = useState(false);

// Close menu on route change or resize to desktop
useEffect(() => {
const onResize = () => {
if (window.innerWidth > 768) setOpen(false);
};
window.addEventListener("resize", onResize);
return () => window.removeEventListener("resize", onResize);
}, []);

// Optionally close on Escape
useEffect(() => {
const onKey = (e) => {
if (e.key === "Escape") setOpen(false);
};
window.addEventListener("keydown", onKey);
return () => window.removeEventListener("keydown", onKey);
}, []);

// Close menu after clicking a link (in mobile)
const handleNavClick = () => setOpen(false);

return (
<nav className="navbar">
<div className="navbar__left">
<NavLink to="/home" className="logo" onClick={handleNavClick}>
{/* Optional badge/icon: <span className="logo-badge">🤖</span> */}
M.ChatDost
</NavLink>
</div>

  {/* Hamburger (visible only on mobile via CSS) */}
  <button
    className="hamburger"
    aria-label="Toggle menu"
    aria-expanded={open}
    onClick={() => setOpen((v) => !v)}
  >
    {/* Simple icon (can replace with SVG) */}
    ☰
  </button>

  <div className={`nav-links ${open ? "open" : ""}`}>
    <NavLink
      to="/home"
      className={({ isActive }) =>
        `nav-link ${isActive ? "active" : ""}`
      }
      onClick={handleNavClick}
    >
      Home
    </NavLink>
    <NavLink
      to="/about"
      className={({ isActive }) =>
        `nav-link ${isActive ? "active" : ""}`
      }
      onClick={handleNavClick}
    >
      About
    </NavLink>

    {/* Example CTA on the right (optional)
    <button className="nav-cta" onClick={handleNavClick}>
      Get Pro
    </button>
    */}
  </div>
</nav>
);
}