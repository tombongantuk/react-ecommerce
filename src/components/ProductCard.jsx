import { Link } from "react-router-dom"

const ProductCard = ({product}) => {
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
          <button className="btn btn-secondary">Add to Cart</button>
        </div>
        {/* <p className="product-description">{product.description}</p> */}
      </div>
    </div>
  )
}

export default ProductCard