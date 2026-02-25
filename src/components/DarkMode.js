import React from "react";

function DarkMode({ dark, setDark }) {

  const toggle = () => {
    setDark(!dark);
    localStorage.setItem("dark", !dark);
  };

  return (
    <button onClick={toggle} className="dark-btn">
      {dark ? "☀️ Light" : "🌙 Dark"}
    </button>
  );
}

export default DarkMode;