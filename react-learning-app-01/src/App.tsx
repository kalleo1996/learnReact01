import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Button from './Button'
import Button2 from './useStateandUseeffect'

function App() {
  const [display, setdisplay] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>{display}</h1>
      <div className="card">
        <Button countToDisplay={(count) => setdisplay(count)} name="Button 1"></Button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
        <Button2></Button2>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
  }

export default App
