import React, { useState } from 'react'
import './FilterSpecies.css'

const FilterSpecies = ({ onFilterChange }) => {
  const speciesList = ['Human', 'Alien', 'Robot', 'Humanoid', 'Mythological Creature']
  const [activeSpecies, setActiveSpecies] = useState('')

  const handleSpeciesClick = (species) => {
    const newSpecies = activeSpecies === species ? '' : species
    setActiveSpecies(newSpecies)
    onFilterChange(newSpecies) 
  }

  return (
    <div className="filter-container">
      <p className="filter-title">Filtrar por Especie:</p>
      <div className="species-buttons">
        {speciesList.map((species) => (
          <button
            key={species}
            type="button"
            className={`btn-species ${activeSpecies === species ? 'active' : ''}`}
            onClick={() => handleSpeciesClick(species)}
          >
            {species === 'Human' ? '👨‍🦲 Humano' : 
             species === 'Alien' ? '👽 Alien' : 
             species === 'Robot' ? '🤖 Robot' : 
             species === 'Humanoid' ? '🧬 Humanoide' : '🦄 Mitológico'}
          </button>
        ))}
      </div>
    </div>
  )
}

export default FilterSpecies