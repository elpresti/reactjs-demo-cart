import { useContext } from "react"
import { Card } from '../components/Card'
import { ProductsContext } from "../context/ProductsContext"
import { CartContext } from "../context/CartContext"

export const CatalogPage = () => {

    const { products, loading, error } = useContext(ProductsContext)

    const { addPurchase, removePurchase, isInCart } = useContext(CartContext)

    return (
        <>
            <h1>Products Catalog:</h1>
            <hr />
            {loading && <p>Loading products...</p>}
            {error && <div className="alert alert-danger">{error}</div>}
            {products.map(product => (
                <Card
                    key={product.id}
                    image={product.image}
                    title={product.title}
                    description={product.description}
                    price={product.price}
                    added={isInCart(product.id)}
                    addHandler={() => addPurchase(product)}
                    removeHandler={() => removePurchase(product.id)}
                ></Card>
            ))}
        </>
    )
}
