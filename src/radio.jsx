import { useState } from "react";
import "./App.css";

function App() {
  const [Gender, SetGender] = useState("others");
  const Genders=["male","female","others"]
  console.log(Gender);
  return (
    <>
      {Genders.map(item=>{
        return(
        <label key={item} htmlFor={item}>
          <input
            id={item}
            type="radio"
            name="gender"
            value={item}
            checked={Gender === item}
            onChange={(e) => SetGender(e.target.value)}
          ></input>
          {item}
        </label>
        )
      })}
    </>
  );
}

export default App;

