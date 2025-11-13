import { useState } from 'react'

function App() {
  const [number, setNumber] = useState(0);

  return (
    <div>
      <h1>testing</h1>
      <button onClick={() => setNumber(number+1)}>{number}</button>
    </div>
  )
}

export default App