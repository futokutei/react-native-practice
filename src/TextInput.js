 import { useState } from "react";

function TextInput() {
  const [text, setText] = useState("");

  function handleChange(e) {
    const input = e.target.value;
    if (input.length > 50) {
      alert("Не може бути більше 50 символів");
      return;
    }
    setText(input);
  }

  function submitInput() {
    alert("Ви ввели: " + text);
  }

  return (
    <div>
      <input type="text" value={text} onChange={handleChange} />
      <p>Кількість символів: {text.length}</p>
      <button onClick={submitInput}>Submit</button>
    </div>
  );
}

export default TextInput;