 import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  if (count == -1){
    alert("Лічильник не може бути меньше 0")
    setCount(0);
  }

  return (
    <div>
      <p>Стан лічильника: {count}</p>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>

      <button onClick={() => setCount(count - 1)}>
        Decrement
      </button>
        <button onClick={() => setCount(0)}>
        Reset
      </button>
    </div>
  );
}

export default Counter;