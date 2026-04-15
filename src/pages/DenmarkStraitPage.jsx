import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function DenmarkStraitPage() {
  const [hajok, setHajok] = useState([])
  const navigate = useNavigate()
  const csataNev = 'Denmark Strait'

  useEffect(() => {
    axios
      .get(`https://localhost:7074/api/Csata/Resztvevok/${encodeURIComponent(csataNev)}`)
      .then((response) => {
        console.log('DENMARK API:', response.data)
        setHajok(response.data)
      })
      .catch((error) => {
        console.error('Hiba a csata résztvevőinek lekérésekor:', error)
      })
  }, [])

  const getHajoNev = (hajo) => {
    if (typeof hajo === 'string') return hajo
    if (!hajo) return ''

    if (hajo.nev) return hajo.nev
    if (hajo.Nev) return hajo.Nev
    if (hajo.name) return hajo.name
    if (hajo.Name) return hajo.Name
    if (hajo.hajoNev) return hajo.hajoNev
    if (hajo.HajoNev) return hajo.HajoNev
    if (hajo.hajo) return hajo.hajo
    if (hajo.Hajo) return hajo.Hajo

    const values = Object.values(hajo)
    if (values.length > 0) return String(values[0])

    return ''
  }

  const handleDelete = async (hajonev) => {
    const biztos = window.confirm('Biztosan szeretnéd törölni?')
    if (!biztos) return

    try {
      await axios.delete(
        `https://localhost:7074/api/Kimenet/KimenetTorles/${encodeURIComponent(csataNev)}/${encodeURIComponent(hajonev)}`
      )

      alert('Sikeres törlés!')
      navigate('/')
    } catch (error) {
      console.error(error.response?.data || error.message)
    }
  }

  return (
    <div className="container py-4 text-center">
      <h1 className="sample-title text-center mb-4">Denmark Strait</h1>

      <div className="battle-list">
        {hajok.map((hajo, index) => {
          const hajonev = getHajoNev(hajo)

          return (
            <div className="battle-card" key={index}>
              <span className="battle-ship-name">{hajonev}</span>

              <button
                className="btn btn-secondary btn-sm delete-btn"
                onClick={() => handleDelete(hajonev)}
                type="button"
              >
                <i className="bi bi-trash-fill"></i>
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default DenmarkStraitPage