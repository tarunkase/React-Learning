import { useState, useEffect } from 'react'

const TenMinutes = () => {
    const [time, setTime]=useState(6000)
     
    useEffect(() => {
      const interval= setInterval(()=>{
        setTime((prevTime)=>{
            if(prevTime<=1){
                clearInterval(interval);
                return 0;
            }

            return prevTime -1;
        })
      },1000);

      return () => {
        clearInterval(interval)
      }
    }, [])
    
    const hours=Math.floor(time/3600);  //60*60=3600seconds
    const minutes=Math.floor((time%3600)/60);  //600/60=10minutes
    const seconds=time%60;              //600%60=0seconds
    

    const MMSS=`${String(hours).padStart(2,"0")}:${String(minutes).padStart(2,"0")}:${String(seconds).padStart(2,"0")}`;

  return (
    <>
    <div>{MMSS}</div>
    
    <div>{Math.floor(6000/3600)}</div>
    <div>{Math.floor((6000%3600)/60)}</div>
    <div>{6000%60}</div>
    </>
  )
}
export default TenMinutes
