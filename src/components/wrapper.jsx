// src/components/Wrapper.jsx
import React from "react";

const Wrapper = ({ children }) => {
  return (
    <div className="px-4 sm:px-6 lg:px-12  mx-auto">
      {children}
    </div>
  );
};

export default Wrapper;
