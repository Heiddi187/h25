import './App.css'
import { useState } from 'react'
import reactLogo from './assets/react.svg'  
import Card from './components/Card/Card'

function App() {
  const jobs = ["Bílstjóri", "Lagerstjóri", "Verksmiðjustjóri"]
  const hobbies = ["baka", "forrita", "lesa"]

  return (
    <>
      <div>
        <h1>NTV verkefni 1 - Hello World</h1>
        <img src={reactLogo} alt="React logo" width={150}></img>
        <img src="https://vite.dev/logo.svg" alt="vite logo" width={150}></img>
        <div>
          <Card title="reynsla" details={jobs}/>
          <Card title="áhugamál" details={hobbies}/>
        </div>
        
      </div>
      
    </>
  )
}

export default App
