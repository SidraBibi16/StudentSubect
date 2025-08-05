// src/context/CollegeProvider.js
import React, { useState } from "react";
import CollegeContext from "./CollegeContext";

const CollegeProvider = ({ children }) => {
  const [collegeData] = useState({
    name: "Superior College",
    location: "Lahore",
    established: 1995,
  });

  return (
    <CollegeContext.Provider value={collegeData}>
      {children}
    </CollegeContext.Provider>
  );
};

export default CollegeProvider;
