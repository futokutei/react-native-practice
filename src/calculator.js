import { useState } from "react";

function Calculator() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState(0);

  function handleAdd() {
    setResult(result + Number(input));
  }

  function handleSubtract() {
    setResult(result - Number(input));
  }

  function handleMultiply() {
    setResult(result * Number(input));
  }

  function handleDivide() {
    if (Number(input) === 0) {
      alert("Ділення на 0 неможливе");
      return;
    }
    setResult(result / Number(input));
  }

  function resetInput() {
    setInput("");
  }

  function resetResult() {
    setResult(0);
  }

  return (
    <div>
      <h3>{result}</h3>

      <input
        type="number"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <div >
        <button onClick={handleAdd}>add</button>
        <button onClick={handleSubtract}>subtract</button>
        <button onClick={handleMultiply}>multiply</button>
        <button onClick={handleDivide}>divide</button>
      </div>

      <div >
        <button onClick={resetInput} style={{ background: "#ff7f50" }}>
          reset input
        </button>
        <button onClick={resetResult} style={{ background: "#ff7f50" }}>
          reset result
        </button>
      </div>
    </div>
  );
}

export default Calculator;