import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import Header from './Components/Header/Header'
import Nav from './Components/Nav/Nav'
import FilterSpecies from './Pages/FilterSpecies/FilterSpecies'

import Home from './Pages/Home/Home'
import Characters from './Pages/Characters/Characters'
import About from './Pages/About/About'
import Error from './Pages/Error/Error'
import Details from './Pages/Details/Details'

function App() {
  const [speciesFilter, setSpeciesFilter] = useState('')

  return (
    <>
      <Header />
      <Router>
        <Nav />
        
        <FilterSpecies onFilterChange={setSpeciesFilter} />

        <Routes>
          <Route path='/' element={<Home speciesFilter={speciesFilter} />} />
          <Route path='/characters' element={<Characters speciesFilter={speciesFilter} />} />
          <Route path='/characters/:id' element={<Details />} />
          <Route path='/about' element={<About />} />
          <Route path='*' element={<Error />} />                      
        </Routes>
      </Router>
    </>
  )
}

export default App