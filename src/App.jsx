import { useState } from 'react'
import Encabezado from './Encabezado'
import TarjetaPelicula from './TarjetaPelicula'

function App() {
  const [cantEntradas, setCantEntradas] = useState(0)
  const cambio = (e) => {
    setCantEntradas(parseInt(e.target.value))
  }
  return (
    <>
    <Encabezado></Encabezado><br /><br />
    <div style={{alignContent:"center", alignItems:"center"}}>
      <p>Ingrese la cantidad de entradas a comprar</p>
      <input type="number" onChange={cambio} style={{width:"30%"}}/>
      <TarjetaPelicula cantEntradas={cantEntradas}></TarjetaPelicula> 
    </div>
    </>
  )
}

export default App