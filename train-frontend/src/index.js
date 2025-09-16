import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import ThemeProviderWrapper from "./theme";

const container = document.getElementById("root");
const root = createRoot(container);

root.render(
  <ThemeProviderWrapper>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </ThemeProviderWrapper>
);
