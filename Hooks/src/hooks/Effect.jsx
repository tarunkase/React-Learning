import { useEffect, useState } from 'react'

const Effect = () => {

    const [count, setCount]=useState(0)
    useEffect(()=>{
      if (count>0) {
          alert(`Second count is greater than 0 and is ${count}`)        
        }
      else if(count <0){
        alert(`Second count is smaller than 0 and is ${count}`)
      }
      else if(count==0){
        alert(`Second count is reset to zero`)
      }
    },[count])


    useEffect(()=>{
      alert("useEffect hook is working")
    },[])
  return(
    <>
    <div className='border size-fit bg-amber-300 p-4'>
      <button onClick={()=>{setCount(count=>count+1)}} className='border bg-gray-100 p-2'>Increase</button>
        <span className='p-2 m-2'>{count}</span>
      <button onClick={()=>{setCount(count=>count-1)}}  className='border bg-gray-100 p-2'>Decrease</button>
    </div>

    <div><button onClick={()=>{setCount(0)}}  className='border bg-gray-100 p-2'>Reset</button></div>
    </>
  )
}

export default Effect