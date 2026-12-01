import {useState} from 'react'

const TwoWayBinding = () => {
  const [title, setTitle] = useState('')

  function submitHandler(e) {
    e.preventDefault();
    console.log("form Submitted by", title);
    setTitle('');
  }
  return (
    <>
        <div>
            <form onSubmit={(e)=>{
                submitHandler(e);
                }}>
                <input className='input' type='text' placeholder='Enter something' value={title} onChange={(e)=>{
                    setTitle(e.target.value)
                }}/>
                <button>Submit</button>
            </form>
        </div>
    </>
  )
}

export default TwoWayBinding