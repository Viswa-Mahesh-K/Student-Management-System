import { useState } from "react";
import { Button } from "./ui/button";
function Counter(){
    const [count,setcount]=useState(0);
    function increase(){
        setcount(count+1);
    }
    function decrease(){
        setcount(count-1);
    }
    return(
        <>
        <h3 className="text-center font-bold">Counter app</h3>
        <p className="text-center font-bold">{count}</p>
        <div className="flex justify-center gap-2 mt-2 grid grid-cols-2 shadow bg-gray-300">
        <Button className="text-center" onClick={increase}>Increase</Button>
        <Button className="text-center" onClick={decrease}>Decrease</Button>
        </div>
       
        </>
    )
}

export default Counter