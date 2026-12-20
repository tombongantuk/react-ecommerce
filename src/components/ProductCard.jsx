import { Link } from "react-router-dom"
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart, cartItems } = useContext(CartContext);
  const productInCart = cartItems.find((item) => item.id === product.id)
  const productQuantityLabel = productInCart ? `(${productInCart.quantity})` : ``
  // console.log(cartItems);
  
  return (
    <div key={product.id} className="product-card">
      <img src={product.image} alt={product.name} className="product-card-image" />
      <div className="product-card-content">
        <h3 className="product-card-name">{product.name}</h3>
        <p className="product-card-price">${product.price.toFixed(2)}</p>
        <div className="product-card-actions">
          <Link className="btn btn-primary" to={`/products/${product.id}`}>
            View Details
          </Link>
          <button className="btn btn-secondary" onClick={() => { addToCart(product.id) }} >Add to Cart{productQuantityLabel}</button>
        </div>
        {/* <p className="product-description">{product.description}</p> */}
      </div>
    </div>
  )
}

export default ProductCard