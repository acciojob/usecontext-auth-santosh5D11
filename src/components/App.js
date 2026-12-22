import React from "react";
import { AuthProvider } from "../context/AuthContext";
import Auth from "./Auth";

function App() {
  return (
    <AuthProvider>
      <div>
        <h1>Click on the checkbox to get authenticated</h1>
        <Auth />
      </div>
    </AuthProvider>
  );
}

export default App;
