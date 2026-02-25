import React from "react";
import DarkMode from "./DarkMode";

function Header({ title, logout, profile }) {

  return (
    <div className="header">

      <h2>{title}</h2>

      <div>
        {profile && (
          <button onClick={profile}>
            Profile
          </button>
        )}

        <DarkMode />

        <button onClick={logout}>
          Logout
        </button>
      </div>

    </div>
  );
}

export default Header;