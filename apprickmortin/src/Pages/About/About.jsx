import React from 'react'
import './About.css'

const About = () => {
  return (
    <main className="about-container">
      <div className="about-card">
        <h1 className="about-title">¿De qué trata <span>Rick and Morty</span>?</h1>
        
        <p className="about-text">
          Es una serie de animación para adultos de ciencia ficción y comedia negra. 
          La historia sigue las desventuras del científico loco **Rick Sanchez** y su influenciable y 
          asustadizo nieto **Morty Smith**, quienes dividen su tiempo entre la vida familiar cotidiana 
          y los viajes interdimensionales a través del espacio y el tiempo.
        </p>

        <div className="about-highlights">
          <div className="highlight-item">
            <h3>🛸 El Multiverso</h3>
            <p>Exploran infinitas realidades donde todo lo que puede suceder, sucede.</p>
          </div>
          <div className="highlight-item">
            <h3>🧪 Ciencia Loca</h3>
            <p>Rick utiliza su mítica pistola de portales y todo tipo de gadgets absurdos pero brillantes.</p>
          </div>
          <div className="highlight-item">
            <h3>💥 Humor Ácido</h3>
            <p>Una mezcla perfecta entre existencialismo, chistes inteligentes y caos absoluto.</p>
          </div>
        </div>

        <div className="about-footer">
          <p className="wubba-text">"¡Wubba Lubba Dub Dub!"</p>
        </div>
      </div>
    </main>
  )
}

export default About