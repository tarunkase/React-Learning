import {useEffect} from 'react'

const Try = ({colour}) => {
      // case1: run on every render 
      useEffect(()=>{
        alert("this useEffect run on every render")
      })
    
      // case2: run only on first render
      useEffect(()=>{
        alert("I run only on first render")
      },[])
    
      //case3L run only when certain value chaged
      useEffect(()=>{
        alert("this useEffect run's when colour get chaged")
      },[colour])
    
  return (
    <>
      <div className='bg-blue-300 w-fit h-fit border'>
        this is just a bar to show color useEffect {colour}
      </div>
    </>
  )
}

export default Try