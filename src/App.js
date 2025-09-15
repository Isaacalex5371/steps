import './index.css';
import React, { useState } from 'react';
const messages = [
  "Learn React ⚛️",
  "Apply for jobs 💼",
  "Invest your new income 🤑",
];

function App() {
  const [step, setStep] = useState(1);
  const [Isopen, setIsOpen]=useState(true);


  const handleprevious= ()=>{
    if(step>1) setStep((s)=>s-1)
    
    
  }
  const handlenext= ()=>{
    if(step<3) setStep((s)=>s+1)

  }


 



  return (
     <div>
     <button className="close" onClick={() => setIsOpen((is) => !is)}>
        &times;
      </button>
      
      { Isopen && (   
    <div className="steps">
      <div className="numbers">
      <div className="active">1</div>
      <div className={step>=2? "active": ""}>2</div>
      <div  className={step>=3? "active": ""}>3</div>
     </div>
     <p className='message'>
      Step {step} : {messages[step-1]}
     </p>
     <div className='buttons'>
  
      <button style={{backgroundColor : "#7950f2" , color :"white"}} onClick={handleprevious}>Previous</button>
      <button style={{backgroundColor : "#7950f2" , color :"white"}} onClick={handlenext}>Next</button>
     </div>
    </div>)}</div>
  );
}

export default App;
