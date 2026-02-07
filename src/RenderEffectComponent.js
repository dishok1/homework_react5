import React, { useState, useEffect } from "react";

const RenderEffectComponent = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Component rendered");
  });

  return (
    <div>
      <h3 style={{ color: "blue" }}>Render Effect Component</h3>
      <p> {count}</p>
      <button onClick={() => setCount(count + 1)}>Add</button>
    </div>
  );
};

export default RenderEffectComponent;
