import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './Error.css'

const Error = () => {
  const [seg, setSeg] = useState(5)
  const navigate = useNavigate()

  useEffect(() => {
    // Creamos un intervalo que resta 1 cada segundo
    const timer = setInterval(() => {
      setSeg((prevSeg) => {
        if (prevSeg <= 1) {
          clearInterval(timer)
          navigate('/')
          return 0
        }
        return prevSeg - 1
      })
    }, 1000)

    // Limpiamos el intervalo si el usuario se va antes de los 5 segundos
    return () => clearInterval(timer)
  }, [navigate])

  return (
    <main className="error-page">
      <div className="error-container">
        <h1 className="error-code">404</h1>
        <h2 className="error-title">¡Wubba Lubba Dub Dub!</h2>
        <p className="error-message">
          La dimensión que estás buscando no existe o colapsó debido a un experimento de Rick.
        </p>
        
        <div className="countdown-box">
          <p>Serás teletransportado a la Home en <span>{seg}</span> segundos...</p>
          {/* Un portal animado de fondo o indicador de carga */}
          <div className="mini-portal"></div>
        </div>

        <button className="btn-portal" onClick={() => navigate('/')}>
          Cruzar Portal Ya
        </button>
      </div>
    </main>
  )
}

export default Error