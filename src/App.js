import './App.css';
import Fruits from "./Fruits";
import FruitsCounter from "./FruitsCounter";
import React from "react";
import Counter from './Counter';
import TextInput from './TextInput';

function App() {
  function handleClick() {
      var min = Math.ceil(1);
      var max = Math.floor(5);
      var randomNumber = Math.floor(Math.random() * (max - min + 1) + min);
      var finalNum = randomNumber;
      randomNumber = 0;
      var input = prompt("Введіть число: ");
      parseInt(input);
      if (!isNaN(input)){
        if(input > 5 || input < 1){
          alert("Будь ласка, введіть цифру від 1 до 5")
          return handleClick()
        }
        else{
          return alert("Ви ввели: " + input + ". Число комп'ютера: " + finalNum)
        }
      }
      else{
        alert("Будь ласка, введіть цифру")
        return handleClick();

      }
   
  }

  const [fruits] = React.useState([
    { fruitName: "apple", id: 1 },
    { fruitName: "apple", id: 2 },
    { fruitName: "plum", id: 3 },
  ]);

  return (
    <div>
      <h1>Вкажіть будь-яке число від 1 до 5</h1>
      <button onClick={handleClick}>Почати</button>
      <h1></h1>
      <h1>Куди має йти стан?</h1>
      <Fruits fruits={fruits}/>
      <FruitsCounter fruits={fruits}/>
      <h1></h1>
      <Counter/>
      <h1></h1>
      <TextInput/>
    </div>
  );
}

export default App;
