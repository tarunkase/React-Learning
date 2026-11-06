import {  useEffect, useState  } from 'react'
import './App.css'
// import UseState from './hooks/UseState'
// import LikeButton from './hooks/LikeButton'
// import Effect from './hooks/Effect'
// import Try from './hooks/Try'
import  Timer  from './hooks/Timer'

function App() {
  const [count, setCount] = useState(0)
  // const [colour, setColour ]=useState(0)

  // useEffect(() => {
  //   // if (count>= 0) {
        
  //   //   }
  //     alert(`Count is changed ${count}`);
  //     setColour(colour + 1 );
  //   },[count, colour]);

  

  return (
    <>

      <section id="center" >
        <Timer />

        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>


        {/* <UseState /> */}
        {/* <LikeButton /> */}
        {/* <Effect/> */}
        {/* <Try colour={"blue" + " white"}/> */}
      </section>

    </>
  )
}

export default App
