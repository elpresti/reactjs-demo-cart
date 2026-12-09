import PropTypes from "prop-types"
import '../styles/card.css'

export const Card = ({ image, title, description, price, added, addHandler, removeHandler }) => {

    return (
        <div className="card">
            <img src={image} alt={title} className="card-image" />
            <div className="card-content">
                <h3 className="card-title">{title}</h3>
                <p className="card-description">{description}</p>
                <p className="card-price">${price.toFixed(2)}</p>
                {added
                    ? <button
                        type="button"
                        className="button-remove"
                        onClick={removeHandler}
                    >
                        Remove from Cart
                    </button>
                    : <button
                        type="button"
                        className="button-add"
                        onClick={addHandler}
                    >
                        Add to Cart
                    </button>
                }
            </div>

        </div>
    )
}

Card.propTypes = {
    image: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string,
    price: PropTypes.number.isRequired,
    added: PropTypes.bool.isRequired,
    addHandler: PropTypes.func.isRequired,
    removeHandler: PropTypes.func.isRequired,
}
