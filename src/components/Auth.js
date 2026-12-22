import React from "react";
import { useAuth } from "../context/AuthContext";

function Auth() {
  const { isAuthenticated, toggleAuth } = useAuth();

  return (
    <div>
      <h3>
        {isAuthenticated
          ? "You are now authenticated, you can proceed!"
          : "You are not authenticated."}
      </h3>
      <label>
        <input
          type="checkbox"
          checked={isAuthenticated}
          onChange={(e) => toggleAuth(e.target.checked)}
        />
        I'm not a robot
      </label>
    </div>
  );
}

export default Auth;
