import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  // StrictMode disabled to prevent double API calls in development
  // <React.StrictMode>
    <App />
  // </React.StrictMode>
);
