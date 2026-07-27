import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { Toaster } from "react-hot-toast";

import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <AuthProvider>
      <Toaster position="top-right"
        toastOptions={{
            style: {
                background: "#FFFFFF",
                color: "#0F172A",
                border: "1px solid #E2E8F0",
                borderRadius: "0.85rem",
                boxShadow: "0 8px 30px rgba(15,23,42,0.14)",
                fontWeight: 100,
                fontSize: "0.875rem",
            },
            success: {
                iconTheme: { primary: "#22C55E", secondary: "#FFFFFF" },
            },
            error: {
                iconTheme: { primary: "#EF4444", secondary: "#FFFFFF" },
            },
        }} />
      <App />
    </AuthProvider>
  </BrowserRouter>
);