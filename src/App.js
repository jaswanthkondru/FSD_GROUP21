import React, { useState } from "react";

import Login from "./components/Login";
import AdminDashboard from "./components/AdminDashboard";
import StudentDashboard from "./components/StudentDashboard";

import { getCurrentUser } from "./utils/storage";

import "./App.css";

function App() {

  const [user, setUser] = useState(getCurrentUser());

  const [dark, setDark] = useState(
    JSON.parse(localStorage.getItem("dark")) || false
  );

  if (!user) {
    return <Login setUser={setUser} />;
  }

  return (

    <div className={dark ? "dark" : ""}>

      {user.role === "admin" ? (

        <AdminDashboard
          setUser={setUser}
          dark={dark}
          setDark={setDark}
        />

      ) : (

        <StudentDashboard
          user={user}
          setUser={setUser}
          dark={dark}
          setDark={setDark}
        />

      )}

    </div>
  );
}

export default App;