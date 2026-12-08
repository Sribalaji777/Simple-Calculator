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

import React, { useState } from 'react';
import './Calculator.css';

function Calculator() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState('');

  const calculate = () => {
    try {
      const answer = eval(input);
      setResult(answer);
    } catch {
      setResult('Error');
    }
  };

  const handleClick = (btn) => {
    if (btn === 'C') {
      setInput('');
      setResult('');
    } else if (btn === '=') {
      calculate();
    } else {
      setInput(input + btn);
      setResult('');
    }
  };

  return (
    <div className="calculator">
      <h2>Calculator</h2>

      <div className="output">
        <p>{input || '0'}</p>
        <h3>{result !== '' ? '= ' + result : ''}</h3>
      </div>

      <div className="buttons">
        {['7', '8', '9', '/',
          '4', '5', '6', '*',
          '1', '2', '3', '-',
          'C', '0', '=', '+'].map((btn) => (
          <button key={btn} onClick={() => handleClick(btn)}>
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Calculator;

```
Calculator.css
```

.calculator {
  width: 250px;
  margin: 50px auto;
  padding: 20px;
  background: #222;
  border-radius: 10px;
  text-align: center;
}

h2 {
  color: white;
}

.output {
  background: white;
  padding: 10px;
  margin-bottom: 15px;
  border-radius: 5px;
  text-align: right;
  min-height: 70px;
}

.output p {
  font-size: 20px;
  margin: 5px;
}

.output h3 {
  color: green;
  margin: 5px;
}

.buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}

button {
  height: 45px;
  font-size: 18px;
  cursor: pointer;
  background: orange;
  border: none;
  border-radius: 5px;
}

button:hover {
  background: lightblue;
}

```
App.js
```

import Calculator from './Calculator';

function App() {
  return <Calculator />;
}

export default App;

```
## OUTPUT
![alt text](output.png)

## RESULT
The program for developing a simple calculator in React.js is executed successfully.