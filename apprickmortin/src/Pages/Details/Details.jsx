import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import './Details.css'

const Details = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [character, setCharacter] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`https://rickandmortyapi.com/api/character/${id}`)
      .then(res => res.json())
      .then(data => {
        setCharacter(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error buscando al personaje:", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="details-status">Cargando dimensiones...</div>;
  if (!character) return <div className="details-status">Personaje no encontrado</div>;

  return (
    <main className="details-container">
      <div className="details-card">
        <button className="btn-back" onClick={() => navigate(-1)}>
          ← Volver
        </button>
        
        <div className="details-content">
          <div className="details-image">
            <img src={character.image} alt={character.name} />
            <span className={`status-badge ${character.status.toLowerCase()}`}>
              {character.status}
            </span>
          </div>

          <div className="details-info">
            <h1>{character.name}</h1>
            
            <div className="info-grid">
              <div className="info-item">
                <span className="label">Especie:</span>
                <span className="value">{character.species}</span>
              </div>
              <div className="info-item">
                <span className="label">Género:</span>
                <span className="value">{character.gender}</span>
              </div>
              <div className="info-item">
                <span className="label">Origen:</span>
                <span className="value">{character.origin?.name}</span>
              </div>
              <div className="info-item">
                <span className="label">Última ubicación:</span>
                <span className="value">{character.location?.name}</span>
              </div>
              <div className="info-item">
                <span className="label">Apariciones:</span>
                <span className="value">{character.episode?.length} episodios</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Details