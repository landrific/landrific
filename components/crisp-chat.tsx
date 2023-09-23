"use client";

import { useEffect } from "react";
import { Crisp } from "crisp-sdk-web";

export const CrispChat = () => {
  
  useEffect(() => {
    
    Crisp.configure("7c09dc8c-ce87-4607-b2bd-68ab7b44451c");
  }, []);

  return null;
};
