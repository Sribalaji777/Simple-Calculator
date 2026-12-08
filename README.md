# Ex04 Simple Calculator - React Project
## Date:12-08-2026
## Name : SriBalaji S
## Reg No :212224040326

## AIM
To  develop a Simple Calculator using React.js with clean and responsive design, ensuring a smooth user experience across different screen sizes.

## ALGORITHM
### STEP 1
Create a React App.

### STEP 2
Open a terminal and run:
  <ul><li>npx create-react-app simple-calculator</li>
  <li>cd simple-calculator</li>
  <li>npm start</li></ul>

### STEP 3
Inside the src/ folder, create a new file Calculator.js and define the basic structure.

### STEP 4
Plan the UI: Display screen, number buttons (0-9), operators (+, -, *, /), clear (C), and equal (=).

### STEP 5
Create a new file Calculator.css in src/ and add the styling.

### STEP 6
Open src/App.js and modify it.

### STEP 7
Start the development server.
  npm start

### STEP 8
Open http://localhost:3000/ in the browser.

### STEP 9
Test the calculator by entering numbers and operations.

### STEP 10
Fix styling issues and refine content placement.

### STEP 11
Deploy the website.

### STEP 12
Upload to GitHub Pages for free hosting.

## PROGRAM

Calculator.js
```
import { useState } from "react";
import "./calculator.css";

function Calculator() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    if (value === "AC") {
      setInput("");
    } 
    else if (value === "DEL") {
      setInput(input.slice(0, -1));
    } 
    else if (value === "=") {
      try {
        if (!/^[0-9+\-*/%.() ]+$/.test(input)) {
          throw new Error("Invalid");
        }

        const result = Function(
          `"use strict"; return (${input})`
        )();

        setInput(
          Number.isFinite(result)
            ? String(Number(result.toFixed(8)))
            : "Error"
        );
      } catch {
        setInput("Error");
      }
    } 
    else {
      setInput(input + value);
    }
  };

  const buttons = [
    "AC", "DEL", "%", "/",
    "7", "8", "9", "*",
    "4", "5", "6", "-",
    "1", "2", "3", "+",
    "00", "0", ".", "="
  ];

  return (
    <div className="calculator-container">
      <div className="calculator-box">

        <div className="heading">
          <h2>NEON CALC</h2>
          <span>REACT EDITION</span>
        </div>

        <div className="screen">
          <p>YOUR CALCULATION</p>
          <h1>{input || "0"}</h1>
        </div>

        <div className="keypad">
          {buttons.map((btn) => (
            <button
              key={btn}
              className={
                btn === "="
                  ? "equal"
                  : ["+", "-", "*", "/"].includes(btn)
                  ? "operator"
                  : ["AC", "DEL", "%"].includes(btn)
                  ? "special"
                  : ""
              }
              onClick={() => handleClick(btn)}
            >
              {btn === "*" ? "×" : btn === "/" ? "÷" : btn}
            </button>
          ))}
        </div>

        <div className="bottom-text">
          DESIGNED WITH REACT ⚡
        </div>

      </div>
    </div>
  );
}

export default Calculator;

```
Calculator.css
```


* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.calculator-container {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #080b18, #151b35);
  padding: 20px;
}

.calculator-box {
  width: 360px;
  padding: 25px;
  border-radius: 25px;
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(255, 255, 255, 0.15);
  box-shadow: 0 15px 50px rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(15px);
}

.heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: white;
  margin-bottom: 25px;
}

.heading h2 {
  font-size: 19px;
  letter-spacing: 2px;
}

.heading span {
  color: #00e5ff;
  font-size: 9px;
}

.screen {
  height: 125px;
  background: #090f20;
  border-radius: 15px;
  margin-bottom: 20px;
  padding: 18px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: flex-end;
  overflow: hidden;
}

.screen p {
  color: #73839f;
  font-size: 10px;
  letter-spacing: 2px;
  margin-bottom: 12px;
}

.screen h1 {
  color: #00e5ff;
  font-size: 35px;
  max-width: 100%;
  overflow-x: auto;
  white-space: nowrap;
}

.keypad {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

.keypad button {
  height: 60px;
  border: none;
  border-radius: 13px;
  background: #222b45;
  color: white;
  font-size: 20px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.2s;
}

.keypad button:hover {
  background: #354463;
  transform: translateY(-3px);
}

.keypad button:active {
  transform: scale(0.92);
}

.keypad .special {
  background: #34445d;
  color: #00e5ff;
}

.keypad .operator {
  background: #4936a5;
}

.keypad .equal {
  background: linear-gradient(135deg, #00c9a7, #0077ff);
  color: white;
}

.bottom-text {
  text-align: center;
  color: #73839f;
  font-size: 9px;
  letter-spacing: 2px;
  margin-top: 22px;
}

@media (max-width: 400px) {
  .calculator-box {
    width: 100%;
    padding: 18px;
  }

  .keypad {
    gap: 8px;
  }
}




```
## OUTPUT
![alt text](output.png)

## RESULT
The program for developing a simple calculator in React.js is executed successfully.