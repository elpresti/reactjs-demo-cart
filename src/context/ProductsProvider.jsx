import { useEffect, useState } from "react"
import PropTypes from "prop-types"
import { ProductsContext } from "./ProductsContext"

export const ProductsProvider = ({ children }) => {

    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const controller = new AbortController()

        const fetchProducts = async () => {
            try {
                const response = await fetch('https://fakestoreapi.com/products', { signal: controller.signal })
                if (!response.ok) {
                    throw new Error(`Request failed with status ${response.status}`)
                }
                const data = await response.json()
                setProducts(data)
            } catch (err) {
                if (err.name !== 'AbortError') {
                    setError('Products could not be loaded. Please try again later.')
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false)
                }
            }
        }

        fetchProducts()

        return () => controller.abort()
    }, [])

    return (
        <ProductsContext.Provider value={{ products, loading, error }}>
            {children}
        </ProductsContext.Provider>
    )
}

ProductsProvider.propTypes = {
    children: PropTypes.node.isRequired,
}
