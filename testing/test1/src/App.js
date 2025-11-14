import './App.css';
import { useEffect } from 'react';
import { useState } from 'react';
import React from "react";

function Testing2() {
  let item = {
    'author' : 'mark',
    'id' : 1
  }

  return (
    <div>
      <Content body={item.author}></Content>
    </div>
  );
}

function Content(props) {
  return (
    <p>{props.body}</p>
  )
}

class Timer extends React.Component {
  constructor(props) {
    super(props);
    this.state = { seconds: 0 }
  }

  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState({
        seconds: this.state.seconds + 1});

    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  render() {
    return <p>Seconds: {this.state.seconds}</p>;
  }

}

function App() {
const [value, setValue] = useState('')
const [test, setTest] = useState('')
const [testing4, setTesting4] = useState(false);
const [note, setNote] = useState('');
useEffect(() => {
      setTest('world')

      return () => setTest('clean')
    }, []);

    var testing3 = () => {
      setTesting4(true);
    }

    const updateNote = (value1) => {
      setNote(value1)
    }

  return (
    <div className="App">
      <p>testing</p>
      <button onClick={() => {setValue('hello')}}>press me</button>
      <p>{value} {test}</p>
      
      {testing4 && <p>hello again</p>}
      <button onClick={testing3}>click again</button>

    <form>
      <input type="text" onChange={(e) => updateNote(e.target.value)} value={note}></input>
    </form>

      {note}
      <Testing2/>
      <Timer/>
    </div>
  );
}

export default App;
