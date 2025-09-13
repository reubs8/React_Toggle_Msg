import React, { useState } from "react";

export default function ToggleMessage() {
  const [show, setShow] = useState(false);
  return (
    <div>
      <button onClick={() => setShow((s) => !s)}>Toggle Message</button>
      {show && <p>Hello, welcome to React!</p>}
    </div>
  );
}

