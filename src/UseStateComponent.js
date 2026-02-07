import React, { useState } from "react";

const UseStateComponent = () => {
  const names = ["Max", "Tom", "Jhon", "Ivan", "Dmitry"];
  const [currentName, setCurrentName] = useState("...");

  const showRandomName = () => {
    const randomIndex = Math.floor(Math.random() * names.length);
    setCurrentName(names[randomIndex]);
  };

  return (
    <div>
      <h3> Hello</h3>
      <p> {currentName}</p>
      <button onClick={showRandomName}> Name</button>
    </div>
  );
};

export default UseStateComponent;
