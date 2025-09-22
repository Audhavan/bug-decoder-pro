import React from "react";

function CodeInput({ value, onChange }) {
  return (
    <div style={{ marginBottom: "10px" }}>
      <label>Code:</label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Paste your code here..."
      ></textarea>
    </div>
  );
}

export default CodeInput;
