import React from 'react'

const PreventDefault = () => {
    const submitHandler = (e) =>{
        e.preventDefault();
        console.log(e.target);
        console.log("form submited");
        
        
    }
  return (
    <div>
        <form onSubmit={(e)=>{
            submitHandler(e);
        }}>
            <input type='text' placeholder='Enter anything...'/>
            <button>Submit</button>
        </form>
    </div>
  )
}

export default PreventDefault