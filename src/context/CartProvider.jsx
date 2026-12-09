import { useReducer } from "react"
import PropTypes from "prop-types"
import { CartContext } from "./CartContext"

const initialState = []

const purchasesReducer = (state = initialState, action = {}) => {
    switch (action.type) {
        case '[CART] Add purchase': {
            const alreadyInCart = state.some(item => item.id === action.payload.id)
            if (alreadyInCart) {
                return state.map(item =>
                    item.id === action.payload.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                )
            }
            return [...state, { ...action.payload, quantity: 1 }]
        }
        case '[CART] Increment purchase quantity':
            return state.map(item =>
                item.id === action.payload
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
        case '[CART] Decrement purchase quantity':
            return state.map(item =>
                item.id === action.payload && item.quantity > 1
                    ? { ...item, quantity: item.quantity - 1 }
                    : item
            )
        case '[CART] Remove purchase':
            return state.filter(purchase => purchase.id !== action.payload)
        default:
            return state
    }
}

export const CartProvider = ({ children }) => {

    const [purchasesList, dispatch] = useReducer(purchasesReducer, initialState)

    const addPurchase = (purchase) => {
        dispatch({ type: '[CART] Add purchase', payload: purchase })
    }

    const incrementQuantity = (id) => {
        dispatch({ type: '[CART] Increment purchase quantity', payload: id })
    }

    const decrementQuantity = (id) => {
        dispatch({ type: '[CART] Decrement purchase quantity', payload: id })
    }

    const removePurchase = (id) => {
        dispatch({ type: '[CART] Remove purchase', payload: id })
    }

    const isInCart = (id) => purchasesList.some(item => item.id === id)

    const totalItems = purchasesList.reduce((total, item) => total + item.quantity, 0)

    return (
        <CartContext.Provider value={{ purchasesList, totalItems, addPurchase, incrementQuantity, decrementQuantity, removePurchase, isInCart }}>
            {children}
        </CartContext.Provider>
    )
}

CartProvider.propTypes = {
    children: PropTypes.node.isRequired,
}
