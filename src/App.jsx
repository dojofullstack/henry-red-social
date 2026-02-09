import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function AppHenry() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCNT3GL9icPdspBNhDpE0T-6z5Ly_ft8NMeA&s" alt="" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src="/assets/images/screentshot.jpeg" alt="ovni" />
        </a>
      </div>
      <h1>mi nombre es Henry</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          Puntos {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default AppHenry
