import React, { useRef } from "react";

const UseRefComponent = () => {
  const inputRef = useRef(null);

  const handleFocus = () => inputRef.current?.focus();
  const handleBlur = () => inputRef.current?.blur();

  return (
    <div>
      <h3>useRef</h3>
      <input ref={inputRef} type="text" />
      <div style={{ marginTop: "10px" }}>
        <button onClick={handleFocus}>Focus</button>
        <button onClick={handleBlur}>Blur</button>
      </div>
    </div>
  );
};

export default UseRefComponent;
