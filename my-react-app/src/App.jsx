import { useState } from 'react'

function App() {
  const [value, setValue] = useState(0);

  const increaseCount = () => {
    setValue(value + 1);
  }

  return (
    <div>
      <p>testing</p>
      <button onClick={(increaseCount)}>{value}</button>

      <Test number={value}/>
    </div>
  )
}

function Test({ number }) {

  const [name, setname] = useState('');

  const updateFname = () => {
    setname(event.target.value)
  }

  return (
    <div>
      <form>
  <label htmlFor="fname">First name:</label>
  <input type="text" id="fname" name="fname" value = {name} onChange={updateFname}></input>
  <label htmlFor="lname">Last name:</label>
  <input type="text" id="lname" name="lname"></input>
      </form>

      <p>your first name is: {name}</p>
      <p>The number from App is: {number}</p>
    </div>

  )
}
export { Test }
export default App