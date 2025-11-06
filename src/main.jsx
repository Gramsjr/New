import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx'
import Navbar from './Navbar'
import Hero from './Hero'
import Big from './Big'
import Courses from './Courses'
import Pay from './Pay'
import Dashboard from './Dashboard'
import Amount from './Amount'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    <Navbar/>
    <Hero/>
    <Big/>
    <Courses/>
    <Pay/>
    <Dashboard/>
    <Amount/>
  </StrictMode>,
)
