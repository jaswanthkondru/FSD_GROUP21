import React, { useState } from "react";
import { getUsers, saveUsers, saveUser } from "../utils/storage";

function Login({ setUser }) {

  const [signup, setSignup] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [role, setRole] = useState("user"); // user = student

  /* SIGNUP */
  const handleSignup = () => {

    if (!name || !email || !pass)
      return alert("Fill all fields");

    const users = getUsers();

    if (users.find(u => u.email === email))
      return alert("User already exists");

    users.push({
      id: Date.now(),
      name,
      email,
      pass,
      role
    });

    saveUsers(users);

    alert("Account Created Successfully");

    setSignup(false);
    clear();
  };

  /* LOGIN */
  const handleLogin = () => {

    const users = getUsers();

    const user = users.find(
      u =>
        u.email === email &&
        u.pass === pass &&
        u.role === role   // 👈 role check added
    );

    if (!user)
      return alert("Invalid Login or Wrong Role");

    saveUser(user);
    setUser(user);
  };

  const clear = () => {
    setName("");
    setEmail("");
    setPass("");
    setRole("user");
  };

  return (
    <div className="login-page">

      <div className="login-card">

        <h2>📚 Library System</h2>

        <p className="sub-text">
          {signup ? "Create Account" : "Sign In"}
        </p>

        {/* NAME (Only Signup) */}
        {signup && (
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={e => setName(e.target.value)}
          />
        )}

        {/* EMAIL */}
        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        {/* PASSWORD */}
        <input
          type="password"
          placeholder="Password"
          value={pass}
          onChange={e => setPass(e.target.value)}
        />

        {/* ROLE (Both Login & Signup) */}
        <select
          value={role}
          onChange={e => setRole(e.target.value)}
        >
          <option value="user">Student</option>
          <option value="admin">Admin</option>
        </select>

        {/* BUTTON */}
        <button onClick={signup ? handleSignup : handleLogin}>
          {signup ? "Create Account" : "Sign In"}
        </button>

        {/* SWITCH */}
        <p
          className="switch-text"
          onClick={() => setSignup(!signup)}
        >
          {signup
            ? "Already have account? Login"
            : "New user? Create account"}
        </p>

      </div>

    </div>
  );
}

export default Login;