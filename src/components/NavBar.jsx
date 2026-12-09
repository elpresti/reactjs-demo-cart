import { ShoppingCart } from "@mui/icons-material"
import { Badge } from "@mui/material"
import { useContext } from "react"
import { NavLink } from "react-router-dom"
import { CartContext } from "../context/CartContext"


export const NavBar = () => {
    const { totalItems } = useContext(CartContext)

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light">
        <div className="container-fluid">
            <NavLink to="/" className="navbar-brand">All Products</NavLink>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                <span className="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse" id="navbarSupportedContent">
                <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                    <li className="nav-item active">
                        <NavLink to="/" className="nav-link active">CategoryA</NavLink>
                    </li>
                </ul>
                <NavLink to="/cart">
                    <Badge badgeContent={totalItems} color="secondary">
                        <ShoppingCart color="action" />
                    </Badge>
                </NavLink>
            </div>
        </div>
    </nav>
  )
}
