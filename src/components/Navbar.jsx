import React from "react";



const scrollToSection = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

function Navbar() {
  return (
    <nav className="navbar">
       
          <div className="logo" onClick={() => scrollToSection("hero")}>
            <span className="logo-text">Maa</span>
          </div>
          <nav className="nav-links">
            <button onClick={() => scrollToSection("features")}>Features</button>
            <button onClick={() => scrollToSection("why")}>Why</button>
            <button onClick={() => scrollToSection("how-it-works")}>How it works</button>
            <button onClick={() => scrollToSection("pricing")}>Pricing</button>
            <button
              className="nav-cta"
              onClick={() => scrollToSection("contact")}
            >
              Contact
            </button>
          </nav>
       
    </nav>
  );
}

export default Navbar;