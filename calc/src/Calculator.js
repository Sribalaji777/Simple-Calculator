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