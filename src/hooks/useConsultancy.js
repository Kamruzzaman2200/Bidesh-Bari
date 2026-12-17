import { useContext } from "react";
import { ConsultancyContext } from "../contexts/consultancyContextObject";

export const useConsultancy = () => {
  const ctx = useContext(ConsultancyContext);
  if (!ctx) {
    throw new Error("useConsultancy must be used within ConsultancyProvider");
  }
  return ctx;
};
