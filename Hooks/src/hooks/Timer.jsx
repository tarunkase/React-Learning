import {useState, useEffect} from 'react'
import TenMinutes from './TenMinutes';

function Timer(){
    const [time, setTime] =useState(300);

    useEffect(() => {
      
        const interval=setInterval(()=>{
            setTime((prevTime)=>{
                if(prevTime<=1){
                     clearInterval(interval);
                     return 0;
                }
                return prevTime-1;
            })

        },1000)
      return () => {
            clearInterval(interval)        
      }
    }, [])
    
    const minutes=Math.floor(time/60);
    const seconds=time%60;

    const formatedTime=`${String(minutes).padStart(2,"0")}:${String(seconds).padStart(2,"0")}`;
    
    return  (
        <>
            <h2>{time}seconds</h2>
            <h1>{formatedTime}</h1>
            <TenMinutes />
        </>
    )

}

export default Timer