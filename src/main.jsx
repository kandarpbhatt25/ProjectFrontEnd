import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";

// ✅ Auth and Google OAuth Providers
import { AuthProvider } from "./components/AuthContext.jsx";
import { WordCountProvider } from "./components/WordCountContext.jsx";
import { NotificationProvider } from "./components/NotificationContext.jsx";
import { GoogleOAuthProvider } from "@react-oauth/google";

const root = createRoot(document.getElementById("root"));

// ✅ Replace with your actual Google Client ID
const GOOGLE_CLIENT_ID = "861427071065-r1ruiohv437mkcjsc4bdjsv6n6q22elo.apps.googleusercontent.com";

root.render(
  <StrictMode>
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <BrowserRouter>
        <AuthProvider>
          <WordCountProvider>
            <NotificationProvider>
              <App />
            </NotificationProvider>
          </WordCountProvider>
        </AuthProvider>
      </BrowserRouter>
    </GoogleOAuthProvider>
  </StrictMode>
);
