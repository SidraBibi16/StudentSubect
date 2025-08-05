// App.jsx
import React from "react";
import College from "./components/College";
import CollegeProvider from "./context/CollegeProvider";

function App() {
  return (
    <CollegeProvider>
      <div className="App">
        <College />
      </div>
    </CollegeProvider>
  );
}

export default App;
