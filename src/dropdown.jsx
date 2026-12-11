import { useState } from "react";
import "./App.css";

function App() {
  const [Country, setCountry] = useState("");
  const[City,setCity]=useState('')
  // const Option=["java","c++","C","js","python","html","css"]
  console.log(Country,City)

  const data = {
    India: ["delhi", "mumbai", "kolkata", "bengaluru"],
    USA: ["New York", "Los Angeles", "Chicago"],
    Japan: ["Tokyo", "Osaka", "Kyoto"],
    Germany: ["Berlin", "Munich", "Hamburg"],
  };
  return (
    <>
      <select 
      value={Country}
      onChange={(e) => {
        setCountry(e.target.value)
        setCity('')
      }}>
        <option value="">SELECT COUNTRY</option>
        {Object.keys(data).map((item) => {
          return (
            <option key={item} value={item}>
              {item.toUpperCase()}
            </option>
          );
        })}
        {/* <option 
        value="upi">upi</option>
        <option 
        value="card">card</option>
        <option 
        value="cod">cod</option> */}
      </select>
      
      {Country && (
        <select 
      value={City}
      onChange={(e) => setCity(e.target.value)}>
        <option>SELECT CITY</option>
        {data[Country].map((item) => {
          return (
            <option key={item} value={item}>
              {item.toUpperCase()}
            </option>
          );
        })}
      </select>
      )}
      <p>Country:{Country} <br></br>City:{City}</p>
    </>
  );
}

export default App;
