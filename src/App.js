import logo from "./logo.svg";
// import logo1 from "./but.png";
import React, { useState, useEffect } from "react";
import "./App.css";
// import "./nav.css";
import BrightnessControl from "./Component/brightnesscontrol"
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Navbar from "./Component/Navbar";
import About from "./Component/about";
import Alert from "./Component/alert";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";


function App() {
  const [first, setfirst] = useState(false);
  const [second, setsecond] = useState(false);
  const [text, settext] = useState("Enter a value");
  const [vol, setvol] = useState(50);
  const [state, setstate] = useState(null);
  const [time, settime] = useState(new Date().toUTCString());
  const [alerts, setalerts] = useState(null)

  useEffect(() => {
    fetch("https://www.themealdb.com/api/json/v1/1/search.php?s")
      .then(res => res.json())
      .then(data => setstate(data))
      .catch(err => console.error("Error:", err));
  }, []);
   const showalert = (message, tag1) => {
  setalerts({
    alert1: message,
    tag: tag1
  });
  setTimeout(() => {
    setalerts(null);
  }, 3000);
};

  const handlechange = (event) => settext(event.target.value);

  const copytooglr = () => {
    const t = document.getElementById("box")
    navigator.clipboard.writeText(t);
  };

  const hand = () => settext(text.toUpperCase());
  const handleft = () => settext(text.toLowerCase());

  useEffect(() => {
    const interval = setInterval(() => settime(new Date().toUTCString()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
    <Router>
       <Navbar title={state ? state.meals : []}  showalert={showalert} alerts={alerts} />
      <Routes>
      
      
  
    
     <Route path="/" element={
     

      <div className="app-container">
        <div className="control-section">
          <h2>Brightness / Volume Control</h2>
          <label>Volume: {vol}</label>
          <input 
            type="range" min={0} max={100} value={vol} 
            onChange={(e) => setvol(e.target.value)} 
            className="slider"
          />
        </div>
        <div className="text-section card p-4 shadow-sm">
          <div className="logo-container">
            {first ? 
              <img className="logo" src={logo} alt="Logo" /> :
              <img className="logo" src={logo} alt="Logo" />
            }
          </div>

          <input 
            type="text" value={text} 
            onChange={handlechange} 
            className="form-control mb-3" 
            placeholder="Enter text..."
          />
          <div className="button-group d-flex gap-2">
            <button className="btn btn-primary" onClick={() => {setfirst(true); setsecond(false); hand();showalert("Upercase text successifully","success")}}>Uppercase</button>
            <button className="btn btn-secondary" onClick={() => {setfirst(false); setsecond(true); handleft();showalert("Lowercase text successifully","success")}}>Lowercase</button>
            <button className="btn btn-success" onClick={()=>{copytooglr();showalert("Text copied successifully","success")}}>Copy</button>
          </div>
          <p className="mt-3">Word count: <strong>{text.trim().split(/\s+/).length}</strong></p>
        </div>

        <div className="time-display mt-3 mb-3">
          <h5>Current UTC Time: {time}</h5>
        </div>
   <div className="container mt-5 mb-5">
       
     </div>
        
      </div>
     }/>
      <Route path="/about" element={<div className="meal-section container my-3">
          <About showalert={showalert} />
        </div>}/>
          <Route path="/action" element={<BrightnessControl/>}/>
    </Routes>
    </Router  >
    </>
  );
}

export default App;
