import React from "react";

function ErrorInput({ value, onChange }) {
  return (
    <div style={{ marginBottom: "10px" }}>
      <label>Error Message:</label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Paste the error message here..."
      ></textarea>
    </div>
  );
}

export default ErrorInput;
