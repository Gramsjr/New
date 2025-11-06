import React, { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
   <nav className="navbar">
    <div className="nav-container">
    <div className="nav-logo">N-TECH PORTAL</div>

    <div className={`nav-links ${isOpen ? "open" : ""}`}>
      <a href="Navbar.jsx" >Home</a>
      <a href="Courses.jsx" >Courses</a>
      <a href="#" >Dashboard</a>
    </div>

    <div className="nav-toggle" onClick={() => setIsOpen(!isOpen)}>
      <div className={`bar ${isOpen ? "open" : ""}`}></div>
      <div className={`bar ${isOpen ? "open" : ""}`}></div>
      <div className={`bar ${isOpen ? "open" : ""}`}></div>
    </div>
  </div>
</nav>

    </>
  );
};

export default Navbar;