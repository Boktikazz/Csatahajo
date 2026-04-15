import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

function HajoReszletekPage() {
  const { name } = useParams()
  const navigate = useNavigate()
  const [hajo, setHajo] = useState(null)

  useEffect(() => {
    axios.get(`https://localhost:7074/api/Hajo/ByName/${name}`)
      .then(response => {
        setHajo(response.data)
      })
      .catch(error => {
        console.error('Hiba a hajó lekérésekor:', error)
      })
  }, [name])

  if (!hajo) {
    return (
      <div className="container mt-4">
        <p>Betöltés...</p>
      </div>
    )
  }

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Hajó részletei</h1>

      <div className="card shadow-sm">
        <div className="card-body text-center">
          <h3 className="text-center mb-4">{hajo.nev}</h3>
          <p className="text-center mb-4">Osztály:{hajo.osztaly}</p>
          <p className="text-center mb-4">Felavatva:{hajo.felavatva}</p>
          <p className="text-center mb-4">Ágyúk száma:{hajo.agyukSzama}</p>
          <p className="text-center mb-4">Kaliber:{hajo.kaliber}</p>
          <p className="text-center mb-4">Vízkiszorítás:{hajo.vizkiszoritas}</p>

          <button
            className="btn btn-secondary mt-3"
            onClick={() => navigate('/')}
          >
            Vissza a csatahajókhoz
          </button>
        </div>
      </div>
    </div>
  )
}

export default HajoReszletekPage