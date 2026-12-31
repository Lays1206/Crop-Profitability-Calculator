import { Outlet, NavLink } from 'react-router'
import Header from './components/Header'

import './App.css'

function App() {
  return (
    <>
      
      <Header />

      <nav className='navigation-bar'>
        <ul className='navigation-tabs'>
          <li><NavLink className="nav-link" to="/">Home</NavLink></li>
          <li><NavLink className="nav-link" to="/about">About</NavLink></li>
          <li><NavLink className="nav-link" to="/crops">Crops</NavLink></li>
          <li><NavLink className="nav-link" to="/fertilizer">Fertilizer</NavLink></li>
          <li><NavLink className="nav-link" to="/calculate">Calculate</NavLink></li>
        </ul>
      </nav>
      <Outlet />
    </>
  )
}

export default App;