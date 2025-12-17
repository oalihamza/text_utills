import { useState } from "react";

function BrightnessControl() {
  const [brightness, setBrightness] = useState(100);

  return (
    <>
      {/* Brightness control UI (NOT affected) */}
     
        <input
          type="range"
          min="30"
          max="150"
          value={brightness}
          onChange={(e) => setBrightness(e.target.value)}
        />
        <span> {brightness}%</span>
     

      {/* PAGE CONTENT (brightness applied here) */}
      <div
        style={{
          filter: `brightness(${brightness}%)`,
          minHeight: "100vh",
          padding: "40px"
        }}
      >
        <h1>My Page</h1>
        <p>This content will get darker and brighter.</p>
        <button>Test Button</button>
      </div>
    </>
  );
}

export default BrightnessControl;
