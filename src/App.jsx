import { useState } from "react";
import { increment,decrement,reset,incrementAmt } from "../src/features/CounterSlice";
import './App.css'
import { useDispatch, useSelector } from "react-redux";
function App() {
  const [amount ,setAmount]=useState(0)
const count =useSelector((state)=>state.counter.value)
const dispatch=useDispatch()

 const incrementValue=()=>{
    dispatch(increment())
 }
 const decrementValue=()=>{
    dispatch(decrement())
 }
 const resetValue=()=>{
    dispatch(reset())
    setAmount(0)
 }
 const incrementByAmt=()=>{
    dispatch(incrementAmt(amount))
 }
  return (
    <>
    
    <div>Count:{count}</div>
    <div><input type="Number" value={amount}  onChange={(e)=>setAmount(e.target.value)} /></div>
    <div style={{display:"flex",gap:"12px",padding:"15px"}}>
      <button onClick={incrementValue}>Increment</button>
      <button onClick={decrementValue}>Decrement</button>
      <button onClick={resetValue}>Reset</button>
      <button onClick={incrementByAmt}>Incr by Amt</button>
      </div>
    </>
  ) 
}

export default App
