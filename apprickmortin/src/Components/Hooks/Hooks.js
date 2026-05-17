import { useState, useEffect } from 'react'

const BASE_URL = 'https://rickandmortyapi.com/api/character'

function useCharacters(query = '') {
  const [characters, setCharacters] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    setError(null)

    const url = new URL(BASE_URL)
    if (query) {
      query.split('&').forEach((param) => {
        const [key, value = ''] = param.split('=')
        if (key) url.searchParams.append(key, value)
      })
    }
    if (!url.searchParams.has('page')) {
      url.searchParams.set('page', '1')
    }

    // Función para obtener TODAS las páginas
    async function fetchAllPages(firstUrl) {
      let results = []
      let nextUrl = firstUrl

      while (nextUrl) {
        const res = await fetch(nextUrl)
        if (!res.ok) throw new Error('No se encontraron personajes')
        const data = await res.json()
        results = [...results, ...data.results]
        nextUrl = data.info.next
      }
      return results
    }

    fetchAllPages(url.href)
      .then((data) => setCharacters(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [query])

  return { characters, loading, error }
}

export default useCharacters