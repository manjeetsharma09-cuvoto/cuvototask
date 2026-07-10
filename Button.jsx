import { useState } from "react";

function Button() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
  }

  return (
    <div>
      <h2>Button Clicked: {count} times</h2>

      <button onClick={handleClick}>
        Click Me
      </button>
    </div>
  );
}

export default Button;