import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { MovieProvider, PropsProvider } from "@contexts";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MovieProvider>
      <PropsProvider>
        <App />
      </PropsProvider>
    </MovieProvider>
  </StrictMode>
);
