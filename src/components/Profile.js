import React from "react";
import { getUser } from "../utils/storage";

function Profile() {

  const user = getUser();

  return (
    <div className="profile">

      <h3>Profile</h3>

      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
      <p>Role: {user.role}</p>

    </div>
  );
}

export default Profile;