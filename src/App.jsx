import React, { useState } from "react";
import "./App.css";

// Display Component Function
function Display({ value }) {
  return (
    <input
      className="display"
      type="text"
      value={value}
      disabled
    />
  );
}

// Button Component Function
function Button({ label, className = "", onClick }) {
  return (
    <button className={className} onClick={onClick}>
      {label}
    </button>
  );
}

export default function App() {
  const [display, setDisplay] = useState("10 Things That Require Zero Talent");

  const handleNumberClick = (message) => {
    setDisplay(message);
  };
 
  return (
    <div className="container">
      <div className="calculator">
        <h1 className="header">CARYL LOUISE DIZON - IT3A</h1>
        <Display value={display} />
        <div className="buttons">
          <Button label="7" onClick={() => handleNumberClick("Being Coachable")}/>
          <Button label="8" onClick={() => handleNumberClick("Doing A Little Extra")}/>
          <Button label="9" onClick={() => handleNumberClick("Being Prepared")}/>

          <Button label="4" onClick={() => handleNumberClick("Having A Positive Attitude")}/>
          <Button label="5" onClick={() => handleNumberClick("Being Passionate")}/>
          <Button label="6" onClick={() => handleNumberClick("Using Good Body Language")}/>

          <Button label="1" onClick={() => handleNumberClick("Being On Time")}/>
          <Button label="2" onClick={() => handleNumberClick("Making An Effort")}/>
          <Button label="3" onClick={() => handleNumberClick("Being High Energy")}/>

          <Button label="NAME" onClick={() => handleNumberClick("CARYL LOUISE DIZON")}/>
          <Button label="0" onClick={() => handleNumberClick("Having A Strong Work Ethic")}/>
          <Button label="SUBJ" onClick={() => handleNumberClick("C-PCIT9")}/>
        </div>
      </div>
    </div>
  );
}