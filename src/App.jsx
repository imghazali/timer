import React from 'react'
import { useState, useEffect } from "react";
import "./App.css"


const App = () => {
  const [dateTime, setDateTime] = useState(new Date());

  const todayDate = dateTime.toLocaleDateString();
  const todayTime = dateTime.toLocaleTimeString();
useEffect(()=>{
  const interval = setInterval(()=>{
    setDateTime(new Date())
  },1000);
  return ()=>clearInterval(interval)

})
  return (
    <section className="stopwatch-container">
      <h3 className='timedate'>
        {todayDate} - {todayTime}
      </h3>
    </section>
  );
};

export default App;
