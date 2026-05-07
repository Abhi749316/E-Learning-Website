import { Auth0Provider } from "@auth0/auth0-react";
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")).render(
  <Auth0Provider
    domain="dev-qjf1lcdrwux2bls0.us.auth0.com"
    clientId="Z3Mr9XbVS0v1o9IKdM7nH2oxAJ6Dcu1N"
    authorizationParams={{
      redirect_uri: window.location.origin,
    }}
  >
    <App />
  </Auth0Provider>
);
