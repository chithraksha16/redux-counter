import { useState } from "react";
import { increment,decrement,reset,incrementAmt } from "../src/features/CounterSlice";
import { addName,resetName } from "./features/NameSlice";
import './App.css'
import { useDispatch, useSelector } from "react-redux";
function App() {
  const [amount ,setAmount]=useState(0)
  const [typeName,setTypeName]=useState("")
const count =useSelector((state)=>state.counter.value)
const name=useSelector((state)=>state.name.value)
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
 const  setName=()=>{
   dispatch(addName(typeName))
 }
 const resetNameValue=()=>{
   dispatch(resetName())
   setTypeName("")
 }
  return (
    <>
    
    <div>Count:{count}</div>
    <div>Name:{name}</div>
    <div style={{display:"flex",justifyItems:"center", gap:"10px"}}><input type="Number" value={amount}  onChange={(e)=>setAmount(e.target.value)} /> 
    <input type="text" value={typeName} onChange={(e)=>setTypeName(e.target.value)} /></div>
    <div style={{display:"flex",gap:"12px",padding:"15px"}}>
      <button onClick={incrementValue}>Increment</button>
      <button onClick={decrementValue}>Decrement</button>
      <button onClick={resetValue}>Reset</button>
      <button onClick={incrementByAmt}>Incr by Amt</button>
      <button onClick={setName}>Set Name</button>
      <button onClick={resetNameValue}>Reset Name</button>
      </div>
    </>
  ) 
}

export default App
