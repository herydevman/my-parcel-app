import React from "react";
import ReactDOM from "react-dom/client"; // note le `/client`
import { App } from "./App";

const root = ReactDOM.createRoot(document.getElementById("root")!); // ! = non null assertion
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);