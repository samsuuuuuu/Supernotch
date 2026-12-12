import { useState } from "react";
import "./App.css";
import { useRef } from "react";

function App() {
  const divRef=useRef()
  
  // const handler=()=>{
  //   console.log(inputRef.current.focus());
  // }
  const handler= () =>{
    console.log(
      divRef.current.style.backgroundColor="blue",
      divRef.current.style.borderRadius="100%"
    );
    
  }
  return (
    <>
    <div ref={divRef} className=" bg-red-500 w-40 h-40"></div>
      <button onClick={handler}>
        Change Shape
      </button>
      {/* <input ref={inputRef} type="text" placeholder="enter name"></input>
      <button onClick={handler}>focus</button> */}
    </>
  );
}

export default App;
