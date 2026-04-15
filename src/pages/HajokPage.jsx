import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function HajokPage() {
  const [hajok, setHajok] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    axios.get('https://localhost:7074/api/Hajo/All')
      .then(response => {
        setHajok(response.data)
      })
      .catch(error => {
        console.error('Hiba a hajók lekérésekor:', error)
      })
  }, [])

  return (
    <div className="container mt-4">
      <h1 className="text-center page-title mb-4">Csatahajók</h1>

      <div className="row">
        {hajok.map((hajo) => (
          <div className="col-md-4 col-lg-4 mb-5" key={hajo.nev}>
            <div
              className="card h-100 shadow-sm"
              style={{ cursor: 'pointer' }}
              onClick={() => navigate(`/hajo/${hajo.nev}`)}
            >
              <div className="card-body d-flex align-items-center justify-content-center">
                <h5 className="card-title text-center mb-0">{hajo.nev}</h5>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default HajokPage