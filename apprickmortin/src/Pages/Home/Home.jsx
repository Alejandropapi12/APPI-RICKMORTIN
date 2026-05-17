import React, { useState, useEffect } from 'react'
import './Home.css'

// 👨‍💻 Recibimos 'speciesFilter' desde el componente padre App.jsx
const Home = ({ speciesFilter }) => {
  const [characters, setCharacters] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // 📡 Función modificada para aceptar tanto el nombre como la especie
  const fetchCharacters = async (name = '', species = '') => {
    setLoading(true)
    setError(null)
    try {
      // Unimos los dos filtros en la URL usando el símbolo '&'
      const response = await fetch(
        `https://rickandmortyapi.com/api/character/?name=${name}&species=${species}`
      )
      const data = await response.json()
      
      if (data.error) {
        setCharacters([])
        setError("No hay personajes en esta dimensión con esos filtros")
      } else {
        setCharacters(data.results)
      }
    } catch (err) {
      setError("Error de conexión con el multiverso")
    } finally {
      setLoading(false)
    }
  }

  // 🪐 1. Carga inicial de la página
  useEffect(() => {
    fetchCharacters(search, speciesFilter)
  }, [])

  // 🌟 2. Este efecto detecta cuando cambias de especie en el menú global de App.jsx
  useEffect(() => {
    fetchCharacters(search, speciesFilter)
  }, [speciesFilter]) 

  // 🔍 Manejador del formulario de búsqueda manual
  const handleSearch = (e) => {
    e.preventDefault()
    fetchCharacters(search, speciesFilter)
  }

  return (
    <div className="home-container">
      <header className="hero">
        <h1 className="main-title">RICK <span>AND</span> MORTY</h1>
        <form className="search-box" onSubmit={handleSearch}>
          <input 
            type="text" 
            placeholder="Busca un personaje..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit">Explorar</button>
        </form>
      </header>

      <main className="content">
        {loading ? (
          <p className="status-text animate-pulse">Cargando portales...</p>
        ) : error ? (
          <p className="status-text error">{error}</p>
        ) : (
          <div className="character-grid">
            {characters.map((char) => (
              <div key={char.id} className="char-card">
                <img src={char.image} alt={char.name} />
                <div className="char-info">
                  <h3>{char.name}</h3>
                  <p><span>Especie:</span> {char.species}</p>
                  <p><span>Estado:</span> {char.status === 'Alive' ? '🟢 Vivo' : char.status === 'Dead' ? '🔴 Muerto' : '⚪ Desconocido'}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

export default Home