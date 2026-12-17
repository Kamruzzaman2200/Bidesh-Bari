import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router-dom";
import { router } from "./routes/routes.jsx";
import { AuthProvider } from "./AuthProvider/AuthProvider.jsx";
import { ConsultancyProvider } from "./contexts/ConsultancyContext.jsx";
import { WebsitePreloader } from "./components/ui/Loader.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <ConsultancyProvider>
        <WebsitePreloader />
        <RouterProvider router={router} />
      </ConsultancyProvider>
    </AuthProvider>
  </StrictMode>
);
