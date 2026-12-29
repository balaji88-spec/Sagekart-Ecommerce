import { useEffect, useState } from 'react'
import { toProduct, HIDDEN } from './shop'
import { EXTRAS } from './extras'

export default function useFetch(path) {
  const [state, setState] = useState({ path, data: null, error: '' })

  useEffect(() => {
    const controller = new AbortController()
    setState({ path, data: null, error: '' })
    const local = EXTRAS.find((p) => path === `/products/${p.id}`)
    if (local) {
      setState({ path, data: local, error: '' })
      return
    }
    fetch(`https://dummyjson.com${path}`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error('Request failed')
        return res.json()
      })
      .then((data) => setState({ path, data: data.products ? data.products.filter((p) => !HIDDEN.includes(p.category)).map(toProduct).concat(EXTRAS) : toProduct(data), error: '' }))
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setState({ path, data: null, error: 'Could not load. Check your connection and refresh.' })
        }
      })
    return () => controller.abort()
  }, [path])

  // ignore results that belong to a previous path
  const current = state.path === path ? state : { data: null, error: '' }
  return { data: current.data, error: current.error, loading: !current.data && !current.error }
}
