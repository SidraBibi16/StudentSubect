// components/Subject.jsx
import React, { useContext } from "react";
import CollegeContext from "../context/CollegeContext"; // ✅ fixed path

const Subject = () => {
  const college = useContext(CollegeContext);

  return (
    <div>
      <h4>📖 Subject Component</h4>
      <p>College Name: {college.name}</p>
      <p>Location: {college.location}</p>
      <p>Established: {college.established}</p>
    </div>
  );
};

export default Subject;
