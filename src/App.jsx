import { BrowserRouter , Routes , Route , Link } from 'react-router-dom'
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Notas from '../pages/Notas'
import Adicionar from '../pages/Adicionar'

function App() {

  return (
    <BrowserRouter>
      <div>
        <nav>
          <ul>
            <li><Link to="/notas">notas</Link></li>
            <li><Link to="/adicionar">add notas</Link></li>
          </ul>
        </nav>
      </div>

    <div>
      <Routes>
        <Route path="/notas" element={<Notas />} />
        <Route path="/adicionar" element={<Adicionar />} />
      </Routes>
    </div>
    </BrowserRouter>
  )
}

export default App