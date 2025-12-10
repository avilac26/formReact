import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Formulario from './Formulario'
import TarjetaMascotas from './TarjetaMascotas'

function App() {
  const [nombre, setNombre] = useState("");
  const [edad, setEdad] = useState(1);

  return (
    <>
      <h1>Hoy vamos a ver formularios</h1>
      <Formulario setEdad={setEdad} setNombre={setNombre} />
      <TarjetaMascotas nombre={nombre} edad={edad}/>
    </>
  )
}

export default App
