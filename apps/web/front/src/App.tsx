import './App.css'
import { useEffect, useState } from 'react'
type Mesa = {
  table_id: number,
  available: boolean
}
function App() {
  const [mesas, setMesas] = useState<Mesa[]>([])

  useEffect(() => {
    fetch('/mesas')
    .then((res)=> res.json())
    .then((dados) => setMesas(dados))
  }, [])

  return (
    <>
      <section>
       <h1>Mesas</h1>
       <ul>
        {mesas.map((mesa) => (
          <li key={mesa.table_id}>
            Mesa {mesa.table_id} - {mesa.available ? 'Livre' : 'Ocupada'}
          </li>
        ))}
       </ul>
      </section>
    </>
  )
}

export default App
