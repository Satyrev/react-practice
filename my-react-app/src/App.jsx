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
    </div>
  )
}

export default App