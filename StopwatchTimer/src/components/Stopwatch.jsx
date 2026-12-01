import {useState, useRef, useEffect} from 'react'

const Stopwatch = () => {
    
    const [hours, setHours] = useState("");         //hours chi value store karanyasathi

    const [minutes, setMinutes]= useState("");      //minutes chi value

    const [seconds, setSeconds]= useState("");      //seconds chi value

    const [totalSeconds, setTotalSeconds]=useState(null);      //total seconds store karanyasathi
    //totalSeconds mhaneje user ne input keleli value
    

    


    const [time, setTime] = useState(null);  //time mhanje aajun kiti time remaining aahe


    //store interval Id
    //aapan jo timer suru karnar tyachi id hya madhe asnar or pratek updated value timer chi ji ki sarkhi change hot rahnar ti ithe store asnar intervalRef.current madhe 
    const intervalRef = useRef(null);


    //he function aapan stop madhe use karu shakato
    function clearTimer(){
        clearInterval(intervalRef.current);
        intervalRef.current=null;
    }

    //restart button chalu karanyasathi aaplyala juna interval band karun new interval start kayacha aahe tyasathi he function use kela aahe
    function startInterval(){
        intervalRef.current=setInterval(()=>{
            setTime((prevTime)=>Math.max(0, prevTime-1))
        },1000);
    }


    //start function start button click kelyavar chalu honar
    function startTimer(){

        //to prevent multiple interval means ekda timer start kela tr parat chalu hovu naye mhanun
        if(intervalRef.current !== null) return;

        //input value or timer value zero asel tr start karu nako 
        if( time===null ||time<=0) return;

        startInterval();

    }

    //pauseTimer function timer puase karanyasathi
    function pauseTimer(){
        clearTimer();
    }


    function stopTimer(){
        clearTimer();
        if (totalSeconds===null) return;

        setTime(totalSeconds);
    }


   
    function restartTimer(){
        clearTimer();
        if (totalSeconds===null || totalSeconds<=0) return;

        setTime(totalSeconds);
        startInterval();
    }



    //timer zero la gela ki automatically stop karnyasathi
    useEffect(() => {
      if (time===0) {
        clearTimer();
      }
    }, [time])
    
    //clean up

    useEffect(() => {
      return () => {
       clearInterval(intervalRef.current);
      }
    }, [])


    function convertTime(){
        const h = Number(hours || 0);
        const m = Number(minutes || 0);
        const s = Number(seconds || 0);

        const totaltime= (h*3600)+(m*60)+s;
        clearTimer();
        setTotalSeconds(totaltime);
        setTime(totaltime)        
    }
    
    function formatTime(totalSeconds){
        const h= Math.floor(totalSeconds/3600);
        const m=Math.floor((totalSeconds%3600)/60);
        const s=totalSeconds%60;

        return `${String(h).padStart(2,"0")}:${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`

    }


  return (
        <>
        <div className='min-h-screen bg-[#E8E5DF] flex justify-center items-center p-5'>    {/*  justify-center items-center flex py-7 mt-7*/}

        <section className='w-full max-w-xl bg-[#F5F3EF] p-7 sm:p-9 border border-[#D5D0C7] rounded-2xl shadow-lg'> {/* size-1/2 m-2 bg-gray-200 p-3 border-2  rounded-2xl  */}

        <div className='size-full my-2 mx-2'>
            <div className='justify-center items-center flex text-2xl font-extrabold underline font-serif'>
                <h1 className="text-3xl font-bold text-[#303B46] text-center tracking-tight">
                    Focus Timer
                </h1>
            </div>
        </div>
            <div className='size-full justify-center items-center flex px-1.5'>
                        <input 
                            type='number'
                            value={hours}
                            onChange={(e)=>{setHours(e.target.value)}}
                            placeholder='Enter hours' 
                            className='w-full min-w-0 border border-[#D5D0C7] p-3 m-1 rounded-lg bg-[#E8E5DF] text-[#303B46] outline-none focus:ring-2 focus:ring-[#455563]/30 focus:border-[#455563] transition'
                        />

                        <input 
                            type='numbers'
                            value={minutes}
                            onChange={(e)=>{setMinutes(e.target.value)}}
                            placeholder='Enter minutes' 
                            className='w-full min-w-0 border border-[#D5D0C7] p-3 m-1 rounded-lg bg-[#E8E5DF] text-[#303B46] outline-none focus:ring-2 focus:ring-[#455563]/30 focus:border-[#455563] transition'
                        />
                {/* size-full border p-1 m-1 rounded bg-gray-100 */}
                        <input 
                            type='numbers'
                            value={seconds}
                            onChange={(e)=>{setSeconds(e.target.value)}}
                            placeholder='Enter seconds' 
                            className='w-full min-w-0 border border-[#D5D0C7] p-3 m-1 rounded-lg bg-[#E8E5DF] text-[#303B46] outline-none focus:ring-2 focus:ring-[#455563]/30 focus:border-[#455563] transition'
                        />
            </div>
            {/* <label>Enter the duration: </label> */}
              {/* Hours input field */}
    
    
        <div className='items-center justify-center align-middle flex '>    
            <button onClick={convertTime} className=' border m-2 p-1 bg-[#D8D3C9] text-[#303B46] size-full rounded-2xl font-semibold transition-all duration-700 ease-in-out  hover:bg-[#C7BBA8] active:scale-95  ' >
                Set Timer
            </button>
        </div>            

        <div className="flex flex-col justify-center items-center py-8 gap-2">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#66727D]">
                TIME REMAINING
            </p>

            <h1 className="font-mono text-5xl sm:text-7xl font-bold tracking-wider text-[#303B46] tabular-nums">
                {time === null ? "00:00:00" : formatTime(time)}
            </h1>
        </div>

        {/* <div className='flex justify-center items-center  font-mono text-2xl'>
                <h1>{time === null ? "00:00:00" : formatTime(time)}</h1>
        </div> */}

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">

            {/* <div className='items-center justify-center align-middle flex '> */}

                <button onClick={startTimer} className="bg-[#455563] text-white py-3 rounded-lg font-semibold hover:bg-[#364754] active:scale-95 transition">Start</button>

                <button onClick={pauseTimer} className="bg-[#D8D3C9] text-[#303B46] py-3 rounded-lg font-semibold hover:bg-[#C7BBA8] active:scale-95 transition">Pause</button>

                <button onClick={restartTimer} className="bg-[#D8D3C9] text-[#303B46] py-3 rounded-lg font-semibold hover:bg-[#C7BBA8] active:scale-95 transition">Restart</button> 

                <button onClick={stopTimer} className="bg-[#D8D3C9] text-[#303B46] py-3 rounded-lg font-semibold hover:bg-[#C7BBA8] active:scale-95 transition">Stop</button>               
            </div>


        </section>

        </div>

        </>
  )
}

export default Stopwatch