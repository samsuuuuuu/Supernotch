import { useState } from "react";
import "./App.css";

function App() {

  const[SelectMode,setSelectMode]=useState('upi')
  const payment=[
    {id:'upi',info:'unifided payment interface' },
    {id:'card',info:'cradit and debit card payments'},
    {id:'cod',info:'cash on dalivery'}
  ]
  return (
    <>
      {payment.map(item=>{
        return(
          <label 
          key={item.id}
          forhtml={item.id}>
            <input
            id={item}
            type='radio'
            name="payments"
            value={item.id}
            checked={SelectMode === item.id}
            onChange={(e)=>setSelectMode(e.target.value)}>
            </input>
            {item.id}
          </label>
        )
      })}
      <p>payment mode:{SelectMode}</p>
      <p>details:{payment.find(obj=>obj.id === SelectMode).info}</p>
    </>
  );
}

export default App;
