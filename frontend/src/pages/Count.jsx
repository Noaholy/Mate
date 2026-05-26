import { useState,useEffect } from "react";

export default function Count(){
    const [Count,setCount] =useState ("")

   useEffect(() => {

  const timer = setInterval(() => {
    console.log("Running");
  }, 1000);

  return () => {
    clearInterval(timer);
  };

}, []);

    return(
        <>
        <h1> hi {Count}</h1>
        <input type="text"  onChange={(addname)=>{setCount(addname.target.value)}}/>
        </>
    )
}