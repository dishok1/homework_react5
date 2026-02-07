import React, { useState, useLayoutEffect, useRef } from "react";

function LayoutDOMComponent() {
  const [count, setCount] = useState(0);
  const containerRef = useRef();

  useLayoutEffect(() => {
    if (count > 0) {
      const p = document.createElement("p");
      p.textContent = `new${count}`;
      containerRef.current.appendChild(p);
    }
  }, [count]);

  return (
    <div>
      <button onClick={() => setCount((c) => c + 1)}>Add </button>
      <div ref={containerRef}></div>
    </div>
  );
}

export default LayoutDOMComponent;
