"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { opportunities } from "../data/opportunities";

const OpportunityContext = createContext(null);
const STORAGE_KEY = "allOpportunities";

function loadOpportunities() {
  if (typeof window === "undefined") return opportunities;

  try {
    const savedData = window.localStorage.getItem(STORAGE_KEY);
    const parsed = savedData ? JSON.parse(savedData) : opportunities;
    return Array.isArray(parsed) ? parsed : opportunities;
  } catch {
    window.localStorage.removeItem(STORAGE_KEY);
    return opportunities;
  }
}

export function OpportunityProvider({ children }) {
  const [allOpportunities, setAllOpportunities] = useState(loadOpportunities);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(allOpportunities));
  }, [allOpportunities]);

  function addOpportunity(newOpportunity) {
    setAllOpportunities((current) => [newOpportunity, ...current]);
  }

  function deleteOpportunity(id) {
    setAllOpportunities((current) => current.filter((item) => item.id !== id));
  }

  function updateOpportunity(updatedOpportunity) {
    setAllOpportunities((current) =>
      current.map((item) =>
        item.id === updatedOpportunity.id
          ? { ...item, ...updatedOpportunity, updatedAt: new Date().toISOString() }
          : item,
      ),
    );
  }

  function getOpportunity(id) {
    return allOpportunities.find((item) => item.id === id);
  }

  function resetDemoData() {
    setAllOpportunities(opportunities);
  }

  return (
    <OpportunityContext.Provider
      value={{
        allOpportunities,
        addOpportunity,
        deleteOpportunity,
        updateOpportunity,
        getOpportunity,
        resetDemoData,
      }}
    >
      {children}
    </OpportunityContext.Provider>
  );
}

export function useOpportunities() {
  const context = useContext(OpportunityContext);
  if (!context) {
    throw new Error("useOpportunities must be used inside OpportunityProvider");
  }
  return context;
}
