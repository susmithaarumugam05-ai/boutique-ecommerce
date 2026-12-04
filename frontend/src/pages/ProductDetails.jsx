
import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useParams } from "react-router-dom";
import { getProductImage } from "../services/productImages";
import { useCart } from "../context/CartContext";

function ProductDetails() {
    const { fetchCartCount } = useCart();
    const { id } = useParams();

    const [product, setProduct] = useState(null);
    const [selectedSize, setSelectedSize] = useState("");
    const [quantity, setQuantity] = useState(1);
    const [message, setMessage] = useState("");
    const [added, setAdded] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProduct = async () => {
            setLoading(true);
            setProduct(null);
            setSelectedSize("");
            setQuantity(1);
            setMessage("");
            setAdded(false);

            try {
                const response = await axios.get(
                    `http://127.0.0.1:5000/api/products/${id}`
                );
                setProduct(response.data);
            } catch (error) {
                setMessage("Unable to load product details.");
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    const isAccessory =
    ["accessories", "sarees"].includes(
        product?.category?.toLowerCase()
    );

    const availableSizes = product?.sizes || [];

    const selectedItem = isAccessory
        ? availableSizes.find(item => item.size === "ONE SIZE")
        : availableSizes.find(
            item => String(item.size_id) === String(selectedSize)
        );

    const maxStock = selectedItem?.stock_quantity || 0;

    const handleAddToCart = async () => {
        const token = localStorage.getItem("access_token");

        if (!token) {
            setMessage("Please login to add products to your cart.");
            return;
        }

        if (!isAccessory && !selectedSize) {
            setMessage("Please select a size.");
            return;
        }

        if (!selectedItem) {
            setMessage("This product is currently out of stock.");
            return;
        }

        if (maxStock === 0) {
            setMessage("This size is currently out of stock.");
            return;
        }

        if (quantity > maxStock) {
            setMessage("Requested quantity is not available.");
            return;
        }

        try {
            const response = await axios.post(
                "http://127.0.0.1:5000/api/cart/add",
                {
                    product_id: product.product_id,
                    size_id: selectedItem.size_id,
                    quantity: Number(quantity)
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessage(
    response.data.message || "Added to cart successfully!"
);

setAdded(true);

// Refresh navbar cart count
await fetchCartCount();
        } catch (error) {
            setMessage(
                error.response?.data?.error ||
                "Unable to add product to cart."
            );
        }
    };

    if (loading) {
        return <h2>Loading product...</h2>;
    }

    if (!product) {
        return <p>{message || "Product not found."}</p>;
    }

    return (
        <section className="product-details premium-details">

            <div className="details-image-wrapper">
                <img
                    src={getProductImage(product)}
                    alt={product.name}
                    className="details-image"
                    onError={(e) => {
                        e.currentTarget.src =
                            "https://placehold.co/600x750/f5e9e9/873f5a?text=ELEGANCE";
                    }}
                />
            </div>

            <div className="details-info">

                <p className="product-category">
                    ELEGANCE BOUTIQUE / {product.category}
                </p>

                <h1 className="premium-product-title">
                    {product.name}
                </h1>

                <h2 className="premium-product-price">
                    ₹{Number(product.price).toFixed(2)}
                </h2>

                <p className="details-description">
                    {product.description}
                </p>

                <div className="purchase-options">

                    {!isAccessory && (
                        <div className="option-group">
                            <label>SELECT SIZE</label>

                            <div className="size-button-list">
                                {availableSizes.map(item => (
                                    <button
                                        key={item.size_id}
                                        type="button"
                                        disabled={item.stock_quantity === 0}
                                        className={`size-option ${
                                            String(selectedSize) ===
                                            String(item.size_id)
                                                ? "active"
                                                : ""
                                        }`}
                                        onClick={() => {
                                            setSelectedSize(String(item.size_id));
                                            setQuantity(1);
                                            setMessage("");
                                            setAdded(false);
                                        }}
                                    >
                                        {item.size}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {isAccessory && (
                        <div className="option-group">
                            <label>SIZE</label>
                            <p className="accessory-size">ONE SIZE</p>
                        </div>
                    )}

                    <div className="option-group">
                        <label>QUANTITY</label>

                        <div className="quantity-stepper">
                            <button
                                type="button"
                                disabled={quantity <= 1}
                                onClick={() => {
                                    setQuantity(q => Math.max(1, q - 1));
                                    setMessage("");
                                    setAdded(false);
                                }}
                            >
                                −
                            </button>

                            <span>{quantity}</span>

                            <button
                                type="button"
                                disabled={!selectedItem || quantity >= maxStock}
                                onClick={() => {
                                    setQuantity(q => Math.min(maxStock, q + 1));
                                    setMessage("");
                                    setAdded(false);
                                }}
                            >
                                +
                            </button>
                        </div>

                        {selectedItem && (
                            <small className="stock-note">
                                {maxStock} available
                            </small>
                        )}
                    </div>

                    <button
                        type="button"
                        className="add-cart-button premium-add-button"
                        onClick={handleAddToCart}
                    >
                        ADD TO BAG
                    </button>

                </div>

                {message && (
                    <p className="details-message">{message}</p>
                )}

                {added && (
                    <Link to="/cart" className="view-cart-link">
                        VIEW CART →
                    </Link>
                )}

                <p className="details-note">
                    Secure checkout · Easy order tracking
                </p>

            </div>
        </section>
    );
}

export default ProductDetails;
