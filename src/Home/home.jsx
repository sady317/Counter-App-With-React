import { useState } from "react";
import { GrPowerReset } from "react-icons/gr";
import { RiResetRightFill } from "react-icons/ri";

export default function Home() {

const [countValue,setCountValue]=useState(0)

const increment=(value)=>{
  setCountValue(countValue+value)
}
const decrement=(value)=>{
  setCountValue(countValue-value)
}
if(countValue<0){
 setCountValue(0)
}
const reset=()=>{
  setCountValue(0)
}
  return (
    <>
     <h1 className="text-3xl text-center my-10 font-mono font-medium ">This is a counter app</h1>
     <span onClick={()=>{reset()}} className="flex justify-center text-4xl hover:animate-bounce"><RiResetRightFill/></span>
     <section className="flex  text-9xl justify-between mx-10 h-80 items-center">

      <div> <button onClick={()=>{decrement(1)}}  className="cursor-pointer w-8 h-8 flex items-center justify-center 
 rounded-full  active:scale-60 transition">-</button></div>

      <div>{countValue}</div>

      <div><button onClick={()=>{increment(1)}} className="w-8 h-8 cursor-pointer  flex items-center justify-center 
 rounded-full  active:scale-60 transition">+</button></div>
     </section>

    </>
  );
}