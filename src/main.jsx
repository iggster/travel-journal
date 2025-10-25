import { createElement, StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

const root = createRoot(document.getElementById("root"));
const reactElement = <h1>proof</h1>;
console.log("The  react  element: " + reactElement);

root.render(reactElement);
//createRoot(document.getElementById("root")).render(<App />);
