import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { Auth0Provider } from "@auth0/auth0-react";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Auth0Provider
      domain="dev-7wi37wclnq6k4yie.us.auth0.com"
      clientId="pb7zziEd6EXg5nbK8FwR5HXQImHMH6fr"
      redirectUrl={window.location.origin}
    >
      <App />
    </Auth0Provider>
  </StrictMode>
);
