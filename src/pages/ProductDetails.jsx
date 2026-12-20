/* eslint-disable react-hooks/set-state-in-effect */
import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getProductById } from "../data/products";
import { CartContext } from "../context/CartContext";

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart, cartItems } = useContext(CartContext);
  const productInCart = cartItems.find((item) => item.id === Number(id))
  const productQuantityLabel = productInCart ? `(${productInCart.quantity})` : ``
  const navigate = useNavigate();
  useEffect(() => {
    const foundProduct = getProductById(id);
    if (!foundProduct) {
      navigate("/"); // Redirect to home if product not found
      return;
    }
    setProduct(foundProduct);
   }, [id,navigate,setProduct]);
  return (
    <div className="page">
      <div className="container">
        <div className="product-detail">
          <div className="product-detail-image">
            <img src={product?.image} alt={product?.name} />
          </div>
          <div className="product-detail-content">
            <h1 className="product-detail-name">{product?.name}</h1>
            <p className="product-detail-price">${product?.price}</p>
            <p className="product-detail-description">{product?.description}</p>
            <button className="btn btn-primary" onClick={() => { addToCart(product.id) }}>Add to Cart{productQuantityLabel}</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails